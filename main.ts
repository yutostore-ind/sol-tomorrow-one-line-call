// SOL Tomorrow: The Sharpest One-Line Call — Make.fun bounty entry.
// A program that writes exactly one line to /output/entry.txt:
// the sharpest one-line call on Solana's price tomorrow — SOL spikes to
// $65.20 as the break above $63 liquidates the leveraged short cluster
// stacked at $63–$65, forcing shorts to buy back.
// Chosen by pairwise duel from 8 candidates against the judge brief:
// the sharpest one-line price call, specific number, mechanism, one breath.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "SOL spikes to $65.20 tomorrow as the break above $63 liquidates the leveraged short cluster stacked at $63–$65, forcing shorts to buy back.";

// The gate requires 1–160 characters of UTF-8 text, not only whitespace,
// and the judge requires the line to stay one line.
const MAX_ENTRY_CHARS = 160;
if (line.length < 1 || line.length > MAX_ENTRY_CHARS || !line.trim()) {
  throw new Error(
    `entry line must be 1-${MAX_ENTRY_CHARS} characters, got ${line.length}`,
  );
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry line must stay one line");
}

// The line must not carry leading/trailing whitespace or double spaces:
// a clean one-line call reads as a single breath, with no padding.
if (line !== line.trim() || line.includes("  ")) {
  throw new Error(
    "entry line must not have leading/trailing whitespace or double spaces",
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
