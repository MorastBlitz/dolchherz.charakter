import esbuild from "esbuild";
import process from "process";
import { builtinModules } from "module";

const banner = `/*
dolchherz.charakter – https://github.com/MorastBlitz/dolchherz.charakter
Dies ist eine gebuendelte Datei, erzeugt von esbuild. Der Quellcode liegt im Repository unter src/.

Code: MIT License, Copyright (c) 2026 MorastBlitz
https://github.com/MorastBlitz/dolchherz.charakter/blob/main/LICENSE

Spielinhalte / game content (not covered by the MIT License):
This product includes materials from the Daggerheart System Reference Document 1.0, © Critical Role, LLC.
under the terms of the Darrington Press Community Gaming (DPCGL) License. More information can be found at
https://www.daggerheart.com. License: https://darringtonpress.com/license/
Modified: converted to Markdown by seansbox, translated into German and converted to data files by MorastBlitz.
*/
`;

const external = [
  "obsidian",
  "electron",
  "@codemirror/autocomplete",
  "@codemirror/collab",
  "@codemirror/commands",
  "@codemirror/language",
  "@codemirror/lint",
  "@codemirror/search",
  "@codemirror/state",
  "@codemirror/view",
  "@lezer/common",
  "@lezer/highlight",
  "@lezer/lr",
  ...builtinModules,
  ...builtinModules.map((m) => `node:${m}`),
];

const prod = process.argv[2] === "production";

const context = await esbuild.context({
  banner: { js: banner },
  entryPoints: ["src/main.ts"],
  bundle: true,
  external,
  format: "cjs",
  target: "es2018",
  logLevel: "info",
  sourcemap: prod ? false : "inline",
  treeShaking: true,
  outfile: "main.js",
  loader: { ".json": "json" },
});

if (prod) {
  await context.rebuild();
  process.exit(0);
} else {
  await context.watch();
}
