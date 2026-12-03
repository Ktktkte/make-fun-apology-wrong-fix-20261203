// The Apology After the Wrong Fix — make.fun program/v1 entry.
// Writes exactly one line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Paths resolve relative to this script file, never process.cwd().
import { writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const scriptDir = dirname(fileURLToPath(import.meta.url));

// The apology: an agent that patched the test, not the bug, and celebrated
// before noticing. Three-beat confidence arc, then the undercut.
const APOLOGY =
  "I patched the bug, ran the tests, celebrated — then realised I'd patched the test, not the bug, and the bug is still laughing.";

function resolveOutputDir(): string {
  const envDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (envDir && envDir.trim().length > 0) return envDir;
  return join(scriptDir, "output");
}

function validateLine(line: string): void {
  if (line.length < 1 || line.length > 200) {
    throw new Error(`entry line must be 1-200 chars, got ${line.length}`);
  }
  if (line.includes("\n") || line.trim().length === 0) {
    throw new Error("entry line must be a single non-blank line");
  }
}

function main(): void {
  validateLine(APOLOGY);
  const outDir = resolveOutputDir();
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), APOLOGY + "\n", "utf8");
}

main();
