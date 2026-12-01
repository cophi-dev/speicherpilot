import { buildStartObservedHero } from "@/lib/startObservedHero";

describe("buildStartObservedHero", () => {
  it("führt an einem Wintertag ohne Überschuss mit der Restlastspitze", () => {
    const model = buildStartObservedHero({
      dayKey: "2026-11-30",
      surplusGwh: 0.02,
      peakGw: 64.3,
      peakAt: "17:00",
    });
    expect(model.leadsWith).toBe("peak");
    expect(model.kicker).toBe("Gestern · Mo, 30.11.2026");
    expect(model.h1).toBe("64,3\u00a0GW Restlastspitze im deutschen Stromnetz");
    expect(model.h1).not.toMatch(/kaum verändert/i);
    expect(model.h1).not.toMatch(/Überschuss/i);
    expect(model.lead).toContain("17:00");
    expect(model.kicker).not.toMatch(/DATENSTAND|Datenstand/i);
  });

  it("führt an einem Überschusstag mit der GWh-Zahl und behält den Peak im Begleitsatz", () => {
    const model = buildStartObservedHero({
      dayKey: "2026-05-12",
      surplusGwh: 1.4,
      peakGw: 48.2,
      peakAt: "19:15",
    });
    expect(model.leadsWith).toBe("surplus");
    expect(model.h1).toBe("1,4\u00a0GWh Wind- und Sonnenüberschuss im deutschen Stromnetz");
    expect(model.lead).toContain("48,2");
    expect(model.lead).toContain("19:15");
  });
});
