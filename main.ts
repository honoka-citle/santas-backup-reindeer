import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The eight named reindeer are all weather and mythology; a backup
// is the opposite job. "Kevin" wins by anti-glamour: no song, no
// glowing nose, just the reindeer who arrives early with jumper
// cables and already knows the route.
const text =
  "Call him Kevin. No song, no glowing nose, no drama — just a backup reindeer who shows up early with jumper cables, a thermos, and the route memorized.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
