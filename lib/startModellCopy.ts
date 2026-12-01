import { insertDisplayUnitNbsp } from "@/lib/displayUnitFormat";
import { START_HERO_LEITFRAGE, type StartHeroV2Model } from "@/lib/startHeroV2";

export const START_MODELL_BADGE = "Modellschätzung";

export type StartModellCopy = {
  badge: string;
  question: string;
  finding: string;
  bigNumber: { value: string; unit: string } | null;
};

/** Presentation only — does not change buildStartHeroV2 rules. */
export function buildStartModellCopy(hero: StartHeroV2Model): StartModellCopy {
  if (hero.variant === "minimal_change") {
    return {
      badge: START_MODELL_BADGE,
      question: START_HERO_LEITFRAGE,
      finding: "Eine zusätzliche Flotte hätte die Restlastspitze kaum verändert.",
      bigNumber: null,
    };
  }

  if (hero.variant === "peak_reduction") {
    return {
      badge: START_MODELL_BADGE,
      question: START_HERO_LEITFRAGE,
      finding: insertDisplayUnitNbsp(
        "Eine zusätzliche Flotte hätte die Restlastspitze gesenkt um",
      ),
      bigNumber: hero.bigNumber,
    };
  }

  if (hero.variant === "surplus_capture") {
    return {
      badge: START_MODELL_BADGE,
      question: START_HERO_LEITFRAGE,
      finding: insertDisplayUnitNbsp(
        "Eine zusätzliche Flotte hätte an Überschuss aus Wind und Sonne aufgenommen",
      ),
      bigNumber: hero.bigNumber,
    };
  }

  return {
    badge: START_MODELL_BADGE,
    question: START_HERO_LEITFRAGE,
    finding: insertDisplayUnitNbsp(
      "Eine zusätzliche Flotte hätte in teure Stunden verschoben",
    ),
    bigNumber: hero.bigNumber,
  };
}
