# dolchherz.charakter

[![MIT-Lizenz](https://img.shields.io/badge/Lizenz-MIT-blue)](LICENSE)

[English](README.md) · Deutsch

Ein Daggerheart™-kompatibles Plugin für [Obsidian](https://obsidian.md): ein Charakterbogen zum Anklicken, direkt in deiner Notiz.
Er rechnet abgeleitete Werte aus, führt durch den Stufenaufstieg und speichert alles in der Notiz selbst. **Oberfläche und
Spieldaten sind deutsch.**

<img src="docs/images/sheet.jpg" width="100%" alt="Bildschirmfoto des Charakterbogens von Mira Eschenlauf: Auswahlfelder für Klasse und Herkunft, Kennzahlen, Felder für Trefferpunkte, Rüstung, Stress und Hoffnung sowie der Schadensrechner">

**Inoffizielles Fanprojekt**, ohne Verbindung zu Critical Role, Darrington Press oder Pegasus Spiele.

## Was du brauchst

| | |
| --- | --- |
| **Obsidian** | Version 1.7.2 oder neuer. Geprüft mit 1.15.1 auf dem Mac; auf Mobilgeräten ungetestet. |
| **Sprache** | Deutsch |
| **Spieldaten** | Enthalten: 9 Klassen, 18 Abstammungen, 9 Gemeinschaften, 189 Domänenkarten, 192 Waffen, 34 Rüstungen und 120 Gegenstände aus der deutschen Übersetzung des SRD |

## Installation

1. Lege in deinem Vault den Ordner `.obsidian/plugins/dolchherz.charakter` an.
2. Kopiere `main.js`, `manifest.json` und `styles.css` aus dem
   [neuesten Release](https://github.com/MorastBlitz/dolchherz.charakter/releases/latest) hinein.
3. Starte Obsidian neu, falls es geöffnet war.
4. Aktiviere **dolchherz.charakter** unter Einstellungen → Externe Erweiterungen.

Zum Aktualisieren ersetzt du die drei Dateien. Deine Charaktere stehen in deinen Notizen und bleiben unberührt.

## Erste Schritte

1. Klicke im Menüband links auf den Kopf („dolchherz.charakter“). Die Charakterübersicht öffnet sich.
2. Wähle **Neuen Charakter erstellen** und gib Name und Klasse an. **Empfohlene Werte übernehmen** füllt Attribute, Waffen, Rüstung
   und Gold passend zur Klasse aus.
3. Die neue Notiz öffnet sich mit dem fertigen Bogen.

Oder füge in eine vorhandene Notiz diesen Codeblock ein und klicke auf **Charakterbogen anlegen**:

````markdown
```daggerheart-sheet
```
````

| Klick auf | Wirkung |
| --- | --- |
| Feld bei Trefferpunkten, Rüstung, Stress oder Hoffnung | Markiert bis zu diesem Feld; ein Klick auf das letzte markierte Feld löscht es wieder |
| **Schaden markieren** | Vergleicht den eingegebenen Schaden mit deinen Schwellen und markiert die Trefferpunkte |
| **→ Auslage** bei einer Domänenkarte | Holt die Karte aus der Reserve und markiert Stress in Höhe der Rückrufkosten |

Umrandete Kennzahlen sind verändert: Fahre mit der Maus darüber, um zu sehen, wodurch.

## Was es kann

- Berechnet Rang, Ausweichen, Rüstungswert, Schadensschwellen und Schadenswurf, einschließlich der Boni aus Rüstung und Waffen
- Rechnet Schaden in Trefferpunkte um, mit Resistenz, Rüstungsfeld und auf Wunsch massivem Schaden
- Führt durch den Stufenaufstieg mit Rang-Errungenschaften, Fortschritten und Multiklasse
- Verwaltet Domänenkarten in Auslage und Reserve, mit vollem Kartentext
- Hat einen eigenen Bogen für das Seelentier (Waldläufer\*in, Bestienbund) und zeigt die Bestiengestalten der Druid\*innen
- Zeigt Porträts aus deinem Vault
- Listet alle Charaktere des Vaults auf und tauscht sie als JSON aus

| Domänenkarten | Stufenaufstieg |
| --- | --- |
| <img src="docs/images/domain-cards.jpg" width="400" alt="Abschnitt Domänenkarten mit zwei Karten in der Auslage und einer in der Reserve"> | <img src="docs/images/level-up.jpg" width="400" alt="Abschnitt Stufenaufstieg mit der Liste der Fortschritte und den Schaltflächen zum Anwenden"> |

<details>
<summary>Weitere Bilder: Übersicht, Ausrüstung und Seelentier</summary>

<img src="docs/images/overview.jpg" width="100%" alt="Übersicht mit vier Charakteren samt Klasse, Subklasse, Stufe und Rang">

| Rüstung und Waffen | Seelentier |
| --- | --- |
| <img src="docs/images/equipment.jpg" width="400" alt="Abschnitt Rüstung und Waffen mit Kettenpanzer, Kurzbogen und berechnetem Schadenswurf"> | <img src="docs/images/companion.jpg" width="400" alt="Bogen des Seelentiers mit Werten, Erfahrungen und Ausbildungs-Optionen"> |

</details>

## Dokumentation

| | Deutsch | English |
| --- | --- | --- |
| Das Plugin benutzen: Bogen, Berechnungen, Einstellungen, eigene Daten, Format | [Handbuch](docs/handbuch.md) | [Manual](docs/manual.md) |
| Am Plugin arbeiten: Bauen, Tests, Aufbau, Daten, Release | [Entwicklung](docs/entwicklung.md) | [Development](docs/development.md) |

Die Einstellungen des Plugins verweisen auf dieses Repository, das Handbuch und die Lizenz.

## Stand

Der Bogen deckt die Stufen 1 bis 10 ab. Gewürfelt wird am Tisch: Das Plugin zeigt den Schadenswurf an, würfelt aber nicht selbst.
Von den Subklassen erscheint bisher nur die Basiskarte. Was sonst noch fehlt, steht im
[Handbuch](docs/handbuch.md#grenzen). Probleme bitte als [Issue](../../issues) melden.

## Dank

- [Daggerheart](https://www.daggerheart.com) ist ein Rollenspiel von Darrington Press.
- [daggerheart-srd](https://github.com/seansbox/daggerheart-srd) von seansbox ist die Markdown-Fassung des SRD hinter der Übersetzung.
- [daggerheart-srd-ger](https://github.com/MorastBlitz/daggerheart-srd-ger) ist die deutsche Übersetzung, aus der die Daten
  stammen. Sie wurde mit KI-Werkzeugen erstellt und anschließend redaktionell bearbeitet und geprüft.

Für die Spielleitung gibt es das Schwesterprojekt [dolchherz.md](https://github.com/MorastBlitz/dolchherz.md) mit Gegner\*innen und
Schauplätzen.

## Lizenz und Rechtliches

**Code:** [MIT-Lizenz](LICENSE), © 2026 MorastBlitz.

**Spielinhalte:** Die MIT-Lizenz gilt nicht für die Texte und Werte in `data/` und `src/data/bundled/`, die auch in `main.js`
eingebaut und in den Bildschirmfotos zu sehen sind. Für sie gilt:

> This product includes materials from the Daggerheart System Reference Document 1.0, © Critical Role, LLC. under the terms of
> the Darrington Press Community Gaming (DPCGL) License. More information can be found at <https://www.daggerheart.com>.

Der Lizenztext steht unter <https://darringtonpress.com/license/>. Urheber des Originalmaterials ist Darrington Press. Es wurde
verändert: seansbox hat es nach Markdown übertragen, MorastBlitz hat es ins Deutsche übersetzt und in Datendateien umgewandelt.

Daggerheart™, Darrington Press™ und Critical Role™ sind Marken ihrer jeweiligen Inhaber. Sie werden hier nur genannt, um zu
beschreiben, womit das Plugin kompatibel ist.
