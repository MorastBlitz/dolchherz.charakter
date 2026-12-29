# Development

English · [Deutsch](entwicklung.md) · [Back to overview](../README.md)

## Building and testing

You need Node.js with npm.

```sh
git clone https://github.com/MorastBlitz/dolchherz.charakter && cd dolchherz.charakter
npm ci
npm test
npm run build
```

| Command | Effect |
| --- | --- |
| `npm run dev` | Rebuilds `main.js` on every change, without type checking |
| `npm run build` | Type check and finished `main.js` |
| `npm test` | Unit tests of the rule calculations with Vitest |
| `npm run deploy` | Copies the plugin into the vault, see below |
| `npm run sync-data` | Imports game data, see [Data](#data) |

The tests cover `src/logic/`. They do not check how the sheet looks in Obsidian.

**`npm run deploy`** copies `main.js`, `manifest.json` and `styles.css` into your vault. Run `npm run build` first. The script looks for
the vault in this order:

1. Path as an argument: `npm run deploy -- "/path/to/vault"`
2. The file `.vaultpfad` in the project folder, one path per line. The first existing vault is used. Git ignores the file.
3. The folder that contains the project

If the plugin is already installed there, the script updates its folder, even if it has a different name. Otherwise it creates
`.obsidian/plugins/dolchherz.charakter`. It deletes nothing, and your settings in `data.json` are kept.

## Structure

Code comments and identifiers are in German.

| Path | Contents |
| --- | --- |
| `src/main.ts` | Entry point: code blocks, commands, ribbon |
| `src/model/` | Types for characters and game data, default values |
| `src/logic/` | Rule calculations that do not depend on Obsidian, with tests |
| `src/data/` | Loading the game data, and the built-in data |
| `src/frontmatter/` | Reading and writing the character data in the note |
| `src/render/` | Display; one file per section of the sheet in `sections/` |
| `src/character/` | Creating, exporting and importing |
| `src/view/`, `src/ui/`, `src/settings/` | Overview, dialogs, settings |
| `data/` | Data from the German SRD translation |
| `tests/` | Unit tests |
| `scripts/` | `deploy` and `sync-data` |

The sheet only writes to the frontmatter when something has really changed. Otherwise every write would trigger a redraw and vice versa.

## Data

| File | Entries | In the plugin |
| --- | --- | --- |
| `klassen.json` (classes) | 9 | yes |
| `subklassen.json` (subclasses) | 54 (18 subclasses with 3 cards each) | yes, so far only the foundation cards |
| `abstammungen.json` (ancestries) | 18 | yes |
| `gemeinschaften.json` (communities) | 9 | yes |
| `domaenen.json` (domain cards) | 189 | yes |
| `waffen.json` (weapons) | 192 | yes |
| `ruestungen.json` (armor) | 34 | yes |
| `beute.json` (loot) | 60 | yes |
| `verbrauchsgueter.json` (consumables) | 60 | yes |
| `gegner.json` (adversaries), `schauplaetze.json` (environments), `regelwerk.md` (rules) | | no |

The files in `src/data/bundled/` are the ones built into the plugin. `npm run sync-data` fills this folder from `../data`, which is the
`data` folder in the vault next to the project, **not** `data/` in the repository.

All data is covered by the [license for the game content](../README.md#license-and-legal), not by the MIT License.

## Releases

1. Raise the version in `package.json`, `package-lock.json` and `manifest.json`, and add it to `versions.json` with the oldest supported
   Obsidian version.
2. Run `npm test` and `npm run build`, then commit and push.
3. Create a tag with exactly this version number and no leading `v`; this is what Obsidian expects.
4. Create a release for this tag and attach `main.js`, `manifest.json` and `styles.css`.
