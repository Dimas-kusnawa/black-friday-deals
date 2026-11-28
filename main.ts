// DealHunt entry for black-friday-deal-finder-01 (Node 22, stdlib only).
//
// The site lives in app/ beside this file: plain static files (index.html,
// style.css, app.js, filters.js, deals.js), no build step, nothing loaded
// over the network. This program hands it in: it copies app/ and
// screenshots/ into the output directory and writes dossier.json with
// buildDossier from the vendored make.fun library, which must stay
// unchanged (vendor/makefun-frontend.ts is the kit's copy, byte for byte).
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Copy the site and its screenshots. cpSync is deterministic: same input
// files, same output bytes, so the two grader runs agree.
mkdirSync(out, { recursive: true });
cpSync(join(here, "app"), join(out, "app"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}

// Write the dossier the judge reads: screenshots, first-load bytes and the
// site's source, as the vendored library computes them. The caps below are
// the scorer's own (at most 4 screenshots of 256 KiB, app/ under 993 files
// and 16 MiB); an entry past them is refused here with the library's words
// instead of silently passing a bad dossier.
writeFileSync(
  join(out, "dossier.json"),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
