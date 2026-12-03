# Flexible Netzanschlüsse am 80 MW-Umspannwerk: 0,27 % gegen 12,99 %

*Warum der Knotentyp entscheidet, was netzdienliches Fahren nach § 17 Abs. 2b EnWG wirtschaftlich kostet.*

*Stand der Zahlen und Rechtslage: 03.12.2026. Quellen stehen in eckigen Klammern, die Liste folgt am Ende. Gemeint sind Batterie-Großspeicher.*

<!--ARTIKELTEXT_START-->

## Drei Regeln, ein Flaschenhals

Für Großbatteriespeicher in Deutschland treffen Ende 2026 drei regulatorische Rahmenbedingungen gleichzeitig aufeinander. Erstens hat der Bundesgerichtshof im Juli 2025 entschieden, dass Verteilernetzbetreiber auch von rein netzgekoppelten Stand-Alone-Speichern einen Baukostenzuschuss nach dem Leistungspreismodell verlangen dürfen. [Q1] Zweitens knüpft der Entwurf der Bundesnetzagentur zur Netzentgeltreform AgNes den vollen Bestandsschutz der Netzentgeltbefreiung nach § 118 Abs. 6 EnWG für neue Projekte an eine verbindliche Investitionsentscheidung vor dem Inkrafttreten. [Q2] Drittens bleibt der reale Engpass für neue Projekte die freie Kapazität am Umspannwerk.

Flexible Netzanschlussvereinbarungen nach § 17 Abs. 2b EnWG sollen diesen Knoten lösen: Der Speicher kommt früher ans Netz, akzeptiert dafür aber vertragliche Leistungsgrenzen in kritischen Netzsituationen, in der Regel ohne Entschädigung. [Q3] In der Praxis stellt sich damit eine nüchterne Rechenfrage: Wie viel Jahreserlös kostet diese Rücksichtnahme wirklich?

## Dieselbe Regel, völlig anderes Ergebnis

Auf Basis der öffentlichen Viertelstundendaten (Energy-Charts und SMARD) haben wir drei typische 80 MW-Modellknoten für einen 51,9 MW-Großspeicher durchgerechnet. [Q4, Q5] Verglichen wird reiner Day-Ahead-Marktbetrieb gegen knotentreues Fahren, das jede Trafo-Überlast über 80 MW strikt vermeidet:

- **Solarknoten Süd (Sommer, 61 Tage):** Reiner Marktbetrieb erzeugt 89 Überlast-Viertelstunden. Knotentreues Fahren drückt sie auf 0 und kostet ganze **0,27 % Erlös**. [Q4]
- **Windknoten Nord (Herbst, 48 Tage):** 145 Überlast-Viertelstunden sinken auf 0. Der Erlösverzicht liegt bei **1,88 %**. [Q4]
- **Stadtknoten / reiner Lastknoten (Herbst, 48 Tage):** Bei einem kleineren 10,4 MW-Speicher sind es noch 0,28 % Verlust (73 auf 0 Viertelstunden). Bei 51,9 MW springen die Konflikte aber auf 614 Überlast-Viertelstunden und kosten **12,99 % Erlös**. [Q4]

## Die Physik hinter der Asymmetrie

Entscheidend ist die Korrelation zwischen lokalem Trafo-Lastfluss und bundesweitem Börsenpreis. Am Erzeugungsknoten mit viel Photovoltaik oder Wind fällt hohe lokale Einspeisung meist mit niedrigen Day-Ahead-Preisen zusammen. Ein marktgetriebener Speicher will genau dann laden und zieht Leistung ab, bevor der Transformator überlastet wird. Konflikte treten nur in wenigen Rand-Viertelstunden auf.

Am reinen Lastknoten dreht sich das Muster um. Hier fließt Leistung fast dauerhaft in Bezugsrichtung. Fällt der Börsenpreis bei gleichzeitig hoher Grundlast, lädt der Speicher zusätzlich auf die bestehende Bezugslast. Je größer die Speicherleistung im Verhältnis zur Transformatorgrenze wird, desto häufiger muss eine flexible Vereinbarung eingreifen.

## Einordnung

Eine pauschale Bewertung von Großspeichern im Verteilnetz greift zu kurz. An Wind- und Solarknoten lässt sich selbst große Speicherleistung über eine flexible Netzanschlussvereinbarung nach § 17 Abs. 2b EnWG nahezu ohne Erlöseinbuße netzdienlich integrieren. Der Zeitgewinn gegenüber jahrelangem Netzausbau überkompensiert einen Erlösverzicht unter 2 % in der Regel deutlich. An stark ausgelasteten Lastknoten entscheidet dagegen die saubere Dimensionierung am konkreten Viertelstunden-Lastgang.

<!--ARTIKELTEXT_ENDE-->

> ### Was dieser Beitrag vereinfacht
>
> - **Modellknoten statt realem Schaltzustand.** Gerechnet wird gegen eine feste 80 MW-Wirkleistungsgrenze ohne n-1-Ausfallrechnung und ohne Blindleistungsbegrenzung.
> - **Reiner Day-Ahead-Markt.** Intraday-Handel, Regelleistung und Preisrückwirkungen großer Flotten sind in dieser Knotenrechnung nicht enthalten.
> - **Perfekte Tagessicht und 85 % Wirkungsgrad.** Reale Betriebsführungen erreichen wegen Prognosefehlern geringere Erlöse; das relative Muster zwischen Erzeugungs- und Lastknoten bleibt davon unberührt.
> - **Keine Rechtsberatung.** Rechtsstand ist der 03.12.2026; die AgNes-Festlegung der Bundesnetzagentur befindet sich im Verfahren.

---

## Quellen

Alle Links am 03.12.2026 abgerufen. Stand = Veröffentlichungs- bzw. Abrufdatum.

| Nr. | Quelle | Stand | Link |
|---|---|---|---|
| Q1 | Bundesgerichtshof: Beschluss vom 15.07.2025 (Az. EnVR 1/24) zum Baukostenzuschuss für Batteriespeicher | 15.07.2025 | https://www.bundesgerichtshof.de |
| Q2 | Bundesnetzagentur: Hintergrundpapier und Verfahren zur Netzentgeltreform AgNes (§ 118 Abs. 6 EnWG) | 2026 | https://www.bundesnetzagentur.de/DE/Fachthemen/ElektrizitaetundGas/Speicher/start.html |
| Q3 | Gesetze im Internet: § 17 Abs. 2b EnWG (Flexible Netzanschlussvereinbarungen) | Abruf 03.12.2026 | https://www.gesetze-im-internet.de/enwg_2005/__17.html |
| Q4 | SpeicherPilot: Viertelstunden-Knotensimulation (Wind, Solar, Stadt, 80 MW Grenze) | 03.12.2026 | https://www.speicherpilot.app/knoten |
| Q5 | Energy-Charts (Fraunhofer ISE) und SMARD (Bundesnetzagentur): Day-Ahead-Preise DE-LU und Erzeugungsdaten | Abruf 03.12.2026 | https://www.smard.de |
