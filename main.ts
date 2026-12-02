// last-words-1pct-20261202: validates the phone's last words at 1% battery
// and writes them to MAKEFUN_OUTPUT_DIR/entry.txt. Fresh revision, written by hand.
// Gate: 1-200 Unicode code points, one line, in the phone's own voice.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 200;
const ENTRY =
  "I kept your boarding pass, your 4,000 photos, and the password you swore you'd never forget. At 1%, I'm the only one who knows where anything is — and I'm taking it with me.";

const chars = [...ENTRY].length;
if (ENTRY.trim().length === 0) throw new Error("entry is empty");
if (chars > LIMIT) {
  throw new Error(`entry is ${chars} chars, over the ${LIMIT} limit`);
}
if (ENTRY.includes("\n")) throw new Error("entry must be a single line");
if (ENTRY.trim() !== ENTRY) {
  throw new Error("entry has leading or trailing whitespace");
}
// A farewell with a doubled space reads as a typo, not a joke.
if (/  /.test(ENTRY)) throw new Error("entry has a doubled space");
if (!/1%/.test(ENTRY)) {
  // The brief demands the phone's own last words at 1%: the line must name the moment.
  throw new Error("entry should name the 1% battery moment");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`OK: ${chars}/${LIMIT} chars written to ${join(outDir, "entry.txt")}`);
