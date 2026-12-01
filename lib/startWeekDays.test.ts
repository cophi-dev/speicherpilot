import { pickStartWeekDays } from "@/lib/startWeekDays";
import type { ResidualDay } from "@/lib/windSolarResidual";

function day(dateBerlin: string): ResidualDay {
  return { dateBerlin, slots: [] };
}

describe("pickStartWeekDays", () => {
  it("ordnet die letzten 7 Kalendertage und lässt Lücken leer", () => {
    const week = pickStartWeekDays(
      [day("2026-11-24"), day("2026-11-26"), day("2026-11-30")],
      "2026-11-30",
    );
    expect(week.map((d) => d?.dateBerlin ?? null)).toEqual([
      "2026-11-24",
      null,
      "2026-11-26",
      null,
      null,
      null,
      "2026-11-30",
    ]);
  });
});
