import { addBerlinCalendarDays } from "@/lib/berlinCalendar";
import type { ResidualDay } from "@/lib/windSolarResidual";

export const START_WEEK_LENGTH = 7;

/** Last 7 calendar days ending at endKey. Missing days stay null (no interpolation). */
export function pickStartWeekDays(days: ResidualDay[], endKey: string): Array<ResidualDay | null> {
  const byKey = new Map(days.map((day) => [day.dateBerlin, day]));
  const out: Array<ResidualDay | null> = [];
  for (let offset = START_WEEK_LENGTH - 1; offset >= 0; offset -= 1) {
    const key = addBerlinCalendarDays(endKey, -offset);
    out.push(byKey.get(key) ?? null);
  }
  return out;
}
