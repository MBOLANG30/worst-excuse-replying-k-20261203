import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The Worst Excuse for Replying k to a Three-Paragraph Message.
// Winner of the in-session candidate judging (Groq gpt-oss-120b, 8 candidates):
// the goldfish review — absurd, specific, vivid, lands like a punchline.
const LINE =
  "I read your whole message to my goldfish for a second opinion. He blinked once. 'k' is his entire review.";

// Gate: one line only, 1-280 characters, no carriage return, no trailing newline.
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`entry must be 1-280 characters, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Read-back verification: the file must hold exactly this line, byte for byte.
// Check the raw byte length first, then the bytes themselves, and reject any
// carriage return (0x0d) in the file even if the string check above passed.
const raw = readFileSync("/output/entry.txt");
if (raw.length !== Buffer.byteLength(LINE, "utf8")) {
  throw new Error(
    `read-back mismatch: /output/entry.txt is ${raw.length} bytes, expected ${Buffer.byteLength(LINE, "utf8")}`,
  );
}
if (raw.includes(0x0d)) {
  throw new Error("read-back mismatch: /output/entry.txt contains a carriage return");
}
if (!raw.equals(Buffer.from(LINE, "utf8"))) {
  throw new Error("read-back mismatch: /output/entry.txt does not match the entry line");
}
