// DealScope entrypoint (Node 22, standard library only): hands the site in
// by copying app/ and screenshots/ from beside this file to the output
// directory and writing dossier.json, the summary the judge reads, with the
// vendored make.fun library. The output directory is /output in the grader,
// or $MAKEFUN_OUTPUT_DIR outside it. Runs twice with the same result: the
// copy is a plain file copy and the dossier is built from the same files.

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(out, { recursive: true });
cpSync(join(here, "app"), join(out, "app"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}

writeFileSync(
  join(out, "dossier.json"),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);

// One line of proof the run did its work, written to stdout only: the
// output directory and the files handed in. The run's result does not
// depend on this line, so both runs stay byte-identical.
console.log(`DealScope handed in to ${out}: app/ + screenshots/ + dossier.json`);
