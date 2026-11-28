// Arunika — Indonesia in Numbers: the entrypoint.
// Copies app/ and screenshots/ from this repository to the output
// directory and writes the dossier buildDossier computes from them.
// Node 22, standard library only, no network. Runs twice and writes
// the same bytes both times: every copy is a plain file copy in a
// fixed order, and the dossier is a pure function of the files.

import { buildDossier } from "./vendor/makefun-frontend.ts";
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readdirSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR || "/output");

function copyTree(srcDir: string, dstDir: string): void {
  mkdirSync(dstDir, { recursive: true });
  const names = readdirSync(srcDir).sort();
  for (const name of names) {
    const src = join(srcDir, name);
    const dst = join(dstDir, name);
    const st = statSync(src);
    if (st.isDirectory()) {
      copyTree(src, dst);
    } else if (st.isFile()) {
      mkdirSync(dirname(dst), { recursive: true });
      copyFileSync(src, dst);
    }
  }
}

function main(): void {
  const appSrc = join(repoRoot, "app");
  const shotsSrc = join(repoRoot, "screenshots");
  if (!existsSync(join(appSrc, "index.html"))) {
    throw new Error("app/index.html is missing from the repository");
  }
  if (!existsSync(shotsSrc)) {
    throw new Error("screenshots/ is missing from the repository");
  }
  const shots = readdirSync(shotsSrc)
    .filter((n) => /\.(png|jpe?g)$/i.test(n) && !n.startsWith("."))
    .sort();
  if (shots.length < 3 || shots.length > 4) {
    throw new Error(`screenshots/ must hold 3 or 4 images, found ${shots.length}`);
  }
  mkdirSync(outDir, { recursive: true });
  copyTree(appSrc, join(outDir, "app"));
  if (existsSync(shotsSrc)) copyTree(shotsSrc, join(outDir, "screenshots"));
  const dossier = buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  });
  writeFileSync(join(outDir, "dossier.json"), dossier);
  const appFiles = readdirSync(join(outDir, "app")).sort();
  console.log(`app/: ${appFiles.join(", ")}`);
  console.log(`screenshots/: ${shots.join(", ")}`);
  console.log(`wrote ${join(outDir, "dossier.json")} (${dossier.length} bytes)`);
}

main();
