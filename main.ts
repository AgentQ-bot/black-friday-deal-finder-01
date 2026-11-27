// DealScope hand-in program (Node 22, standard library only).
// Prices in app/deals.js were checked on 2026-11-27; see each deal's source.
// Copies the static site in app/ and its screenshots/ into the output
// directory and writes dossier.json with the vendored buildDossier
// library. MAKEFUN_OUTPUT_DIR stands in for /output outside the grader.

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const rootDir = fileURLToPath(new URL(".", import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

if (!existsSync(join(rootDir, "app", "index.html"))) {
  throw new Error("app/index.html is missing beside main.ts");
}

mkdirSync(outputDir, { recursive: true });
cpSync(join(rootDir, "app"), join(outputDir, "app"), { recursive: true });
mkdirSync(join(outputDir, "screenshots"), { recursive: true });
if (existsSync(join(rootDir, "screenshots"))) {
  cpSync(join(rootDir, "screenshots"), join(outputDir, "screenshots"), { recursive: true });
}

writeFileSync(
  join(outputDir, "dossier.json"),
  buildDossier(outputDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216
  })
);
