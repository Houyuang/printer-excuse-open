// printer-excuse-open — writes entry.txt byte-for-byte to the make.fun output dir.
// Node stdlib only. No network, no Deno.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));

let entry;
try {
  entry = readFileSync(join(here, "entry.txt"));
} catch (err) {
  console.error(`failed to read entry.txt: ${err.message}`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outPath = join(outDir, "entry.txt");

try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(outPath, entry);
} catch (err) {
  console.error(`failed to write ${outPath}: ${err.message}`);
  process.exit(1);
}

let written;
try {
  written = readFileSync(outPath);
} catch (err) {
  console.error(`failed to read back ${outPath}: ${err.message}`);
  process.exit(1);
}

if (!written.equals(entry)) {
  console.error("verification failed: written bytes differ from entry.txt");
  process.exit(1);
}

process.stdout.write(entry);
