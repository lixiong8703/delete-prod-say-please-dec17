// Delete Prod, Say Please — make.fun entry.
// Zero dependencies, no network. Writes the one-line apology to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt),
// UTF-8 with no trailing newline. The line and its self-check live
// in entry.ts; this file only validates and writes.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { ENTRY, validate } from "./entry.ts";

// Optional argv[2] overrides the candidate text, for negative
// self-checks only; the harness runs with no arguments and always
// gets ENTRY.
const candidate: string = process.argv[2] ?? ENTRY;
const problems: string[] = validate(candidate);
if (problems.length > 0) {
  console.error(`gate self-check failed: ${problems.join("; ")}`);
  process.exit(1);
}

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), candidate, "utf8");

// Read-back self-check (R3 review, S1): a truncated or newline-appended
// file must fail loudly here instead of silently reaching the gate.
// This changes no output bytes; it only hardens the writer.
const written: string = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== candidate || written.endsWith("\n")) {
  console.error("gate self-check failed: written file does not match candidate");
  process.exit(1);
}

console.log(
  `wrote ${[...candidate].length} chars to ${join(outDir, "entry.txt")}`,
);
