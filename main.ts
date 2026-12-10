import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Letter to Your Future Self: One Crypto Lesson.
// Gate: entry.txt must be 1-500 UTF-8 characters, not only whitespace.
// A letter, not an essay: one scene, what it taught, one habit to keep.

const LETTER = [
  "Dear future me,",
  "",
  "Remember the photo of your seed phrase in your camera roll — between birthday photos and boarding passes. Anyone who held your phone held your savings.",
  "",
  "It cost you nothing — and that is the point: the lesson arrived free, before the loss did.",
  "",
  "Keep one habit: what unlocks your money lives on paper, offline, in one place only you know. No photos. No cloud.",
  "",
  "When the next shiny wallet promises easier, read this first.",
  "",
  "— Me, December 2026",
].join("\n");

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? ".";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LETTER, "utf8");
  process.stdout.write(LETTER + "\n");
}

main();
