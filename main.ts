import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { isAbsolute, join, resolve } from "node:path";

// One sentence: the funniest excuse for walking into a meeting late.
const ENTRY =
  "Sorry I'm late \u2014 the elevator held its own meeting and voted to stop at every floor except mine.";

const env = process.env.MAKEFUN_OUTPUT_DIR;
const out = env ? (isAbsolute(env) ? env : resolve(env)) : join(process.cwd(), "out");

// Never remove the output directory itself: the grader may mount it as a
// volume. Only clear the files inside it, one by one.
mkdirSync(out, { recursive: true });
for (const name of readdirSync(out)) {
  rmSync(join(out, name), { recursive: true, force: true });
}

// Gate self-check: /output/entry.txt must be UTF-8 text of 1-199 chars,
// not only white space, a single sentence.
const text = ENTRY.trim();
if (text.length < 1 || text.length > 199) {
  throw new Error(`entry is ${text.length} chars, gate requires 1-199`);
}
if (text.includes("\n")) {
  throw new Error("entry must be a single line");
}

writeFileSync(join(out, "entry.txt"), text, "utf8");
console.log(`wrote entry.txt (${text.length} chars): ${text}`);
