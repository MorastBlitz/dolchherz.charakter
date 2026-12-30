# dolchherz.charakter

[![MIT license](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

English · [Deutsch](README.de.md)

A Daggerheart™ Compatible plugin for [Obsidian](https://obsidian.md): a clickable character sheet inside your note. It works out
derived values, guides you through leveling up and stores everything in the note itself. **The interface and all game data are in
German.**

<img src="docs/images/sheet.jpg" width="100%" alt="Screenshot of a character sheet in German: drop-downs for class and heritage, key values, slots for hit points, armor, Stress and Hope, and the damage calculator">

**Unofficial fan project**, not affiliated with or endorsed by Critical Role, Darrington Press or Pegasus Spiele.

## What you need

| | |
| --- | --- |
| **Obsidian** | Version 1.7.2 or later. Checked with 1.15.1 on a Mac; not tested on mobile devices. |
| **Language** | German |
| **Game data** | Included: 9 classes, 18 ancestries, 9 communities, 189 domain cards, 192 weapons, 34 armors and 120 items from the German translation of the SRD |

## Installation

1. In your vault, create the folder `.obsidian/plugins/dolchherz.charakter`.
2. Copy `main.js`, `manifest.json` and `styles.css` from the
   [latest release](https://github.com/MorastBlitz/dolchherz.charakter/releases/latest) into it.
3. Restart Obsidian if it was open.
4. Enable **dolchherz.charakter** under Settings → Community plugins.

To update, replace the three files. Your characters are stored in your notes and are not affected.

## First steps

1. Click the head icon in the ribbon on the left („dolchherz.charakter“) to open the character overview.
2. Choose „Neuen Charakter erstellen“ (create a new character) and enter a name and class. „Empfohlene Werte übernehmen“ fills in
   the traits, weapons, armor and gold suggested for the class.
3. The new note opens with the finished sheet.

Or add this code block to an existing note and click „Charakterbogen anlegen“ (create character sheet):

````markdown
```daggerheart-sheet
```
````

| Click on | Effect |
| --- | --- |
| A slot for hit points, armor, Stress or Hope | Marks everything up to that slot; clicking the last marked slot clears it |
| „Schaden markieren“ (mark damage) | Compares the damage you entered with your thresholds and marks the hit points |
| „→ Auslage“ (to loadout) on a domain card | Moves the card out of the vault and marks Stress equal to its recall cost |

Key values with a colored border have been modified: hover over them to see why.

## What it does

- Works out tier, Evasion, Armor Score, damage thresholds and damage rolls, including bonuses from armor and weapons
- Turns damage into hit points, with resistance, armor slots and optional massive damage
- Guides you through leveling up, with tier achievements, advancements and multiclassing
- Manages domain cards in loadout and vault, with the full card text
- Has a separate sheet for the ranger's companion (Beastbound) and shows the druid's Beastforms
- Shows portraits from your vault
- Lists all characters in the vault and exports and imports them as JSON

| Domain cards | Leveling up |
| --- | --- |
| <img src="docs/images/domain-cards.jpg" width="400" alt="Domain card section with two cards in the loadout and one in the vault"> | <img src="docs/images/level-up.jpg" width="400" alt="Level-up section with the list of advancements and the buttons to apply them"> |

<details>
<summary>More pictures: overview, equipment and companion</summary>

<img src="docs/images/overview.jpg" width="100%" alt="Overview of four characters with class, subclass, level and tier">

| Armor and weapons | Companion |
| --- | --- |
| <img src="docs/images/equipment.jpg" width="400" alt="Equipment section with chainmail, a shortbow and the calculated damage roll"> | <img src="docs/images/companion.jpg" width="400" alt="Companion sheet with values, Experiences and training options"> |

</details>

## Documentation

| | English | Deutsch |
| --- | --- | --- |
| Using the plugin: sheet, calculations, settings, your own data, format | [Manual](docs/manual.md) | [Handbuch](docs/handbuch.md) |
| Working on the plugin: building, tests, structure, data, releases | [Development](docs/development.md) | [Entwicklung](docs/entwicklung.md) |

The settings page of the plugin links to this repository, the German manual and the license.

## Status

The sheet covers levels 1 to 10. You roll at the table: the plugin shows the damage roll but does not roll dice itself. For
subclasses, only the foundation card is shown so far. The [manual](docs/manual.md#limits) lists what else is missing. Please report
problems as an [issue](../../issues).

## Credits

- [Daggerheart](https://www.daggerheart.com) is a roleplaying game by Darrington Press.
- [daggerheart-srd](https://github.com/seansbox/daggerheart-srd) by seansbox is the Markdown edition of the SRD behind the translation.
- [daggerheart-srd-ger](https://github.com/MorastBlitz/daggerheart-srd-ger) is the German translation the data comes from. It was
  made with AI tools and then edited and checked.

For game masters there is a sister project, [dolchherz.md](https://github.com/MorastBlitz/dolchherz.md), with adversaries and
environments.

## License and legal

**Code:** [MIT License](LICENSE), © 2026 MorastBlitz.

**Game content:** the MIT License does not cover the texts and values in `data/` and `src/data/bundled/`, which are also built into
`main.js` and visible in the screenshots. For them:

> This product includes materials from the Daggerheart System Reference Document 1.0, © Critical Role, LLC. under the terms of
> the Darrington Press Community Gaming (DPCGL) License. More information can be found at <https://www.daggerheart.com>.

The license text is at <https://darringtonpress.com/license/>. Darrington Press is the creator of the original material. It has been
modified: seansbox converted it to Markdown, and MorastBlitz translated it into German and turned it into data files.

Daggerheart™, Darrington Press™ and Critical Role™ are trademarks of their respective owners. They are used here only to describe
what the plugin is compatible with.
