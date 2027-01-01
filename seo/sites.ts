// Finds a website checkout next to designs/, or grouped inside Web-Compro-Project/.
// SITES_DIR overrides both, for a dry run against a copy.

import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const GITHUB_DIR = join(dirname(fileURLToPath(import.meta.url)), "..", "..");

export function siteDir(name: string): string {
  const bases = process.env.SITES_DIR
    ? [process.env.SITES_DIR]
    : [GITHUB_DIR, join(GITHUB_DIR, "Web-Compro-Project")];
  const found = bases.map((base) => join(base, name)).find((dir) => existsSync(dir));
  if (!found) throw new Error(`Repo ${name} not found in: ${bases.join(", ")}`);
  return found;
}
