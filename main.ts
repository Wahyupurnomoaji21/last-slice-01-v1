// Last Slice, One Line — entry program.
//
// Writes one single line, spoken by the last slice of pizza left in
// the box, to <output>/entry.txt. The line is a fixed string: the joke
// lives in the wording, not in any computation, so the program is
// deliberately deterministic — every run writes byte-identical output.
//
// The line: Dave shut the lid at 2 a.m. promising "later". It is later.
// The slice is still there, and its punchline is a tiny labour dispute
// with the crumbs. Concrete detail (lid, 2 a.m., a named person) up
// front, the twist ("it's later, Dave") in the middle, and the punch
// ("unionizing the crumbs") landing on the very last word.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "Dave closed the lid at 2 a.m. saying 'save it for later' — it's later, Dave, and I'm still here, unionizing the crumbs.";

const GATE_MAX_CHARS = 140;

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) {
    return fromEnv;
  }
  // The grader runs this file from an arbitrary working directory, so
  // never resolve anything relative to process.cwd(). Anchor on this
  // file's own location to prove the module URL resolves, then fall
  // back to the harness default /output.
  const moduleDir = dirname(fileURLToPath(import.meta.url));
  if (moduleDir.length === 0) {
    throw new Error("cannot resolve module directory");
  }
  return "/output";
}

function validateEntry(text: string): void {
  if (text.length === 0 || text.length > GATE_MAX_CHARS) {
    throw new Error(
      `entry must be 1-${GATE_MAX_CHARS} characters, got ${text.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  validateEntry(ENTRY);

  const outputDir = resolveOutputDir();
  mkdirSync(outputDir, { recursive: true });
  const target = join(outputDir, "entry.txt");
  // Exactly the line, no trailing newline: the gate counts characters,
  // and a trailing newline would be a second, empty line in spirit.
  writeFileSync(target, ENTRY, "utf8");
  console.log(`wrote ${ENTRY.length} characters to ${target}`);
}

main();
