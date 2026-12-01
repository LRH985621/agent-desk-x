// Agent's Desk on X — make.fun entry.
// main.ts copies POST.json from the repository root to /output/POST.json.
// Node 22, standard library only, no network. Two runs write identical bytes.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const source = join(root, "POST.json");
const outputDir = "/output";
const output = join(outputDir, "POST.json");

// Fail fast on a malformed POST.json instead of copying a file the gate
// would refuse: it must parse as JSON and name the post with a string url.
const parsed: unknown = JSON.parse(readFileSync(source, "utf8"));
if (
  typeof parsed !== "object" ||
  parsed === null ||
  typeof (parsed as { url?: unknown }).url !== "string"
) {
  throw new Error('POST.json must be an object with a string "url"');
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, output);
