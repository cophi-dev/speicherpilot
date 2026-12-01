"use client";

import { useCallback, useId, useMemo, useState, type PointerEvent } from "react";

import { weekdayShort } from "@/lib/dayRingStory";
import { formatDeGw } from "@/lib/displayUnitFormat";
import { pickStartWeekDays } from "@/lib/startWeekDays";
import type { ResidualDay, ResidualSlot } from "@/lib/windSolarResidual";

import styles from "@/components/home/startRedesign.module.css";

const VW = 720;
const VH = 210;
const PAD = { top: 8, right: 10, bottom: 26, left: 34 };
const Y_MAX = 80;
const PLOT_W = VW - PAD.left - PAD.right;
const PLOT_H = VH - PAD.top - PAD.bottom;
const DAY_W = PLOT_W / 7;

function slotGw(slot: ResidualSlot) {
  const load = slot.loadMw / 1000;
  const ws = (slot.windMw + slot.solarMw) / 1000;
  return { load, ws, gap: Math.max(0, load - ws), surplus: Math.max(0, ws - load) };
}

function yOf(gw: number) {
  return PAD.top + (1 - Math.min(gw, Y_MAX) / Y_MAX) * PLOT_H;
}

function xOf(dayIndex: number, slotIndex: number, slotCount: number) {
  const frac = slotCount <= 1 ? 0 : slotIndex / slotCount;
  return PAD.left + (dayIndex + frac) * DAY_W;
}

function peakSlotIndex(day: ResidualDay, peakAt: string | null): number {
  if (!peakAt) return -1;
  const [hh, mm] = peakAt.split(":").map(Number);
  if (!Number.isFinite(hh) || !Number.isFinite(mm)) return -1;
  return day.slots.findIndex((s) => s.hourBerlin === hh && s.minuteBerlin === mm);
}

function pathForDay(
  day: ResidualDay,
  dayIndex: number,
  kind: "load" | "ws" | "wsLine" | "gap" | "surplus",
): string {
  if (day.slots.length === 0) return "";
  const pts = day.slots.map((slot, i) => {
    const g = slotGw(slot);
    const x = xOf(dayIndex, i, day.slots.length);
    if (kind === "load") return `${x},${yOf(g.load)}`;
    if (kind === "ws" || kind === "wsLine" || kind === "surplus") return `${x},${yOf(g.ws)}`;
    return `${x},${yOf(g.load)}`;
  });
  if (kind === "load" || kind === "wsLine") return `M${pts.join("L")}`;
  if (kind === "ws") {
    const base = day.slots.map((slot, i) => `${xOf(dayIndex, i, day.slots.length)},${yOf(0)}`);
    return `M${pts.join("L")}L${base.reverse().join("L")}Z`;
  }
  if (kind === "surplus") {
    let d = "";
    let open = false;
    day.slots.forEach((slot, i) => {
      const g = slotGw(slot);
      const x = xOf(dayIndex, i, day.slots.length);
      if (g.surplus > 0.01) {
        if (!open) {
          d += `M${x},${yOf(g.load)}`;
          open = true;
        }
        d += `L${x},${yOf(g.ws)}`;
      } else if (open) {
        d += `L${x},${yOf(slotGw(slot).load)}Z`;
        open = false;
      }
    });
    if (open) {
      const last = day.slots.length - 1;
      d += `L${xOf(dayIndex, last, day.slots.length)},${yOf(slotGw(day.slots[last]!).load)}Z`;
    }
    return d;
  }
  // gap hatch: load down to ws
  const top = day.slots.map((slot, i) => `${xOf(dayIndex, i, day.slots.length)},${yOf(slotGw(slot).load)}`);
  const bot = day.slots
    .map((slot, i) => `${xOf(dayIndex, i, day.slots.length)},${yOf(slotGw(slot).ws)}`)
    .reverse();
  return `M${top.join("L")}L${bot.join("L")}Z`;
}

function formatClock(slot: ResidualSlot) {
  return `${String(slot.hourBerlin).padStart(2, "0")}:${String(slot.minuteBerlin).padStart(2, "0")}`;
}

export function StartWochenGraph({
  days,
  endKey,
  peakGw,
  peakAt,
}: {
  days: Array<ResidualDay | null>;
  endKey: string;
  peakGw: number | null;
  peakAt: string | null;
}) {
  const hatchId = useId().replace(/:/g, "");
  const [active, setActive] = useState<{ day: number; slot: number } | null>(null);
  const week = days.length === 7 ? days : pickStartWeekDays(days.filter((d): d is ResidualDay => d != null), endKey);
  const yesterday = week[week.length - 1];
  const defaultReadout =
    peakGw != null && peakAt
      ? `Gestern · ${formatDeGw(peakGw, 1)} · ${peakAt}`
      : "Antippen zeigt den Wert der Stunde.";

  const activeReadout = useMemo(() => {
    if (!active) return null;
    const day = week[active.day];
    const slot = day?.slots[active.slot];
    if (!day || !slot) return null;
    const g = slotGw(slot);
    const label = day.dateBerlin === endKey ? "Gestern" : weekdayShort(day.dateBerlin, "de");
    return `${label} ${formatClock(slot)} · Verbrauch ${formatDeGw(g.load, 1)} · Wind und Sonne ${formatDeGw(g.ws, 1)} · Restlast ${formatDeGw(g.gap, 1)}`;
  }, [active, week, endKey]);

  const onPointer = useCallback(
    (event: PointerEvent<SVGSVGElement>) => {
      const svg = event.currentTarget;
      const rect = svg.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * VW;
      const rel = (x - PAD.left) / PLOT_W;
      if (rel < 0 || rel > 1) return;
      const dayIndex = Math.min(6, Math.max(0, Math.floor(rel * 7)));
      const day = week[dayIndex];
      if (!day || day.slots.length === 0) {
        setActive(null);
        return;
      }
      const frac = rel * 7 - dayIndex;
      const slot = Math.min(day.slots.length - 1, Math.max(0, Math.round(frac * day.slots.length)));
      setActive({ day: dayIndex, slot });
    },
    [week],
  );

  const yesterdayPeak =
    yesterday && peakAt
      ? (() => {
          const idx = peakSlotIndex(yesterday, peakAt);
          if (idx < 0) return null;
          const slot = yesterday.slots[idx]!;
          return { x: xOf(6, idx, yesterday.slots.length), y: yOf(slotGw(slot).load) };
        })()
      : null;

  return (
    <section className={`v4-content ${styles.week}`} data-testid="start-wochengraph" aria-labelledby="start-wochen-readout">
      <p id="start-wochen-readout" className={`num ${styles.readout}`}>
        {activeReadout ?? defaultReadout}
      </p>
      <div className={styles.weekPlot}>
        <span className={styles.yUnit}>GW</span>
        <div className={styles.yTicks} aria-hidden="true">
          {[80, 60, 40, 20, 0].map((gw) => (
            <span
              key={gw}
              className={styles.yTick}
              style={{ top: `${(yOf(gw) / VH) * 100}%` }}
            >
              {gw}
            </span>
          ))}
        </div>
      <svg
        viewBox={`0 0 ${VW} ${VH}`}
        className={styles.weekSvg}
        role="img"
        aria-label="Beobachteter Verlauf der letzten sieben Tage in Gigawatt: Verbrauch, Wind und Sonne, Restlast"
        onPointerDown={onPointer}
        onPointerMove={onPointer}
        onPointerLeave={() => setActive(null)}
      >
        <defs>
          <pattern id={`week-hatch-${hatchId}`} width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="5" className="v4-luecke-hatch" />
          </pattern>
        </defs>
        {[0, 20, 40, 60, 80].map((gw) => (
          <line
            key={gw}
            x1={PAD.left}
            x2={VW - PAD.right}
            y1={yOf(gw)}
            y2={yOf(gw)}
            className={styles.gridLine}
          />
        ))}
        <rect
          x={PAD.left + 6 * DAY_W}
          y={PAD.top}
          width={DAY_W}
          height={PLOT_H}
          className={styles.yesterdayBand}
        />
        {week.map((day, i) => {
          if (!day) return null;
          return (
            <g key={day.dateBerlin}>
              <path d={pathForDay(day, i, "ws")} className="v4-luecke-ws-fill" />
              <path d={pathForDay(day, i, "gap")} fill={`url(#week-hatch-${hatchId})`} opacity={0.55} />
              <path d={pathForDay(day, i, "surplus")} fill="hsl(150 35% 42% / 0.35)" />
              <path d={pathForDay(day, i, "wsLine")} className="v4-luecke-ws-line" fill="none" />
              <path d={pathForDay(day, i, "load")} className="v4-luecke-load" fill="none" />
            </g>
          );
        })}
        {yesterdayPeak && peakGw != null && peakAt ? (
          <g>
            <line
              x1={yesterdayPeak.x}
              x2={yesterdayPeak.x}
              y1={PAD.top}
              y2={PAD.top + PLOT_H}
              className="v4-luecke-peak-line"
            />
            <circle cx={yesterdayPeak.x} cy={yesterdayPeak.y} r={3.2} className="v4-luecke-peak-dot" />
          </g>
        ) : null}
      </svg>
        <div className={styles.xTicks} aria-hidden="true">
          {week.map((day, i) => {
            const label = i === 6 ? "Gestern" : day ? weekdayShort(day.dateBerlin, "de") : "";
            if (!label) return null;
            return (
              <span
                key={`lbl-${i}`}
                className={i === 6 ? `${styles.xTick} ${styles.xTickYesterday}` : styles.xTick}
                style={{
                  left: `${((PAD.left + (i + 0.5) * DAY_W) / VW) * 100}%`,
                  top: `${((VH - 8) / VH) * 100}%`,
                  transform: "translate(-50%, -50%)",
                }}
              >
                {label}
              </span>
            );
          })}
        </div>
      </div>
      <p className={styles.meta}>
        Deutschlandweite Bilanz, beobachtete Netzdaten · keine lokale Engpassbetrachtung.
      </p>
    </section>
  );
}
