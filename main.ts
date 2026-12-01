// The Useless Invention Pitch Tank — one-line pitch for the Solar Flashlight.
// The pitch sells a flashlight that only works in daylight: a named made-up
// object with an ordinary job it manages to do worse than nothing, delivered
// deadpan to a sharp-tongued investor.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Invest in the Solar Flashlight: it shines brightest at noon and switches itself off at dusk — the only torch that truly respects work-life balance.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// Local gate check, mirroring the sealed scorer: 1–200 chars, not whitespace only.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails gate: ${ENTRY.length} characters`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
