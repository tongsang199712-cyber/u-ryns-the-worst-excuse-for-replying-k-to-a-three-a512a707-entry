// Writes one worst-excuse-for-k line to /output/entry.txt.
import * as fs from "node:fs";
import * as path from "node:path";

// The Worst Excuse for Replying k to a Three-Paragraph Message
// (u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707).
// The excuse: the message was read twice and felt deeply, but the feelings
// were still buffering when the thumb typed k. One line, 118 characters,
// within the 280-character gate.
const LINE = "I read all three paragraphs twice, felt every word, and then my thumb typed k because my feelings are still buffering.";

const MAX_LEN = 280;

const OUT_DIR = "/output";
const OUT_FILE = path.join(OUT_DIR, "entry.txt");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.writeFileSync(OUT_FILE, LINE, { encoding: "utf8" });

if (LINE.length < 1 || LINE.length > MAX_LEN) {
  throw new Error(`LINE must be 1-${MAX_LEN} characters, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("LINE must be a single line");
}
if (LINE.trim().length === 0) {
  throw new Error("LINE must not be only whitespace");
}

const back = fs.readFileSync(OUT_FILE, "utf8");
if (back !== LINE) {
  throw new Error("Read-back mismatch: entry.txt does not equal LINE");
}

console.log(`Characters: ${LINE.length}`);
console.log(`Line: ${LINE}`);
