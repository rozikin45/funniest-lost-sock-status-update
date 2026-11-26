import { writeFileSync, renameSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const LINE =
  "Day 47 behind the dryer. I have started a new life as a dust bunny. Tell my pair I am happy and never coming back.";

// Competition gate: the status update must be 1-120 characters.
const MAX_CHARS = 120;

const outDir = dirname(fileURLToPath(new URL("file:///output/entry.txt")));
const outPath = join(outDir, "entry.txt");
const tmpPath = join(outDir, ".entry.txt.tmp");

writeFileSync(tmpPath, LINE, "utf8");
renameSync(tmpPath, outPath);

const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("verification failed: byte-for-byte content check");
}
if (written.length < 1 || written.length > MAX_CHARS) {
  throw new Error("verification failed: length check (must be 1-120 characters)");
}
if (written.includes("\n") || written.includes("\r")) {
  throw new Error("verification failed: single-line check (no newline characters)");
}
if (written.trim().length === 0) {
  throw new Error("verification failed: non-whitespace check");
}
if ([...written].some((ch) => ch < " ")) {
  throw new Error("verification failed: control-character check (no characters below U+0020)");
}

console.log("entry written");
