import Link from "next/link";

import { BkgKurz } from "@/components/bess-netzbetreiber/KarteQuellen";
import type { StartKartePreviewData } from "@/lib/bessKarte3d/types";
import { formatQuantity } from "@/lib/formatQuantity";
import {
  NATIONAL_REFERENCE_FLEET_ENERGY_GWH,
  NATIONAL_REFERENCE_FLEET_POWER_GW,
} from "@/lib/nationalFleetReference";

import styles from "@/components/home/startRedesign.module.css";

function formatStichtagDe(raw: string): string {
  return /^\d{4}-\d{2}-\d{2}$/.test(raw)
    ? raw.replace(/^(\d{4})-(\d{2})-(\d{2})$/, "$3.$2.$1")
    : raw;
}

export function StartAbschluss({
  dataStand,
  startKarte,
  horizonLabel,
}: {
  dataStand: string;
  startKarte: StartKartePreviewData | null;
  horizonLabel: string;
}) {
  const refGw = formatQuantity(NATIONAL_REFERENCE_FLEET_POWER_GW, "de", 2);
  const refGwh = formatQuantity(NATIONAL_REFERENCE_FLEET_ENERGY_GWH, "de", 2);
  const mastrGw = startKarte ? formatQuantity(startKarte.nettoMw / 1000, "de", 2) : null;
  const mastrStand = startKarte ? formatStichtagDe(startKarte.stichtag) : null;
  const horizonText =
    horizonLabel === "Monatslauf"
      ? "Der Modelllauf ist ein Monatslauf: der Speicherstand geht über Mitternacht weiter."
      : "Der Modelllauf betrachtet den Tag isoliert, ohne Speicherstand über Mitternacht.";

  return (
    <>
      <nav className={`v4-content ${styles.chips}`} aria-label="Weitere Ansichten" data-testid="start-linkzeile">
        <Link href="/monat" className={styles.chip}>
          Monat
        </Link>
        <Link href="/knoten" className={styles.chip}>
          Knoten
        </Link>
        <Link href="/methodik" className={styles.chip}>
          Methodik
        </Link>
      </nav>
      <div className={`v4-content ${styles.quellen} num`} data-testid="start-quellen-fussnote">
        <p>
          Quelle: Energy-Charts / SMARD, CC BY 4.0
          {dataStand ? ` · Datenstand ${dataStand}` : ""}
          {mastrStand ? ` · MaStR-Stand ${mastrStand}` : ""}.{" "}
          <Link href="/methodik#quellen" aria-label="Methodik und Quellen">
            Methodik
          </Link>
          .
        </p>
        <BkgKurz />
      </div>
      <details className={`v4-content ${styles.annahmen}`} data-testid="start-annahmen">
        <summary>Annahmen &amp; Grenzen</summary>
        <p>
          Die Modellwirkung gilt für eine zusätzliche Referenzflotte von {refGw}
          {" "}GW / {refGwh}{" "}GWh (Modellbasis). {horizonText}{" "}
          {mastrGw
            ? `Der MaStR-Bestand auf der Karte (${mastrGw} GW) ist der beobachtete Anlagenbestand und nicht dieselbe Größe wie die Modellbasis.`
            : null}{" "}
          Wo Euro stehen, ist das als Modellschätzung gekennzeichnet. Details in der{" "}
          <Link href="/methodik">Methodik</Link>.
        </p>
      </details>
    </>
  );
}
