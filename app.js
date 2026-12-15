import React from "react";
import { createRoot } from "react-dom/client";
import { Excalidraw } from "https://esm.sh/@excalidraw/excalidraw@0.18.1?external=react,react-dom";
import LZString from "https://esm.sh/lz-string@1.5.0";

const REPOSITORY = "https://github.com/lmToT27/ktct-mac-lenin-on-tap-cuoi-ki/blob/main/";
const state = { files: [], selected: null, api: null };
const $ = (selector) => document.querySelector(selector);
const root = createRoot($("#excalidrawRoot"));
const encodePath = (path) => path.split("/").map(encodeURIComponent).join("/");
const cleanName = (path) => path.split("/").pop().replace(/\.excalidraw\.md$|\.md$/i, "");

async function loadManifest() {
  try {
    const response = await fetch(`mindmaps.json?t=${Date.now()}`);
    if (!response.ok) throw new Error("Không đọc được danh sách mindmap.");
    state.files = await response.json();
    renderList();
    if (state.files.length) openFile(state.files[0]);
  } catch (error) {
    showError(`${error.message} Hãy chạy “node scripts/generate-manifest.mjs” để tạo lại danh sách.`);
  }
}

function renderList(query = "") {
  const keyword = query.trim().toLocaleLowerCase("vi");
  const visible = state.files.filter(file => file.path.toLocaleLowerCase("vi").includes(keyword));
  $("#fileCount").textContent = state.files.length;
  $("#fileList").innerHTML = visible.map(file => `
    <button class="file-item ${state.selected?.path === file.path ? "active" : ""}" data-path="${escapeHtml(file.path)}">
      <span class="file-icon">⌁</span>
      <span class="file-info"><strong>${escapeHtml(cleanName(file.path))}</strong><span>${escapeHtml(file.path)}</span></span>
    </button>`).join("");
  $("#emptyList").hidden = visible.length > 0;
  document.querySelectorAll(".file-item").forEach(button => button.addEventListener("click", () => {
    const file = state.files.find(item => item.path === button.dataset.path);
    if (file) openFile(file);
  }));
}

async function openFile(file) {
  state.selected = file;
  state.api = null;
  renderList($("#searchInput").value);
  $("#welcome").hidden = true;
  $("#error").hidden = true;
  $("#loading").hidden = false;
  $("#fitButton").disabled = true;
  $("#fileTitle").textContent = cleanName(file.path);
  $("#filePath").textContent = file.path;
  $("#sourceLink").href = REPOSITORY + encodePath(file.path);
  $("#sourceLink").hidden = false;
  root.render(null);

  try {
    const response = await fetch(encodePath(file.path));
    if (!response.ok) throw new Error(`Không thể tải file (${response.status}).`);
    const scene = parseDrawing(await response.text());
    renderDrawing(scene, file.path);
  } catch (error) {
    showError(`Không mở được “${cleanName(file.path)}”. ${error.message}`);
  } finally {
    $("#loading").hidden = true;
  }
}

function parseDrawing(markdown) {
  const block = markdown.match(/## Drawing[\s\S]*?```(compressed-json|json)\s*([\s\S]*?)```/i);
  if (!block) throw new Error("File không chứa khối Drawing của Excalidraw.");
  const raw = block[1].toLowerCase() === "compressed-json"
    ? LZString.decompressFromBase64(block[2].replace(/\s/g, ""))
    : block[2].trim();
  if (!raw) throw new Error("Dữ liệu mindmap bị trống hoặc không giải nén được.");
  const scene = JSON.parse(raw);
  if (!Array.isArray(scene.elements)) throw new Error("Dữ liệu Excalidraw không hợp lệ.");
  return scene;
}

function renderDrawing(scene, key) {
  root.render(React.createElement(Excalidraw, {
    key,
    initialData: {
      elements: scene.elements,
      files: scene.files || {},
      appState: { ...scene.appState, viewModeEnabled: true }
    },
    viewModeEnabled: true,
    zenModeEnabled: true,
    gridModeEnabled: false,
    excalidrawAPI: (api) => {
      state.api = api;
      $("#fitButton").disabled = false;
      window.setTimeout(() => api.scrollToContent(api.getSceneElements(), { fitToContent: true, animate: false }), 180);
    }
  }));
}

function showError(message) {
  $("#loading").hidden = true;
  $("#welcome").hidden = true;
  $("#error").textContent = message;
  $("#error").hidden = false;
}

function escapeHtml(value) {
  return value.replace(/[&<>"]/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[char]);
}

$("#searchInput").addEventListener("input", event => renderList(event.target.value));
$("#fitButton").addEventListener("click", () => {
  if (state.api) state.api.scrollToContent(state.api.getSceneElements(), { fitToContent: true, animate: true });
});

loadManifest();
