// Pyre · Tide · Thorn — entry builder.
//
// Copies the static game and its screenshots into the output directory and
// writes dossier.json with the vendored make.fun library. The copy is sorted
// and the output subdirectories are rebuilt from scratch, so running this
// twice produces byte-identical results.
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const root = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function fail(message: string): never {
  throw new Error("pyre-tide-thorn build: " + message);
}

function listFiles(dir: string, prefix: string): string[] {
  const found: string[] = [];
  for (const entry of readdirSync(dir, { withFileTypes: true }).sort((a, b) =>
    a.name < b.name ? -1 : a.name > b.name ? 1 : 0)) {
    const rel = prefix ? prefix + "/" + entry.name : entry.name;
    if (entry.isDirectory()) found.push(...listFiles(join(dir, entry.name), rel));
    else if (entry.isFile()) found.push(rel);
    else fail("unsupported entry in source tree: " + rel);
  }
  return found;
}

// --- validate the sources before touching the output -----------------------
const gameDir = join(root, "game");
const shotsDir = join(root, "screenshots");
if (!existsSync(join(gameDir, "index.html"))) fail("game/index.html is missing");

const gameFiles = listFiles(gameDir, "");
const gameBytes = gameFiles.reduce((sum, f) => sum + statSync(join(gameDir, f)).size, 0);
if (gameFiles.length === 0) fail("game/ is empty");
if (gameBytes > CAPS.game_max_bytes) fail("game/ exceeds the byte cap");

const shotFiles = listFiles(shotsDir, "").filter((f) => /\.(jpe?g|png)$/i.test(f));
if (shotFiles.length < 3 || shotFiles.length > CAPS.screenshots.max) {
  fail("expected 3-4 screenshots, found " + shotFiles.length);
}
for (const shot of shotFiles) {
  const size = statSync(join(shotsDir, shot)).size;
  if (size > CAPS.screenshots.max_bytes) fail("screenshot over the byte cap: " + shot);
}

// --- rebuild the output deterministically -----------------------------------
mkdirSync(out, { recursive: true });
for (const name of ["game", "screenshots"]) {
  rmSync(join(out, name), { recursive: true, force: true });
}
cpSync(gameDir, join(out, "game"), { recursive: true });
cpSync(shotsDir, join(out, "screenshots"), { recursive: true });

const dossier = buildDossier(out, CAPS);
writeFileSync(join(out, "dossier.json"), dossier);

console.log(
  "Pyre · Tide · Thorn: copied " + gameFiles.length + " game file(s) (" + gameBytes +
  " bytes) and " + shotFiles.length + " screenshot(s); dossier.json is " +
  Buffer.byteLength(dossier as unknown as string) + " bytes -> " + out,
);
