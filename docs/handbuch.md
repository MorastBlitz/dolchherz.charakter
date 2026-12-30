# Handbuch

[English](manual.md) · Deutsch · [Zurück zur Übersicht](../README.de.md)

- [Codeblöcke und Befehle](#codeblöcke-und-befehle)
- [Charakter anlegen](#charakter-anlegen)
- [Der Bogen](#der-bogen)
- [Was berechnet wird](#was-berechnet-wird)
- [Stufenaufstieg](#stufenaufstieg)
- [Seelentier](#seelentier)
- [Exportieren, importieren, löschen](#exportieren-importieren-löschen)
- [Einstellungen](#einstellungen)
- [Eigene Spieldaten](#eigene-spieldaten)
- [Format in der Notiz](#format-in-der-notiz)
- [Grenzen](#grenzen)

## Codeblöcke und Befehle

| Codeblock | Zeigt |
| --- | --- |
| `daggerheart-sheet` | Den Charakterbogen dieser Notiz |
| `daggerheart-overview` | Eine Tabelle aller Charaktere im Vault mit Klasse, Subklasse, Stufe und Rang |

Beide Blöcke bleiben leer; die Daten stehen in den Eigenschaften (Frontmatter) der Notiz.

Die Befehle findest du in der Befehlspalette (`Strg/Cmd+P`):

| Befehl | Wirkung |
| --- | --- |
| Charakterübersicht öffnen | Öffnet die Übersicht, wie der Kopf im Menüband |
| Neuen Charakter erstellen | Öffnet den Dialog für einen neuen Charakter |
| Charakterbogen-Codeblock einfügen | Fügt `daggerheart-sheet` an der Schreibmarke ein |
| Charakterübersicht-Codeblock einfügen | Fügt `daggerheart-overview` an der Schreibmarke ein |
| Charakter als JSON exportieren | Schreibt eine `.json` neben die Notiz |
| Charakter aus JSON importieren | Übernimmt eine JSON-Datei aus dem Vault in die Notiz |

## Charakter anlegen

**Neuen Charakter erstellen** fragt nach:

- **Name:** wird auch der Name der Notiz.
- **Klasse:** Danach erscheinen die **Startoptionen** der Klasse, zum Beispiel ein Trank.
- **Empfohlene Werte übernehmen:** setzt Attribute, Startwaffen, Rüstung und eine Handvoll Gold nach der Empfehlung der Klasse.
- **Startinventar:** Gegenstände durch Komma getrennt. Eine Zahl davor gilt als Anzahl, etwa `3 Fackel`.

Die Notiz landet im [Charakterordner](#einstellungen). Abstammung, Gemeinschaft, Subklasse, Erfahrungen und Domänenkarten wählst du
danach im Bogen.

## Der Bogen

| Abschnitt | Inhalt |
| --- | --- |
| Kopf | Porträt, Name, Klasse, Subklasse, Stufe, Übung, Herkunft und die berechneten Kennzahlen |
| Schaden & Gesundheit | Trefferpunkte, Rüstung, Stress, Hoffnung, Schadensrechner und Zustände |
| Attribute & Erfahrungen | Die sechs Attribute und alle Erfahrungen |
| Rüstung & Waffen | Aktive Rüstung, Primär- und Sekundärwaffe mit Schadenswurf, zwei mitgeführte Waffen |
| Fähigkeiten | Klasse, Hoffnung, Subklasse, Abstammung und Gemeinschaft zum Aufklappen; bei Druid\*innen auch die Bestiengestalten bis zum aktuellen Rang |
| Seelentier | Nur bei Waldläufer\*innen mit der Subklasse Bestienbund |
| Domänenkarten | Auslage und Reserve |
| Inventar & Gold | Beute, Verbrauchsgüter, eigene Gegenstände, Gold in Handvoll, Beutel und Truhe |
| Stufenaufstieg | Stufe erhöhen, Fortschritte, ab Stufe 5 Multiklasse |

Rüstungen und Waffen stehen nur bis zum aktuellen Rang zur Auswahl.

### Schadensrechner

1. Gib den Schaden ein. **Resistenz** halbiert ihn, aufgerundet.
2. Der Bogen zeigt, wie viele Trefferpunkte das kostet: Leicht 1, Mittel 2, Schwer 3.
3. **Schaden markieren** trägt sie ein. **Rüstungsfeld & reduzieren** markiert zusätzlich ein Rüstungsfeld und spart einen
   Trefferpunkt.

Sind alle Trefferpunkte oder der gesamte Stress markiert, weist der Bogen auf den Todeszug oder den Zustand Verwundbar hin.

### Zustände

Versteckt, Festgesetzt und Verwundbar lassen sich ankreuzen; die Kurzregel steht darunter. Sie ändern keine Werte.

### Domänenkarten

Zur Auswahl stehen Karten deiner Domänen bis zu deiner Stufe. In der Auslage liegen höchstens 5 Karten, insgesamt sind es höchstens
Stufe + 1. **→ Auslage** markiert Stress in Höhe der Rückrufkosten. Ist die Auslage voll, wandert dabei ihre letzte Karte in die
Reserve.

### Porträts

**Bild wählen** listet die Bilder deines Vaults auf. Das Format der Miniatur ist einstellbar (Automatisch, 1:1, 3:2, 2:3); ein Klick
zeigt das Bild groß.

## Was berechnet wird

| Wert | Berechnung |
| --- | --- |
| Rang | Stufe 1: 1, ab Stufe 2: 2, ab Stufe 5: 3, ab Stufe 8: 4 |
| Ausweichen | Wert der Klasse + Fortschritte + Ausrüstung |
| Rüstungswert | Basiswert der Rüstung + Ausrüstung, höchstens 12 |
| Schadensschwellen | Basisschwellen der Rüstung + Stufe; ohne Rüstung Stufe und 2 × Stufe |
| Trefferpunkte | Wert der Klasse + Fortschritte, höchstens 12 |
| Stress | 6 + Fortschritte, höchstens 12 |
| Schadenswurf | So viele Würfel wie deine Übung, dazu der feste Bonus der Waffe |

**Ausrüstung:** Aus den Merkmalen der aktiven Rüstung und der beiden geführten Waffen liest das Plugin Angaben wie „+1 auf Ausweichen“
oder „−1 auf Geschick“. Sie wirken auf Ausweichen, Rüstungswert, Schadensschwellen und alle sechs Attribute. Mitgeführte Waffen zählen
nicht. Veränderte Kennzahlen sind umrandet, veränderte Attribute haben ein Fragezeichen; beide zeigen beim Darüberfahren die Quellen.

## Stufenaufstieg

Steige über **Stufe erhöhen (+1)** auf, nicht über das Feld „Stufe“ im Kopf. Nur die Schaltfläche vergibt die zwei Fortschritte und
auf Stufe 2, 5 und 8 die Rang-Errungenschaften:

- Übung +1 und eine neue Erfahrung mit +2
- auf Stufe 5 und 8 werden außerdem die Markierungen der Attribute gelöscht

| Fortschritt | Im Bogen |
| --- | --- |
| Zwei Attribute +1, zwei Erfahrungen +1 | Zwei auswählen und anwenden. Erhöhte Attribute sind bis zur nächsten Löschung gesperrt. |
| Trefferpunkt-, Stressfeld, Ausweichen +1 | Schaltfläche |
| Übung +1 | Schaltfläche, kostet beide Fortschritte |
| Domänenkarte, Subklassenkarte, Multiklasse | Musst du selbst nachhalten, siehe [Grenzen](#grenzen) |

Nicht genutzte Fortschritte verfallen beim nächsten Aufstieg.

**Multiklasse** ab Stufe 5: Klasse, Domäne, Klassenfähigkeit und Subklasse wählen. Karten der zusätzlichen Domäne stehen bis zur
halben Stufe (aufgerundet) zur Auswahl.

## Seelentier

Der Bogen erscheint bei Klasse Waldläufer\*in und Subklasse Bestienbund. Ausweichen beginnt bei 10, Stress bei 3 Feldern. Ab Stufe 2
gibt es je Stufe eine Ausbildung:

| Ausbildung | Der Bogen rechnet mit |
| --- | --- |
| Auf der Hut (bis 3×) | Ausweichen +2 |
| Widerstandsfähig (bis 3×) | Ein Stressfeld mehr |
| Licht im Dunkeln | Ein Hoffnungsfeld mehr für deinen Charakter |
| Intelligent, Wütend (je bis 3×) | Nein: Erfahrung, Würfel oder Distanz selbst anpassen |
| Trostspende, Gerüstet, Seelenband | Nein: reine Regeltexte |

## Exportieren, importieren, löschen

- Der Export heißt wie die Notiz und **überschreibt** eine gleichnamige `.json` ohne Rückfrage.
- Der Import **ersetzt** die Charakterdaten der geöffneten Notiz ohne Rückfrage. Den Codeblock fügt er nicht ein.
- **Charakterdaten löschen** am Ende des Bogens fragt nach und entfernt nur die Daten; die Notiz bleibt.

## Einstellungen

| Einstellung | Standard | Wirkung |
| --- | --- | --- |
| Datenordner | `data` | Ordner im Vault mit [eigenen Spieldaten](#eigene-spieldaten) |
| Vault-Daten verwenden | an | Nutzt den Datenordner, wenn er gültige Dateien enthält |
| Charakterordner | `Charaktere` | Ziel für neue Charaktere |
| Massiver Schaden | aus | Ab dem Doppelten der Schweren Schwelle werden 4 Trefferpunkte markiert |
| Rang-Errungenschaften automatisch anwenden | an | Siehe [Stufenaufstieg](#stufenaufstieg) |
| Über dieses Plugin | | Version und Links zu diesem Handbuch, zum Repository und zur Lizenz |

## Eigene Spieldaten

Liegt im Datenordner eine gültige `klassen.json`, ersetzt der Ordner die mitgelieferten Daten **vollständig**. Fehlt dann eine der
anderen Dateien, ist diese Liste leer. Kopiere deshalb am besten alle Dateien aus
[`data/`](https://github.com/MorastBlitz/dolchherz.charakter/tree/main/data) und ändere sie dort.

| Datei | Aufbau |
| --- | --- |
| `klassen.json`, `subklassen.json`, `abstammungen.json`, `gemeinschaften.json`, `domaenen.json` | Liste |
| `waffen.json` | Objekt mit der Liste `waffen` |
| `ruestungen.json` | Objekt mit der Liste `ruestungen` |
| `beute.json`, `verbrauchsgueter.json` | Objekt mit der Liste `items` |

Andere Dateien im Ordner beachtet das Plugin nicht. Änderungen lädt es selbst; einen offenen Bogen musst du dafür neu öffnen. Nach dem
Anlegen neuer Dateien starte Obsidian neu.

Charaktere verweisen über den **Namen** auf die Daten. Benennst du etwa eine Waffe um, findet ein Bogen sie nicht mehr.

## Format in der Notiz

So sieht ein leerer Bogen in den Eigenschaften der Notiz aus:

```yaml
daggerheart:
  type: character
  version: 1
  name: ""
  pronomen: ""
  portrait: ""
  portraitFormat: 1:1
  klasse: ""
  subklasse: ""
  stufe: 1
  herkunft: { abstammung: "", gemeinschaft: "", gemischt: false, abstammungsfaehigkeiten: [] }
  attribute: { agilitaet: 0, staerke: 0, geschick: 0, instinkt: 0, praesenz: 0, wissen: 0 }
  attributMarkierungen: []
  ausweichenBonus: 0
  uebung: 1
  fortschritteOffen: 0
  ruestung: { name: "", markierteFelder: 0 }
  tpMarkiert: 0
  stressMarkiert: 0
  hoffnung: 2
  tpZusatz: 0
  stressZusatz: 0
  erfahrungen: [ { name: "", mod: 2 }, { name: "", mod: 2 } ]
  waffen: { primaer: "", sekundaer: "", inventar: [] }
  domaenenkarten: { auslage: [], reserve: [] }
  multiklasse: { klasse: null, domaene: null, klassenfaehigkeit: null, subklasse: null, auslage: [] }
  zustaende: []
  inventar: []
  beute: []
  seelentier:
    name: ""
    tier: ""
    portrait: ""
    portraitFormat: 1:1
    schadenswuerfel: W6
    distanz: unmittelbar
    schadenstyp: phy
    stressMarkiert: 0
    erfahrungen: [ { name: "", mod: 2 }, { name: "", mod: 2 } ]
    ausbildung: []
  gold: { handvoll: 0, beutel: 0, truhe: 0 }
  notizen: ""
```

- `portrait` ist ein Pfad im Vault, `portraitFormat` eines von `auto`, `1:1`, `3:2`, `2:3`.
- `fortschritteOffen` zählt die offenen Fortschritte der aktuellen Stufe (0 bis 2).
- `tpZusatz`, `stressZusatz` und `ausweichenBonus` sind dauerhafte Zuschläge. Boni aus Herkunft oder Subklasse kannst du hier eintragen.
- `zustaende` kennt `versteckt`, `festgesetzt` und `verwundbar`.
- `beute` stammt aus älteren Versionen; Einträge wandern ins `inventar`.

Fehlende Felder ergänzt das Plugin beim Laden mit Standardwerten.

## Grenzen

- Das Plugin würfelt nicht.
- Von der Subklasse erscheint nur die Basiskarte, nicht Spezialisierung und Meisterschaft.
- Die Fortschritte Domänenkarte, Subklassenkarte und Multiklasse werden nicht von den offenen Fortschritten abgezogen. Eine zusätzliche
  Domänenkarte über Stufe + 1 hinaus lässt sich im Bogen nicht aufnehmen.
- Boni aus Fähigkeiten, Herkunft und Domänenkarten rechnet der Bogen nicht ein, auch keine Boni auf Angriff oder Schaden.
- Die Klassenfähigkeit der Multiklasse wird nur mit Namen genannt, nicht mit Text.
- `gemischt`, `abstammungsfaehigkeiten` und `notizen` werden gespeichert, aber nicht angezeigt.
- Hoffnung ist auf 6 begrenzt, mit „Licht im Dunkeln“ auf 7.
