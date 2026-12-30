# Manual

English · [Deutsch](handbuch.md) · [Back to overview](../README.md)

The interface is in German. This manual gives the German labels in quotation marks and uses the English game terms for explanations;
the [glossary](#glossary) lists both.

- [Code blocks and commands](#code-blocks-and-commands)
- [Creating a character](#creating-a-character)
- [The sheet](#the-sheet)
- [What is calculated](#what-is-calculated)
- [Leveling up](#leveling-up)
- [Companion](#companion)
- [Export, import, delete](#export-import-delete)
- [Settings](#settings)
- [Your own game data](#your-own-game-data)
- [Format in the note](#format-in-the-note)
- [Limits](#limits)
- [Glossary](#glossary)

## Code blocks and commands

| Code block | Shows |
| --- | --- |
| `daggerheart-sheet` | The character sheet of this note |
| `daggerheart-overview` | A table of all characters in the vault with class, subclass, level and tier |

Both blocks stay empty; the data is in the properties (frontmatter) of the note.

You find the commands in the command palette (`Ctrl/Cmd+P`):

| Command | Effect |
| --- | --- |
| „Charakterübersicht öffnen“ | Opens the overview, like the head icon in the ribbon |
| „Neuen Charakter erstellen“ | Opens the dialog for a new character |
| „Charakterbogen-Codeblock einfügen“ | Inserts `daggerheart-sheet` at the cursor |
| „Charakterübersicht-Codeblock einfügen“ | Inserts `daggerheart-overview` at the cursor |
| „Charakter als JSON exportieren“ | Writes a `.json` file next to the note |
| „Charakter aus JSON importieren“ | Loads a JSON file from the vault into the note |

## Creating a character

„Neuen Charakter erstellen“ asks for:

- **„Name“:** also becomes the name of the note.
- **„Klasse“ (class):** the starting options of the class („Startoptionen“), such as a potion, then appear below.
- **„Empfohlene Werte übernehmen“:** sets traits, starting weapons, armor and a handful of gold as suggested for the class.
- **„Startinventar“ (starting inventory):** items separated by commas. A leading number is the quantity, for example `3 Fackel`.

The note is created in the [character folder](#settings). You choose ancestry, community, subclass, Experiences and domain cards on the
sheet afterwards.

## The sheet

| Section | Contents |
| --- | --- |
| Header | Portrait, name, class, subclass, level, Proficiency, heritage and the calculated key values |
| „Schaden & Gesundheit“ | Hit points, armor, Stress, Hope, damage calculator and conditions |
| „Attribute & Erfahrungen“ | The six traits and all Experiences |
| „Rüstung & Waffen“ | Active armor, primary and secondary weapon with damage roll, two carried weapons |
| „Fähigkeiten“ | Class, Hope, subclass, ancestry and community features, each collapsible; for druids also the Beastforms up to the current tier |
| „Seelentier“ | Companion, only for rangers with the Beastbound subclass („Bestienbund“) |
| „Domänenkarten“ | Loadout and vault |
| „Inventar & Gold“ | Loot, consumables, your own items, gold in handfuls, bags and chests |
| „Stufenaufstieg“ | Level up, advancements, multiclassing from level 5 |

Armor and weapons are only offered up to your current tier.

### Damage calculator

1. Enter the damage. „Resistenz“ (resistance) halves it, rounded up.
2. The sheet shows how many hit points that costs: Minor 1, Major 2, Severe 3.
3. „Schaden markieren“ marks them. „Rüstungsfeld & reduzieren“ also marks an armor slot and saves one hit point.

When all hit points or all Stress are marked, the sheet reminds you of the death move or the Vulnerable condition.

### Conditions

You can tick Hidden, Restrained and Vulnerable; a short rule is shown below each. They do not change any values.

### Domain cards

You can choose cards from your domains up to your level. The loadout holds at most 5 cards, and the total is at most level + 1.
„→ Auslage“ marks Stress equal to the recall cost. If the loadout is full, its last card moves to the vault.

### Portraits

„Bild wählen“ lists the images in your vault. You can set the format of the thumbnail (automatic, 1:1, 3:2, 2:3); click it to see the
image in full size.

## What is calculated

| Value | Calculation |
| --- | --- |
| Tier | Level 1: 1, from level 2: 2, from level 5: 3, from level 8: 4 |
| Evasion | Class value + advancements + equipment |
| Armor Score | Base score of the armor + equipment, at most 12 |
| Damage thresholds | Base thresholds of the armor + level; without armor, level and 2 × level |
| Hit points | Class value + advancements, at most 12 |
| Stress | 6 + advancements, at most 12 |
| Damage roll | As many dice as your Proficiency, plus the fixed bonus of the weapon |

**Equipment:** the plugin reads entries such as „+1 auf Ausweichen“ (+1 to Evasion) or „−1 auf Geschick“ (−1 to Finesse) from the
features of the active armor and the two wielded weapons. They affect Evasion, Armor Score, damage thresholds and all six traits.
Carried weapons do not count. Modified key values have a border and modified traits a question mark; hover over either to see the
sources.

## Leveling up

Level up with „Stufe erhöhen (+1)“, not with the „Stufe“ field in the header. Only the button grants the two advancements and, at levels
2, 5 and 8, the tier achievements:

- Proficiency +1 and a new Experience at +2
- at levels 5 and 8, the marks on your traits are also cleared

| Advancement | On the sheet |
| --- | --- |
| Two traits +1, two Experiences +1 | Pick two and apply. Raised traits are locked until the marks are next cleared. |
| Hit point slot, Stress slot, Evasion +1 | Button |
| Proficiency +1 | Button, costs both advancements |
| Domain card, subclass card, multiclass | You have to keep track of these yourself, see [Limits](#limits) |

Unused advancements are lost when you next level up.

**Multiclassing** („Multiklasse“) from level 5: choose a class, domain, class feature and subclass. Cards from the additional domain are
offered up to half your level, rounded up.

## Companion

The sheet appears for class „Waldläufer\*in“ (ranger) and subclass „Bestienbund“ (Beastbound). Evasion starts at 10 and Stress at 3
slots. From level 2 there is one training option per level:

| Training | Applied by the sheet |
| --- | --- |
| „Auf der Hut“ (Aware, up to 3×) | Evasion +2 |
| „Widerstandsfähig“ (Resilient, up to 3×) | One more Stress slot |
| „Licht im Dunkeln“ (Light in the Dark) | One more Hope slot for your character |
| „Intelligent“ (Intelligent), „Wütend“ (Vicious), up to 3× each | No: adjust the Experience, die or range yourself |
| „Trostspende“ (Creature Comfort), „Gerüstet“ (Armored), „Seelenband“ (Bonded) | No: rules text only |

## Export, import, delete

- The export has the same name as the note and **overwrites** an existing `.json` with that name without asking.
- The import **replaces** the character data of the open note without asking. It does not insert the code block.
- „Charakterdaten löschen“ at the end of the sheet asks first and only removes the data; the note stays.

## Settings

| Setting | Default | Effect |
| --- | --- | --- |
| „Datenordner“ | `data` | Folder in the vault with [your own game data](#your-own-game-data) |
| „Vault-Daten verwenden“ | on | Uses the data folder if it contains valid files |
| „Charakterordner“ | `Charaktere` | Where new characters are created |
| „Massiver Schaden“ | off | Massive damage: 4 hit points are marked from twice the Severe threshold |
| „Rang-Errungenschaften automatisch anwenden“ | on | Applies tier achievements, see [Leveling up](#leveling-up) |
| „Über dieses Plugin“ | | Version and links to the German manual, the repository and the license |

## Your own game data

If the data folder contains a valid `klassen.json`, the folder replaces the included data **completely**. If one of the other files is
missing, that list is empty. It is therefore best to copy all files from
[`data/`](https://github.com/MorastBlitz/dolchherz.charakter/tree/main/data) and edit them there.

| File | Structure |
| --- | --- |
| `klassen.json`, `subklassen.json`, `abstammungen.json`, `gemeinschaften.json`, `domaenen.json` | List |
| `waffen.json` | Object with the list `waffen` |
| `ruestungen.json` | Object with the list `ruestungen` |
| `beute.json`, `verbrauchsgueter.json` | Object with the list `items` |

The plugin ignores other files in the folder. It loads changes by itself, but you have to reopen a sheet that is already open. Restart
Obsidian after adding new files.

Characters refer to the data by **name**. If you rename a weapon, for example, a sheet that uses it can no longer find it.

## Format in the note

This is what an empty sheet looks like in the properties of the note:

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

- `portrait` is a path in the vault, `portraitFormat` one of `auto`, `1:1`, `3:2`, `2:3`.
- `fortschritteOffen` counts the open advancements of the current level (0 to 2).
- `tpZusatz`, `stressZusatz` and `ausweichenBonus` are permanent bonuses to hit points, Stress and Evasion. You can enter bonuses from
  your heritage or subclass here.
- `zustaende` accepts `versteckt` (Hidden), `festgesetzt` (Restrained) and `verwundbar` (Vulnerable).
- `beute` comes from older versions; its entries are moved to `inventar`.

The plugin fills in missing fields with default values when loading.

## Limits

- The plugin does not roll dice.
- Only the foundation card of a subclass is shown, not specialization and mastery.
- The advancements for a domain card, subclass card and multiclass are not deducted from the open advancements. The sheet does not let you
  add an extra domain card beyond level + 1.
- Bonuses from features, heritage and domain cards are not included, nor are bonuses to attack or damage rolls.
- The class feature gained by multiclassing is shown by name only, without its text.
- `gemischt` (mixed ancestry), `abstammungsfaehigkeiten` and `notizen` are stored but not shown.
- Hope is limited to 6, or 7 with „Licht im Dunkeln“.

## Glossary

| German | English | German | English |
| --- | --- | --- | --- |
| Abstammung | Ancestry | Rang | Tier |
| Agilität | Agility | Reserve | Vault |
| Auslage | Loadout | Rückruf | Recall cost |
| Ausweichen | Evasion | Rüstungswert | Armor Score |
| Erfahrung | Experience | Schwellen | Damage thresholds |
| Fortschritt | Advancement | Stärke | Strength |
| Gemeinschaft | Community | Stufe | Level |
| Geschick | Finesse | TP (Trefferpunkte) | Hit points |
| Hoffnung | Hope | Übung | Proficiency |
| Instinkt | Instinct | W6, W8, … | d6, d8, … |
| Präsenz | Presence | Wissen | Knowledge |
