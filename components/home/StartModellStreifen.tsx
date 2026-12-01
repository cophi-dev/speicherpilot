import Link from "next/link";

import { buildStartModellCopy } from "@/lib/startModellCopy";
import type { StartHeroV2Model } from "@/lib/startHeroV2";

import styles from "@/components/home/startRedesign.module.css";

export function StartModellStreifen({
  hero,
  dayKey,
}: {
  hero: StartHeroV2Model;
  dayKey: string;
}) {
  const copy = buildStartModellCopy(hero);
  return (
    <aside
      className={`v4-content ${styles.streifen}`}
      data-testid="start-modell-streifen"
      aria-labelledby="start-modell-frage"
    >
      <p className={`num ${styles.badge}`}>{copy.badge}</p>
      <p id="start-modell-frage" className={styles.question}>
        {copy.question}
      </p>
      <p className={styles.finding}>
        {copy.finding}
        {copy.bigNumber ? (
          <>
            {" "}
            <span className={`num ${styles.number}`}>
              {copy.bigNumber.value}
              {"\u00a0"}
              {copy.bigNumber.unit}
            </span>
            .
          </>
        ) : null}
      </p>
      <div className={styles.ctaRow}>
        <Link href={`/tag/${dayKey}`} className={`${styles.cta} ${styles.ctaPrimary}`}>
          Gestern im Detail →
        </Link>
        <Link href="/kompromiss" className={styles.cta}>
          Szenarien rechnen →
        </Link>
      </div>
    </aside>
  );
}
