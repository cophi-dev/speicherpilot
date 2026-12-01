"use client";

import { useId, useMemo } from "react";

import { formatDeGw } from "@/lib/displayUnitFormat";
import type { ResidualDay } from "@/lib/windSolarResidual";

const NBSP = "\u00a0";
const WEEKDAYS_DE = ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"] as const;

function shortDayLabel(dateBerlin: string, isYesterday: boolean): string {
  if (isYesterday) return "Gestern";
  const d = new Date(`${dateBerlin}T12:00:00Z`);
  const wd = WEEKDAYS_DE[d.getUTCDay()] ?? "";
  const [, mm, dd] = dateBerlin.split("-");
  return `${wd} ${dd}.${mm}.`;
}

type HourPoint = {
  dayIndex: number;
  loadGw: number;
  wsGw: number;
  isYesterday: boolean;
};

export function StartWeekChart({
  days,
  yesterdayKey,
  peakGw,
  peakAt,
}: {
  days: ResidualDay[];
  yesterdayKey: string;
  peakGw: number | null;
  peakAt: string | null;
}) {
  const patternId = useId();
  const visibleDays = useMemo(() => days.slice(-7), [days]);

  const points = useMemo<HourPoint[]>(() => {
    const out: HourPoint[] = [];
    visibleDays.forEach((d, dayIndex) => {
      const slots = d.slots ?? [];
      // Average into 24 hourly points per day for a crisp, fast 7-day SVG.
      for (let h = 0; h < 24; h += 1) {
        const start = h * 4;
        const chunk = slots.slice(start, start + 4);
        if (chunk.length === 0) continue;
        const loadGw = chunk.reduce((s, x) => s + x.loadMw, 0) / chunk.length / 1000;
        const wsGw = chunk.reduce((s, x) => s + x.windMw + x.solarMw, 0) / chunk.length / 1000;
        out.push({
          dayIndex,
          loadGw,
          wsGw: Math.max(0, wsGw),
          isYesterday: d.dateBerlin === yesterdayKey,
        });
      }
    });
    return out;
  }, [visibleDays, yesterdayKey]);

  if (points.length < 2) return null;

  const W = 920;
  const H = 224;
  const pad = { top: 20, right: 16, bottom: 30, left: 58 };
  const plotW = W - pad.left - pad.right;
  const plotH = H - pad.top - pad.bottom;

  const maxLoad = Math.max(80, ...points.map((p) => p.loadGw));
  const yMax = Math.ceil(maxLoad / 20) * 20;
  const yTicks = [0, Math.round(yMax / 2), yMax];

  const xAt = (idx: number) => pad.left + (idx / Math.max(1, points.length - 1)) * plotW;
  const yAt = (gw: number) => pad.top + (1 - Math.max(0, Math.min(yMax, gw)) / yMax) * plotH;

  const loadLine = points
    .map((p, i) => `${i === 0 ? "M" : "L"}${xAt(i).toFixed(1)},${yAt(p.loadGw).toFixed(1)}`)
    .join(" ");

  const wsLine = points
    .map((p, i) => `${i === 0 ? "M" : "L"}${xAt(i).toFixed(1)},${yAt(p.wsGw).toFixed(1)}`)
    .join(" ");

  const wsArea = `${wsLine} L${xAt(points.length - 1).toFixed(1)},${yAt(0).toFixed(1)} L${xAt(0).toFixed(1)},${yAt(0).toFixed(1)} Z`;

  const gapFwd = points
    .map((p, i) => `${i === 0 ? "M" : "L"}${xAt(i).toFixed(1)},${yAt(Math.max(p.loadGw, p.wsGw)).toFixed(1)}`)
    .join(" ");
  const gapRev = [...points]
    .reverse()
    .map((p, ri) => {
      const i = points.length - 1 - ri;
      return `L${xAt(i).toFixed(1)},${yAt(Math.min(p.loadGw, p.wsGw)).toFixed(1)}`;
    })
    .join(" ");
  const gapArea = `${gapFwd} ${gapRev} Z`;

  // Highlight band for "Gestern" (last day)
  const yestStartIdx = points.findIndex((p) => p.isYesterday);
  const yestX0 = yestStartIdx >= 0 ? xAt(yestStartIdx) : xAt(Math.max(0, points.length - 24));
  const yestX1 = xAt(points.length - 1);

  // Peak marker inside "Gestern"
  let peakIdx = points.length - 1;
  let bestResidual = -1;
  for (let i = Math.max(0, yestStartIdx); i < points.length; i += 1) {
    const r = points[i]!.loadGw - points[i]!.wsGw;
    if (r > bestResidual) {
      bestResidual = r;
      peakIdx = i;
    }
  }
  const peakPt = points[peakIdx]!;
  const peakX = xAt(peakIdx);
  const peakLabelText = peakGw != null ? formatDeGw(peakGw, 1) : formatDeGw(bestResidual, 1);

  const dayCount = visibleDays.length;
  const dayColW = plotW / Math.max(1, dayCount);

  return (
    <figure className="v4-week-figure" data-testid="start-week-chart">
      <div className="v4-week-legend num" aria-hidden="true">
        <span className="v4-week-legend-item">
          <span className="v4-week-swatch v4-week-swatch-load" /> Verbrauch
        </span>
        <span className="v4-week-legend-item">
          <span className="v4-week-swatch v4-week-swatch-ws" /> Wind + Sonne
        </span>
        <span className="v4-week-legend-item">
          <span className="v4-week-swatch v4-week-swatch-gap" /> Restlast
        </span>
        <span className="v4-week-legend-item">
          <span className="v4-week-swatch v4-week-swatch-yest" /> Gestern ({peakLabelText}
          {peakAt ? ` · ${peakAt}${NBSP}Uhr` : ""})
        </span>
      </div>

      <div className="v4-week-plot">
        <span className="v4-week-y-unit">GW</span>
        <div className="v4-week-y-ticks" aria-hidden="true">
          {yTicks.map((gw) => (
            <span key={gw} className="v4-week-y-tick" style={{ top: `${(yAt(gw) / H) * 100}%` }}>
              {gw}
            </span>
          ))}
        </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="v4-week-svg"
        role="img"
        aria-label={`Beobachteter 7-Tage-Verlauf von Verbrauch, Wind und Sonne sowie Restlast in Deutschland. Gestern Restlastspitze ${peakLabelText}.`}
      >
        <defs>
          <pattern id={patternId} width={6} height={6} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1={0} y1={0} x2={0} y2={6} className="v4-luecke-hatch" strokeWidth={1.1} />
          </pattern>
        </defs>

        {/* Subtle highlight band for Gestern */}
        <rect
          x={yestX0}
          y={pad.top}
          width={Math.max(4, yestX1 - yestX0)}
          height={plotH}
          className="v4-week-yest-band"
        />

        {/* Horizontal GW grid + Y ticks */}
        {yTicks.map((gw) => {
          const y = yAt(gw);
          return (
            <line
              key={gw}
              x1={pad.left}
              x2={pad.left + plotW}
              y1={y}
              y2={y}
              className="v4-luecke-grid"
            />
          );
        })}

        {/* Vertical day dividers + labels */}
        {visibleDays.map((d, i) => {
          const xStart = pad.left + i * dayColW;
          return i > 0 ? (
            <line
              key={d.dateBerlin}
              x1={xStart}
              x2={xStart}
              y1={pad.top}
              y2={pad.top + plotH}
              className="v4-luecke-grid"
            />
          ) : null;
        })}

        <path d={wsArea} className="v4-luecke-ws-fill" />
        <path d={wsLine} className="v4-luecke-ws-line" fill="none" strokeWidth={1.6} />
        <path d={gapArea} fill={`url(#${patternId})`} className="v4-luecke-gap" />
        <path d={loadLine} className="v4-luecke-load" fill="none" strokeWidth={1.9} />

        {/* Peak residual bar on Gestern */}
        <line
          x1={peakX}
          x2={peakX}
          y1={yAt(peakPt.wsGw)}
          y2={yAt(peakPt.loadGw)}
          className="v4-luecke-peak-line"
          strokeWidth={2.4}
        />
        <circle cx={peakX} cy={yAt(peakPt.loadGw)} r={4} className="v4-luecke-peak-dot" />
        <circle cx={peakX} cy={yAt(peakPt.wsGw)} r={4} className="v4-luecke-peak-dot" />
        <text
          x={peakX - 8}
          y={Math.max(pad.top + 13, yAt(peakPt.loadGw) - 6)}
          textAnchor="end"
          className="v4-week-peak-callout num"
        >
          {peakLabelText}
        </text>
      </svg>
        <div className="v4-week-x-ticks" aria-hidden="true">
          {visibleDays.map((d, i) => {
            const isYest = d.dateBerlin === yesterdayKey;
            const xCenter = pad.left + i * dayColW + dayColW / 2;
            return (
              <span
                key={d.dateBerlin}
                className={`v4-week-x-tick${isYest ? " is-yesterday" : ""}`}
                style={{ left: `${(xCenter / W) * 100}%`, top: `${((H - 8) / H) * 100}%` }}
              >
                {shortDayLabel(d.dateBerlin, isYest)}
              </span>
            );
          })}
        </div>
      </div>
    </figure>
  );
}
