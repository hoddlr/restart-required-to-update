import { mkdirSync, writeFileSync } from "node:fs";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(
  `${outDir}/entry.txt`,
  "Restart in 60 seconds. Your unsaved 3-hour edit, an 11:58 PM deadline, and your finger already on Send — the invoice dies mid-click.",
);
