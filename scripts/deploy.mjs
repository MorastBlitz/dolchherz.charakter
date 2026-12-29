/**
 * Kopiert die Build-Artefakte in den Plugin-Ordner eines Vaults.
 *
 * Der Vault wird in dieser Reihenfolge gesucht:
 * 1. Argument: npm run deploy -- "/Pfad/zum/Vault"
 * 2. Datei `.vaultpfad` im Projektordner (nicht in Git). Ein Pfad pro Zeile,
 *    der erste auf diesem Rechner vorhandene Vault gilt.
 * 3. Der Ordner, in dem das Projekt liegt.
 *
 * Ist das Plugin dort schon installiert, wird dessen Ordner verwendet, auch
 * wenn er anders heißt als die Plugin-ID. `data.json` bleibt unberührt, und es
 * wird nichts gelöscht.
 */
import { existsSync } from "node:fs";
import { copyFile, mkdir, readFile, readdir } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const pathFile = join(projectRoot, ".vaultpfad");

const FILES = ["main.js", "manifest.json", "styles.css"];

const isVault = (path) => existsSync(join(path, ".obsidian"));

async function readId(manifestPath) {
  return JSON.parse(await readFile(manifestPath, "utf8")).id;
}

async function findVault() {
  const argument = process.argv[2];
  if (argument) {
    const path = resolve(argument);
    if (!isVault(path)) throw new Error(`Kein Obsidian-Vault: ${path}`);
    return path;
  }

  if (existsSync(pathFile)) {
    const paths = (await readFile(pathFile, "utf8"))
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean);
    const vault = paths.find(isVault);
    if (!vault) {
      throw new Error("Keiner der Pfade in .vaultpfad ist ein Obsidian-Vault.");
    }
    return vault;
  }

  const parent = resolve(projectRoot, "..");
  if (isVault(parent)) return parent;

  throw new Error(
    "Kein Vault gefunden. Pfad angeben mit\n" +
      '  npm run deploy -- "/Pfad/zum/Vault"\n' +
      "oder in die Datei .vaultpfad im Projektordner schreiben.",
  );
}

/** Findet den Ordner, in dem das Plugin installiert ist, sonst `<ID>`. */
async function findTarget(pluginsDir, pluginId) {
  const matches = [];
  const entries = existsSync(pluginsDir) ? await readdir(pluginsDir) : [];
  for (const entry of entries) {
    const id = await readId(join(pluginsDir, entry, "manifest.json")).catch(
      () => undefined,
    );
    if (id === pluginId) matches.push(entry);
  }

  if (matches.length > 1) {
    throw new Error(
      `${pluginId} ist mehrfach installiert: ${matches.join(", ")}. ` +
        "Bitte nur einen Ordner behalten.",
    );
  }
  return join(pluginsDir, matches[0] ?? pluginId);
}

async function main() {
  const missing = FILES.filter((file) => !existsSync(join(projectRoot, file)));
  if (missing.length > 0) {
    throw new Error(
      `Es fehlt: ${missing.join(", ")}. Bitte zuerst \`npm run build\` ausführen.`,
    );
  }

  const pluginId = await readId(join(projectRoot, "manifest.json"));
  const vault = await findVault();
  const target = await findTarget(
    join(vault, ".obsidian", "plugins"),
    pluginId,
  );

  await mkdir(target, { recursive: true });
  for (const file of FILES) {
    await copyFile(join(projectRoot, file), join(target, file));
    console.log(`Kopiert: ${file}`);
  }

  console.log(`\nPlugin installiert unter: ${target}`);
  console.log(
    `Obsidian neu starten und ${pluginId} bei Bedarf unter ` +
      "Einstellungen > Community-Plugins aktivieren.",
  );
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
