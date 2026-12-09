// make.fun entry — "Your Cat's One-Line Review of Your Life Choices"
// Harness: program/v1 (node22). Writes one line to /output/entry.txt.
// Gate: UTF-8 text of 1–199 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Entry line (184 chars): the cat's annual review — fed "when he remembers",
// the 2am laptop glow called "work", and the keyboard sit treated as a shock.
// One star, and the cat stays for the warm laundry, not the human.
const LINE =
  'Annual review: feeds me "when he remembers" (never on time), calls the 2am laptop glow "work", and still acts shocked when I sit on the keyboard. One star. I stay for the warm laundry.';

const MAX_CHARS = 199;

// The gate, in one place: the scorer counts Unicode code points, so the
// entry must be 1–199 characters of non-whitespace text on a single line.
// Returns the code-point count so main() can report it.
function validateLine(line: string): number {
  // Count code points, not UTF-16 units: the scorer counts characters, so
  // an astral-plane character (e.g. an emoji) is one character, not two.
  // [...line] iterates code points; .length would over-count and could
  // reject a line the scorer accepts.
  const charCount = [...line].length;
  if (charCount < 1) {
    throw new Error("entry line is empty");
  }
  if (charCount > MAX_CHARS) {
    throw new Error(
      `entry line is ${charCount} characters, over the ${MAX_CHARS} limit`,
    );
  }
  if (!/\S/.test(line)) {
    throw new Error("entry line is only whitespace");
  }
  // One line, no control characters: an embedded newline or control char
  // would pass the length checks above yet break the one-line contract
  // (the file would hold more than one line, or non-printing bytes).
  if (/[\u0000-\u001f\u007f]/.test(line)) {
    throw new Error(
      "entry line contains a control character or embedded newline",
    );
  }
  return charCount;
}

function main(): void {
  const line = LINE.trim();
  const charCount = validateLine(line);
  const outPath = "/output/entry.txt";
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, line + "\n", "utf8");
  console.log(`Wrote ${charCount} characters to ${outPath}`);
}

main();
