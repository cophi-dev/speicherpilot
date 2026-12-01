import { buildStartHeroV2 } from "@/lib/startHeroV2";
import { buildStartModellCopy } from "@/lib/startModellCopy";

describe("buildStartModellCopy", () => {
  it("zeigt bei minimal_change eine Konjunktiv-Zeile ohne Großzahl und ohne zweiten Satz", () => {
    const copy = buildStartModellCopy(
      buildStartHeroV2({
        dayKey: "2026-11-30",
        spitzeRun: null,
        horizonLabel: "Monatslauf",
      }),
    );
    expect(copy.badge).toBe("Modellschätzung");
    expect(copy.question).toBe("Was hätte mehr Speicher gestern geändert?");
    expect(copy.finding).toBe("Eine zusätzliche Flotte hätte die Restlastspitze kaum verändert.");
    expect(copy.finding).toMatch(/hätte/);
    expect(copy.bigNumber).toBeNull();
    expect(copy.finding).not.toMatch(/Tageshorizont|Monatslauf|4,64/);
  });
});
