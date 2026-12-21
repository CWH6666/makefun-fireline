// FIRELINE — Wildfire Air Rescue
// Entrypoint for make.fun's "Make the best flight game" bounty.
// The playable game is the static site in game/index.html (no network,
// keyboard + mouse). This entrypoint verifies the deliverable and its
// screenshots are present and writes a short dossier to the output dir.
//
// Design notes (concept, spec, build and review directed with GPT/Codex
// help, final entrypoint written and revised by me):
// - Tanker 07, a yellow twin-prop amphibious water bomber, skims a
//   turquoise reservoir to fill 6,000 L, then pours it over two fire
//   fronts to save the lookout tower before the clock runs out.
// - One valley, one mission, four screenshot beats: scoop, climb,
//   drop, saved. HUD always shows airspeed, altitude, heading,
//   throttle, water, containment and a minimap; instruments are lit.
// Revision: after review, throttle moved from Shift/Ctrl to E/Q so
// Ctrl+W can never close the browser mid-descent; the entrypoint also
// asserts the screenshot files and HUD markers exist, so a broken
// build fails loudly instead of silently.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const gamePath = join(root, "game", "index.html");
if (!existsSync(gamePath)) {
  throw new Error("game/index.html is missing from the repository");
}
const html = readFileSync(gamePath, "utf8");
for (const marker of ["FIRELINE", "AIRSPEED", "ALTITUDE", "HEADING", "CONTAINMENT"]) {
  if (!html.includes(marker)) throw new Error(`game is missing screen marker: ${marker}`);
}
for (const shot of ["1-shot.jpg", "2-shot.jpg", "3-shot.jpg", "4-shot.jpg"]) {
  if (!existsSync(join(root, "screenshots", shot))) {
    throw new Error(`screenshots/${shot} is missing from the repository`);
  }
}

const dossier = [
  "FIRELINE — Wildfire Air Rescue",
  "Skim the reservoir, fill 6,000 litres, and pour them over the fire",
  "fronts at Cedar Ridge and the lookout tower before time runs out.",
  "HUD: airspeed, altitude, heading, throttle, water, containment, minimap.",
  "Play: open game/index.html. WASD/arrows or mouse fly, E/Q throttle,",
  "Space drops water, P pauses, M mutes, R restarts.",
  "Screenshots: screenshots/1-shot.jpg .. 4-shot.jpg (real renders).",
].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), dossier + "\n", "utf8");
writeFileSync(join(outDir, "dossier.txt"), dossier + "\n", "utf8");
console.log(dossier);
console.log("FIRELINE ready: Tanker 07, HUD markers and 4 screenshots verified.");
