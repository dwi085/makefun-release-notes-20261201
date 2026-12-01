// Release Notes From Real Life — make.fun entry (program/v1).
// Writes a single changelog line about an everyday habit to
// /output/entry.txt. The line is fixed text, written by this
// program itself; no input is read, no network is used.

import { mkdirSync, writeFileSync } from "node:fs";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

// One brutally honest changelog line for doorway amnesia: walking
// into a room and forgetting why. Version number, a concrete
// percentage, and the funniest phrase kept for the end.
const ENTRY = "v1.3.0: Fixed doorway amnesia; user now remembers why they entered the room 40% of the time. The other 60% is closed as won't-fix.";

// Gate self-check, from RULES.txt: the file must hold UTF-8 text of
// 1 to 160 characters, and not only whitespace.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 160 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${chars} characters, outside the 1-160 gate`);
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, ENTRY, "utf8");
