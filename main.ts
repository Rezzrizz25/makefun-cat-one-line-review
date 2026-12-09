// make.fun entry — "Your Cat's One-Line Review of Your Life Choices"
// Harness: program/v1 (node22). Writes one line to /output/entry.txt.
// Gate: UTF-8 text of 1–199 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  'Annual review: feeds me "when he remembers" (never on time), calls the 2am laptop glow "work", and still acts shocked when I sit on the keyboard. One star. I stay for the warm laundry.';

const MAX_CHARS = 199;

function main(): void {
  const line = LINE.trim();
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
  const outPath = "/output/entry.txt";
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, line + "\n", "utf8");
  console.log(`Wrote ${charCount} characters to ${outPath}`);
}

main();
