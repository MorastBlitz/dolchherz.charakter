# Entwicklung

[English](development.md) · Deutsch · [Zurück zur Übersicht](../README.de.md)

## Bauen und testen

Du brauchst Node.js mit npm.

```sh
git clone https://github.com/MorastBlitz/dolchherz.charakter && cd dolchherz.charakter
npm ci
npm test
npm run build
```

| Befehl | Wirkung |
| --- | --- |
| `npm run dev` | Baut `main.js` bei jeder Änderung neu, ohne Typprüfung |
| `npm run build` | Typprüfung und fertiges `main.js` |
| `npm test` | Unit-Tests der Regelberechnungen mit Vitest |
| `npm run deploy` | Kopiert das Plugin in den Vault, siehe unten |
| `npm run sync-data` | Übernimmt Spieldaten, siehe [Daten](#daten) |

Die Tests decken `src/logic/` ab. Die Darstellung in Obsidian prüfen sie nicht.

**`npm run deploy`** kopiert `main.js`, `manifest.json` und `styles.css` in deinen Vault. Baue vorher mit `npm run build`. Den Vault
sucht das Skript in dieser Reihenfolge:

1. Pfad als Argument: `npm run deploy -- "/Pfad/zum/Vault"`
2. Datei `.vaultpfad` im Projektordner, ein Pfad pro Zeile. Der erste vorhandene Vault gilt. Git ignoriert die Datei.
3. Der Ordner, in dem das Projekt liegt

Ist das Plugin dort schon installiert, aktualisiert das Skript dessen Ordner, auch wenn er anders heißt. Sonst legt es
`.obsidian/plugins/dolchherz.charakter` an. Es löscht nichts, und deine Einstellungen in `data.json` bleiben erhalten.

## Aufbau

| Pfad | Inhalt |
| --- | --- |
| `src/main.ts` | Einstieg: Codeblöcke, Befehle, Menüband |
| `src/model/` | Typen für Charakter und Spieldaten, Standardwerte |
| `src/logic/` | Regelberechnungen ohne Abhängigkeit von Obsidian, mit Tests |
| `src/data/` | Laden der Spieldaten und die eingebauten Daten |
| `src/frontmatter/` | Lesen und Schreiben der Charakterdaten in der Notiz |
| `src/render/` | Darstellung; je Abschnitt des Bogens eine Datei in `sections/` |
| `src/character/` | Anlegen, Export und Import |
| `src/view/`, `src/ui/`, `src/settings/` | Übersicht, Dialoge, Einstellungen |
| `data/` | Datenbestand aus der deutschen SRD-Übersetzung |
| `tests/` | Unit-Tests |
| `scripts/` | `deploy` und `sync-data` |

Der Bogen schreibt nur bei echten Änderungen ins Frontmatter. Sonst würde jedes Schreiben ein neues Zeichnen auslösen und umgekehrt.

## Daten

| Datei | Einträge | Im Plugin |
| --- | --- | --- |
| `klassen.json` | 9 | ja |
| `subklassen.json` | 54 (18 Subklassen mit je 3 Karten) | ja, bisher nur die Basiskarten |
| `abstammungen.json` | 18 | ja |
| `gemeinschaften.json` | 9 | ja |
| `domaenen.json` | 189 | ja |
| `waffen.json` | 192 | ja |
| `ruestungen.json` | 34 | ja |
| `beute.json` | 60 | ja |
| `verbrauchsgueter.json` | 60 | ja |
| `gegner.json`, `schauplaetze.json`, `regelwerk.md` | | nein |

Eingebaut wird, was in `src/data/bundled/` liegt. `npm run sync-data` füllt diesen Ordner aus `../data`, also aus dem Ordner `data` im
Vault neben dem Projekt, **nicht** aus `data/` im Repository.

Für alle Daten gilt die [Lizenz der Spielinhalte](../README.de.md#lizenz-und-rechtliches), nicht die MIT-Lizenz.

## Release

1. Version in `package.json`, `package-lock.json` und `manifest.json` erhöhen und in `versions.json` mit der kleinsten unterstützten
   Obsidian-Version eintragen.
2. `npm test` und `npm run build` ausführen, dann committen und pushen.
3. Einen Tag mit genau dieser Versionsnummer ohne vorangestelltes `v` setzen; so erwartet es Obsidian.
4. Ein Release zu diesem Tag anlegen und `main.js`, `manifest.json` und `styles.css` anhängen.
