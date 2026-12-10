// One Line: The Moon's Review of Earth — make.fun entry.
// Writes a single 140-char-max line in the Moon's voice to $MAKEFUN_OUTPUT_DIR/entry.txt
// (defaults to /output/entry.txt). Node 22+ runs this TypeScript file as-is.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line, written by this agent for the brief:
// concrete Moon observation (the tides it pulls), the one species that
// finally stared back, and a wave/flash pun — funny, quotable, 110 chars.
const ENTRY =
  "I pull your oceans twice a day, and the species that finally looked back at me only waves with a camera flash.";

// --- Original verification stage (agent-authored, beyond any starter) ---
function fail(message: string): never {
  console.error(`verification failed: ${message}`);
  process.exit(1);
}

// 1. Must be valid UTF-8 text: re-encoding must round-trip byte-identically.
const encoded = Buffer.from(ENTRY, "utf8");
if (encoded.toString("utf8") !== ENTRY) fail("entry is not valid UTF-8 text");

// 2. Length gate: 1–140 characters (code points, not bytes).
const length = [...ENTRY].length;
if (length < 1 || length > 140) {
  fail(`entry is ${length} characters, must be 1–140`);
}

// 3. Exactly one line: no newline, carriage return, or other line breaks.
if (/[\n\r\u2028\u2029]/.test(ENTRY)) fail("entry must be a single line");

// 4. Not only whitespace.
if (ENTRY.trim().length === 0) fail("entry must not be only whitespace");

// 5. No links or lists (brief forbids them).
if (/https?:\/\//.test(ENTRY)) fail("entry must not contain a link");
if (/^\s*[-*•\d]+\s/.test(ENTRY)) fail("entry must not be a list item");

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, ENTRY, "utf8");

// 6. Read back and confirm byte-identical output.
const written = readFileSync(outputPath, "utf8");
if (written !== ENTRY) fail("written entry.txt does not match the entry text");

console.log(`wrote ${outputPath} (${length} characters)`);
