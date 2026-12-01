import type { StartObservedHeroModel } from "@/lib/startObservedHero";

import styles from "@/components/home/startRedesign.module.css";

export function StartObservedHero({ model }: { model: StartObservedHeroModel }) {
  return (
    <section className={`v4-content ${styles.hero}`} aria-labelledby="auffaelligkeit-h1" data-testid="start-observed-hero">
      <p className={`v4-kicker num ${styles.heroKicker}`}>{model.kicker}</p>
      <h1 id="auffaelligkeit-h1" className={styles.heroH1}>
        {model.h1}
      </h1>
      <p className={styles.heroLead}>{model.lead}</p>
    </section>
  );
}
