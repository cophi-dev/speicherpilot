import { formatBerlinDayLabel, weekdayShort } from "@/lib/dayRingStory";
import { formatDeGw, formatDeGwh, insertDisplayUnitNbsp } from "@/lib/displayUnitFormat";
import { START_HERO_THRESHOLD_GWH } from "@/lib/startHeroV2";

export type StartObservedHeroModel = {
  kicker: string;
  h1: string;
  lead: string;
  leadsWith: "surplus" | "peak";
};

export function buildStartObservedHero({
  dayKey,
  surplusGwh,
  peakGw,
  peakAt,
}: {
  dayKey: string;
  surplusGwh: number;
  peakGw: number | null;
  peakAt: string | null;
}): StartObservedHeroModel {
  const kicker = `Gestern · ${weekdayShort(dayKey, "de")}, ${formatBerlinDayLabel(dayKey)}`;
  const hasSurplus = surplusGwh >= START_HERO_THRESHOLD_GWH;

  if (hasSurplus) {
    const h1 = insertDisplayUnitNbsp(
      `${formatDeGwh(surplusGwh, 1)} Wind- und Sonnenüberschuss im deutschen Stromnetz`,
    );
    const lead =
      peakGw != null && peakAt
        ? insertDisplayUnitNbsp(`Die Restlastspitze lag bei ${formatDeGw(peakGw, 1)} um ${peakAt}\u00a0Uhr.`)
        : "Wind und Sonne lagen zeitweise über dem Verbrauch.";
    return { kicker, h1, lead, leadsWith: "surplus" };
  }

  const h1 =
    peakGw != null
      ? insertDisplayUnitNbsp(`${formatDeGw(peakGw, 1)} Restlastspitze im deutschen Stromnetz`)
      : "Kein messbarer Überschuss im deutschen Stromnetz";
  const lead =
    peakGw != null && peakAt
      ? insertDisplayUnitNbsp(
          `Wind und Sonne lagen den ganzen Tag unter dem Verbrauch, Spitze um ${peakAt}.`,
        )
      : "Wind und Sonne lagen den ganzen Tag unter dem Verbrauch.";
  return { kicker, h1, lead, leadsWith: "peak" };
}
