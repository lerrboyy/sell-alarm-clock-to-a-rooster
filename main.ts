import { existsSync, mkdirSync, readdirSync, rmSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one sales line, sold dead straight — an alarm clock pitched to
// the rooster who has been doing the job for free since forever.
const LINE: string =
  "This alarm clock is $15, snooze included, and you've been waking the whole farm at dawn for free \u2014 time to let a machine do your job.";

const OUT_DIR: string = process.env.OUTPUT_DIR ?? "/output";
const OUT_FILE: string = join(OUT_DIR, "entry.txt");

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function checkLine(line: string): void {
  const chars: string[] = [...line];
  if (chars.length < 1 || chars.length > 199) {
    fail(`entry is ${chars.length} characters, must be 1 to 199`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    fail("entry must be a single line");
  }
  if (line.trim() !== line) {
    fail("entry must not start or end with whitespace");
  }
  for (const ch of chars) {
    const code: number = ch.codePointAt(0) as number;
    if (code < 0x20 || code === 0x7f) {
      fail("entry contains a control character");
    }
    // Invisible characters that would silently change the judged text.
    if (
      code === 0x00a0 || code === 0x200b || code === 0x200c || code === 0x200d ||
      code === 0x2060 || code === 0xfeff || (code >= 0x2000 && code <= 0x200a) ||
      code === 0x202f || code === 0x205f || code === 0x3000
    ) {
      fail("entry contains an invisible character");
    }
  }
}

function clearOutputDir(dir: string): void {
  mkdirSync(dir, { recursive: true });
  for (const name of readdirSync(dir)) {
    rmSync(join(dir, name), { recursive: true, force: true });
  }
}

function main(): void {
  checkLine(LINE);
  // Clear only the CONTENTS of the output dir; the dir itself is never removed.
  clearOutputDir(OUT_DIR);
  writeFileSync(OUT_FILE, LINE, "utf8");
  const back: string = readFileSync(OUT_FILE, "utf8");
  if (back !== LINE) {
    fail("read-back mismatch: entry.txt does not match the entry line");
  }
  if (back.endsWith("\n") || back.endsWith("\r")) {
    fail("entry.txt must not end with a newline");
  }
  if (!existsSync(OUT_DIR)) {
    fail("output directory vanished during the run");
  }
  const bytes: number = Buffer.byteLength(back, "utf8");
  console.log(`wrote ${OUT_FILE} (${[...LINE].length} characters, ${bytes} bytes, 1 line)`);
}

main();
