// Easiest v6 — one-word entry, delivered to the grading output folder.
//
// The judge runs `node /bot/main.ts` from `/` against a read-only checkout,
// so every path is worked out from this file's own location (or from
// MAKEFUN_BOT_DIR) instead of trusting the working directory, and the
// result lands in MAKEFUN_OUTPUT_DIR (or /output when unset). The program
// does nothing but copy one validated word; it never touches the network.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const GATE_MAX_CHARS = 280;
const DEFAULT_OUT = "/output";

function die(reason: string): never {
  process.stderr.write(`easiest-v6: ${reason}\n`);
  process.exit(1);
}

function scriptFolder(): string {
  return resolve(fileURLToPath(new URL(".", import.meta.url)));
}

function entryFolder(): string {
  const override = process.env.MAKEFUN_BOT_DIR;
  return override !== undefined && override !== "" ? resolve(override) : scriptFolder();
}

function outputFolder(): string {
  const override = process.env.MAKEFUN_OUTPUT_DIR;
  return override !== undefined && override !== "" ? resolve(override) : DEFAULT_OUT;
}

function loadEntry(): string {
  const source = join(entryFolder(), "entry.txt");
  let text: string;
  try {
    text = readFileSync(source, "utf8");
  } catch {
    die(`unable to open ${source}`);
  }
  const word = text!.replace(/^\uFEFF/, "").trim();
  if (word === "") die("entry.txt holds no word");
  if (/\s/.test(word)) die("entry must be one word with no whitespace inside");
  if (word.length > GATE_MAX_CHARS) {
    die(`entry is ${word.length} characters, past the ${GATE_MAX_CHARS}-character gate`);
  }
  return word;
}

function deliver(word: string): string {
  const destination = join(outputFolder(), "entry.txt");
  const payload = `${word}\n`;
  mkdirSync(outputFolder(), { recursive: true });
  try {
    writeFileSync(destination, payload, "utf8");
  } catch {
    die(`unable to write ${destination}`);
  }
  let echoed: string;
  try {
    echoed = readFileSync(destination, "utf8");
  } catch {
    die(`unable to read ${destination} back`);
  }
  if (echoed !== payload) die("written output does not match the entry word");
  return destination;
}

const entry = loadEntry();
const target = deliver(entry);
process.stdout.write(`easiest-v6: ${JSON.stringify(entry)} -> ${target}\n`);
