import { readdir, readFile, writeFile } from "node:fs/promises";
import { join, relative, sep } from "node:path";

const root = process.cwd();
const ignored = new Set([".git", ".github", "node_modules", "scripts"]);
const files = [];

async function scan(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (ignored.has(entry.name) || entry.name.startsWith(".")) continue;
    const absolute = join(directory, entry.name);
    if (entry.isDirectory()) {
      await scan(absolute);
    } else if (/\.md$/i.test(entry.name)) {
      const content = await readFile(absolute, "utf8");
      if (/## Drawing[\s\S]*?```(?:compressed-json|json)/i.test(content)) {
        files.push({ path: relative(root, absolute).split(sep).join("/") });
      }
    }
  }
}

await scan(root);
files.sort((a, b) => a.path.localeCompare(b.path, "vi"));
await writeFile(join(root, "mindmaps.json"), `${JSON.stringify(files, null, 2)}\n`, "utf8");
console.log(`Đã tìm thấy ${files.length} mindmap.`);
