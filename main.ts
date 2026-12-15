// The Fridge Texts at 3AM — one dry, slightly needy text from the fridge.
// The joke leans on the universal mystery Tupperware shoved to the
// back of the shelf: everyone knows, nobody opens it. Lowercase
// texting style sells the 3am hour without a timestamp prefix. Guard: one line only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "that tupperware at the back? i know what's in it. so do you. that's why neither of us opens it.";

function validate(line: string): void {
  // Gate: UTF-8 text of 1 to 160 characters, not only whitespace.
  if (line.trim().length === 0) {
    throw new Error("entry must not be blank");
  }
  if (line.length > 160) {
    throw new Error(`entry is ${line.length} chars, gate allows 160`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // It has to read as a text from the fridge, not a caption about one,
  // so keep it first-person and keep the object of dread named.
  if (!line.includes("tupperware")) {
    throw new Error("entry lost its tupperware");
  }
  if (!line.includes("neither of us")) {
    throw new Error("entry lost the shared-avoidance punchline");
  }
}

function main(): void {
  validate(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  // Exactly one line, no trailing newline games: the file is the text.
  writeFileSync(outPath, ENTRY, "utf8");
  console.log(`wrote ${ENTRY.length} chars to ${outPath}`);
}

main();
