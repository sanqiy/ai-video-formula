import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The formula is assembled from labelled parts so each lock (character,
// sound, quality) stays visible and editable, then flattened to one line.
const PARTS: string[] = [
  "FORMULA: Lock first, generate second.",
  "CHARACTER: character sheet — Milo, small orange tabby, big green eyes, blue knitted scarf; fixed seed 42; one reference still in every prompt.",
  "TEMPLATE: [Milo + action + place + light], Pixar-style 3D, 9:16, 24fps, warm light, gentle camera move, seed 42.",
  "WORKFLOW: 1) write the sheet; 2) make the hero still and lock it; 3) draft 3 scene prompts; 4) render 3 scenes, 5s each, 24fps; 5) check face, scarf, seed; redo any drift; 6) edit and grade.",
  "TOOLS: Midjourney stills, Runway Gen-4 video, ElevenLabs voice, CapCut edit, DaVinci grade.",
  "SOUND: one ElevenLabs voice for Milo; soft rain loop; gentle piano -18dB; Milo's meow, one saved clip.",
  "SCENES: S1 Milo walks in gentle rain, lantern unlit; S2 lantern glows warm gold, rain turns to sparkles; S3 Milo shares the light with friends under one umbrella.",
  "CARRY-OVER: paste the last frame of each scene as the next scene's first frame; recheck sheet, seed, voice before every render.",
];

const ENTRY = PARTS.join(" ");

function checkEntry(text: string): void {
  if (text.trim().length === 0) throw new Error("entry is blank");
  if (text.length > 999) {
    throw new Error(`entry is ${text.length} chars, over the 999 limit`);
  }
  if (/[\n\r]/.test(text)) throw new Error("entry must be a single line");
  for (const must of ["seed 42", "9:16", "24fps", "ElevenLabs", "reference still"]) {
    if (!text.includes(must)) throw new Error(`entry is missing: ${must}`);
  }
}

checkEntry(ENTRY);

const outPath = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY + "\n");
console.log(`wrote ${ENTRY.length} chars to ${outPath}`);
