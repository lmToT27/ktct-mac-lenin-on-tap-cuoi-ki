import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { join, relative, sep } from "node:path";
import LZString from "lz-string";

const root = process.cwd();
const outputDirectory = join(root, "generated");
const excalidrawDirectory = join(root, "excalidraw");
const markdownDirectory = join(root, "markdown");
const mindmaps = [];
const documents = [];

async function scanMindmaps(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (entry.name.startsWith(".")) continue;
    const absolute = join(directory, entry.name);
    if (entry.isDirectory()) {
      await scanMindmaps(absolute);
    } else if (/\.md$/i.test(entry.name)) {
      const content = await readFile(absolute, "utf8");
      const block = content.match(/## Drawing[\s\S]*?```(compressed-json|json)\s*([\s\S]*?)```/i);
      if (!block) continue;

      const raw = block[1].toLowerCase() === "compressed-json"
        ? LZString.decompressFromBase64(block[2].replace(/\s/g, ""))
        : block[2].trim();
      if (!raw) throw new Error(`Không giải nén được ${absolute}`);

      const scene = JSON.parse(raw);
      const path = relative(root, absolute).split(sep).join("/");
      const hash = createHash("sha1").update(path).digest("hex").slice(0, 10);
      const svgPath = `generated/mindmap-${hash}.svg`;
      await writeFile(join(root, svgPath), renderSvg(scene), "utf8");
      mindmaps.push({ path, svg: svgPath });
    }
  }
}

async function scanDocuments(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (entry.name.startsWith(".")) continue;
    const absolute = join(directory, entry.name);
    if (entry.isDirectory()) {
      await scanDocuments(absolute);
    } else if (/\.md$/i.test(entry.name)) {
      documents.push({ path: relative(root, absolute).split(sep).join("/") });
    }
  }
}

function renderSvg(scene) {
  const elements = (scene.elements || []).filter(element => !element.isDeleted);
  if (!elements.length) throw new Error("Mindmap không có phần tử nào.");
  const padding = 80;
  const minX = Math.min(...elements.map(element => element.x ?? 0)) - padding;
  const minY = Math.min(...elements.map(element => element.y ?? 0)) - padding;
  const maxX = Math.max(...elements.map(element => (element.x ?? 0) + (element.width ?? 0))) + padding;
  const maxY = Math.max(...elements.map(element => (element.y ?? 0) + (element.height ?? 0))) + padding;
  const width = maxX - minX;
  const height = maxY - minY;

  const shapes = elements.map(element => {
    if (element.type === "rectangle") return rectangle(element);
    if (element.type === "text") return text(element);
    if (element.type === "arrow" || element.type === "line") return line(element);
    return "";
  }).join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="${minX} ${minY} ${width} ${height}" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
  <rect x="${minX}" y="${minY}" width="${width}" height="${height}" fill="${escapeXml(scene.appState?.viewBackgroundColor || "#ffffff")}"/>
  ${shapes}
</svg>\n`;
}

function rectangle(element) {
  const fill = element.backgroundColor === "transparent" ? "none" : element.backgroundColor;
  const rx = element.roundness ? Math.min(10, element.height / 4) : 0;
  return `<rect x="${element.x}" y="${element.y}" width="${element.width}" height="${element.height}" rx="${rx}" fill="${escapeXml(fill)}" stroke="${escapeXml(element.strokeColor)}" stroke-width="${element.strokeWidth || 1}" opacity="${(element.opacity ?? 100) / 100}"/>`;
}

function text(element) {
  const lines = String(element.text || "").split("\n");
  const size = element.fontSize || 20;
  const lineHeight = size * (element.lineHeight || 1.2);
  const anchor = element.textAlign === "center" ? "middle" : element.textAlign === "right" ? "end" : "start";
  const x = anchor === "middle" ? element.x + element.width / 2 : anchor === "end" ? element.x + element.width : element.x;
  const spans = lines.map((value, index) => `<tspan x="${x}" y="${element.y + size * .86 + index * lineHeight}">${escapeXml(value)}</tspan>`).join("");
  return `<text text-anchor="${anchor}" font-family="Arial, sans-serif" font-size="${size}" font-weight="${size >= 30 ? 600 : 400}" fill="${escapeXml(element.strokeColor)}" opacity="${(element.opacity ?? 100) / 100}">${spans}</text>`;
}

function line(element) {
  const points = (element.points || []).map(([x, y]) => [element.x + x, element.y + y]);
  if (points.length < 2) return "";
  const path = points.map(([x, y], index) => `${index ? "L" : "M"}${x} ${y}`).join(" ");
  const dash = element.strokeStyle === "dashed" ? "10 8" : element.strokeStyle === "dotted" ? "3 6" : "none";
  let arrow = "";
  if (element.endArrowhead && element.endArrowhead !== "none") {
    const [x2, y2] = points.at(-1);
    const [x1, y1] = points.at(-2);
    const angle = Math.atan2(y2 - y1, x2 - x1);
    const length = 12 + (element.strokeWidth || 1) * 2;
    const spread = .52;
    const ax = x2 - length * Math.cos(angle - spread);
    const ay = y2 - length * Math.sin(angle - spread);
    const bx = x2 - length * Math.cos(angle + spread);
    const by = y2 - length * Math.sin(angle + spread);
    arrow = `<path d="M${x2} ${y2} L${ax} ${ay} L${bx} ${by} Z" fill="${escapeXml(element.strokeColor)}"/>`;
  }
  return `<path d="${path}" fill="none" stroke="${escapeXml(element.strokeColor)}" stroke-width="${element.strokeWidth || 1}" stroke-dasharray="${dash}" stroke-linecap="round" stroke-linejoin="round" opacity="${(element.opacity ?? 100) / 100}"/>${arrow}`;
}

function escapeXml(value) {
  return String(value).replace(/[&<>"]/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[char]);
}

await mkdir(outputDirectory, { recursive: true });
await Promise.all([scanMindmaps(excalidrawDirectory), scanDocuments(markdownDirectory)]);
mindmaps.sort((a, b) => a.path.localeCompare(b.path, "vi"));
documents.sort((a, b) => a.path.localeCompare(b.path, "vi"));
await writeFile(join(root, "library.json"), `${JSON.stringify({ mindmaps, documents }, null, 2)}\n`, "utf8");
console.log(`Đã tạo ${mindmaps.length} mindmap SVG và tìm thấy ${documents.length} tài liệu Markdown.`);
