const REPOSITORY = "https://github.com/lmToT27/ktct-mac-lenin-on-tap-cuoi-ki/blob/main/";
const state = {
  library: { mindmaps: [], documents: [] },
  mode: "mindmaps",
  selected: null,
  zoom: 1.8,
  frameReady: false
};
const MIN_ZOOM = 0.5;
const MAX_ZOOM = 20;
const ZOOM_STEP = 0.25;
const $ = selector => document.querySelector(selector);
const encodePath = path => path.split("/").map(encodeURIComponent).join("/");
const cleanName = path => path.split("/").pop().replace(/\.excalidraw\.md$|\.md$/i, "");

async function loadLibrary() {
  try {
    const response = await fetch(`library.json?t=${Date.now()}`);
    if (!response.ok) throw new Error("Không đọc được thư viện.");
    state.library = await response.json();
    selectMode(location.hash === "#documents" ? "documents" : "mindmaps");
  } catch (error) {
    showError(`${error.message} Hãy chạy “npm run generate” để tạo lại danh sách.`);
  }
}

function currentFiles() {
  return state.library[state.mode] || [];
}

function selectMode(mode) {
  state.mode = mode;
  state.selected = null;
  const isMindmap = mode === "mindmaps";
  $("#mindmapTab").classList.toggle("active", isMindmap);
  $("#documentTab").classList.toggle("active", !isMindmap);
  $("#mindmapTab").setAttribute("aria-selected", String(isMindmap));
  $("#documentTab").setAttribute("aria-selected", String(!isMindmap));
  $("#sectionEyebrow").textContent = isMindmap ? "Excalidraw" : "Markdown";
  $("#sectionTitle").textContent = isMindmap ? "Mindmaps" : "Tài liệu";
  $("#countLabel").textContent = isMindmap ? "sơ đồ được tìm thấy" : "tài liệu được tìm thấy";
  $("#searchInput").placeholder = isMindmap ? "Tìm mindmap…" : "Tìm tài liệu…";
  $("#searchInput").value = "";
  $("#mindmapActions").hidden = !isMindmap;
  hideStages();
  renderList();
  const files = currentFiles();
  if (files.length) openFile(files[0]);
  else showWelcome(isMindmap ? "Chưa có mindmap" : "Chưa có tài liệu", isMindmap
    ? "Thêm file Excalidraw vào thư mục excalidraw rồi commit."
    : "Thêm file .md vào thư mục markdown rồi commit.");
}

function renderList(query = "") {
  const keyword = query.trim().toLocaleLowerCase("vi");
  const files = currentFiles();
  const visible = files.filter(file => file.path.toLocaleLowerCase("vi").includes(keyword));
  $("#fileCount").textContent = files.length;
  $("#fileList").innerHTML = visible.map(file => `
    <button class="file-item ${state.selected?.path === file.path ? "active" : ""}" data-path="${escapeHtml(file.path)}">
      <span class="file-icon">${state.mode === "mindmaps" ? "⌁" : "¶"}</span>
      <span class="file-info"><strong>${escapeHtml(cleanName(file.path))}</strong><span>${escapeHtml(file.path)}</span></span>
    </button>`).join("");
  $("#emptyList").hidden = visible.length > 0;
  document.querySelectorAll(".file-item").forEach(button => button.addEventListener("click", () => {
    const file = files.find(item => item.path === button.dataset.path);
    if (file) openFile(file);
  }));
}

function openFile(file) {
  state.selected = file;
  renderList($("#searchInput").value);
  hideStages();
  $("#loading").hidden = false;
  $("#fileTitle").textContent = cleanName(file.path);
  $("#filePath").textContent = file.path;
  $("#sourceLink").href = REPOSITORY + encodePath(file.path);
  $("#sourceLink").hidden = false;
  if (state.mode === "mindmaps") openMindmap(file);
  else openDocument(file);
}

function openMindmap(file) {
  state.zoom = 1.8;
  state.frameReady = false;
  updateZoomLabel();
  const frame = $("#mindmapFrame");
  frame.onload = () => {
    state.frameReady = true;
    prepareMindmapFrame(frame);
    applyZoom();
    $("#loading").hidden = true;
    $("#imageStage").hidden = false;
    $("#fitButton").disabled = false;
    $("#zoomOutButton").disabled = false;
    $("#zoomInButton").disabled = false;
  };
  frame.src = `${encodePath(file.svg)}?t=${Date.now()}`;
}

async function openDocument(file) {
  try {
    const response = await fetch(`${encodePath(file.path)}?t=${Date.now()}`);
    if (!response.ok) throw new Error("Không đọc được tài liệu Markdown.");
    const markdown = await response.text();
    if (state.selected?.path !== file.path || state.mode !== "documents") return;
    $("#markdownBody").innerHTML = renderMarkdown(markdown);
    $("#loading").hidden = true;
    $("#documentStage").hidden = false;
    $("#documentStage").scrollTop = 0;
  } catch (error) {
    showError(error.message);
  }
}

function renderMarkdown(markdown) {
  const lines = markdown.replace(/\r\n?/g, "\n").split("\n");
  const output = [];
  let listOpen = false;
  let codeOpen = false;

  const closeList = () => {
    if (listOpen) output.push("</ul>");
    listOpen = false;
  };

  for (const line of lines) {
    if (/^```/.test(line.trim())) {
      closeList();
      output.push(codeOpen ? "</code></pre>" : "<pre><code>");
      codeOpen = !codeOpen;
      continue;
    }
    if (codeOpen) {
      output.push(`${escapeHtml(line)}\n`);
      continue;
    }

    const heading = line.match(/^(#{1,6})\s+(.+)$/);
    if (heading) {
      closeList();
      const level = heading[1].length;
      output.push(`<h${level}>${renderInline(heading[2])}</h${level}>`);
      continue;
    }

    const listItem = line.match(/^(\s*)[-*+]\s+(.+)$/);
    if (listItem) {
      if (!listOpen) output.push('<ul class="study-list">');
      listOpen = true;
      const depth = Math.min(5, Math.floor(listItem[1].replace(/\t/g, "    ").length / 4));
      output.push(`<li style="--depth:${depth}">${renderInline(listItem[2])}</li>`);
      continue;
    }

    closeList();
    if (!line.trim()) continue;
    if (/^---+$/.test(line.trim())) {
      output.push("<hr>");
    } else if (/^>\s?/.test(line)) {
      output.push(`<blockquote>${renderInline(line.replace(/^>\s?/, ""))}</blockquote>`);
    } else {
      output.push(`<p>${renderInline(line)}</p>`);
    }
  }
  closeList();
  if (codeOpen) output.push("</code></pre>");
  return output.join("\n");
}

function renderInline(value) {
  return escapeHtml(value)
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/__([^_]+)__/g, "<strong>$1</strong>")
    .replace(/\*([^*]+)\*/g, "<em>$1</em>")
    .replace(/  $/, "<br>");
}

function prepareMindmapFrame(frame) {
  const svg = frame.contentDocument?.documentElement;
  if (svg) svg.style.userSelect = "none";
}

function setupInteractionLayer() {
  const layer = $("#interactionLayer");
  let drag = null;
  layer.addEventListener("wheel", event => {
    event.preventDefault();
    const wheelStep = Math.max(0.1, state.zoom * 0.1);
    changeZoom(event.deltaY < 0 ? wheelStep : -wheelStep);
  }, { passive: false });
  layer.addEventListener("pointerdown", event => {
    if (event.button !== 0 || !state.frameReady) return;
    const win = $("#mindmapFrame").contentWindow;
    drag = { x: event.clientX, y: event.clientY, scrollX: win.scrollX, scrollY: win.scrollY };
    layer.classList.add("dragging");
    layer.setPointerCapture(event.pointerId);
    event.preventDefault();
  });
  layer.addEventListener("pointermove", event => {
    if (!drag) return;
    $("#mindmapFrame").contentWindow.scrollTo(
      drag.scrollX - (event.clientX - drag.x),
      drag.scrollY - (event.clientY - drag.y)
    );
  });
  const endDrag = event => {
    drag = null;
    layer.classList.remove("dragging");
    if (event?.pointerId !== undefined && layer.hasPointerCapture(event.pointerId)) {
      layer.releasePointerCapture(event.pointerId);
    }
  };
  layer.addEventListener("pointerup", endDrag);
  layer.addEventListener("pointercancel", endDrag);
}

function applyZoom() {
  const frame = $("#mindmapFrame");
  const svg = frame.contentDocument?.documentElement;
  if (!state.frameReady || !svg) return;
  const win = frame.contentWindow;
  const centerX = win.scrollX + win.innerWidth / 2;
  const centerY = win.scrollY + win.innerHeight / 2;
  const previousWidth = svg.getBoundingClientRect().width || win.innerWidth;
  const previousHeight = svg.getBoundingClientRect().height || win.innerHeight;
  const ratioX = centerX / previousWidth;
  const ratioY = centerY / previousHeight;
  svg.setAttribute("width", `${state.zoom * 100}%`);
  svg.setAttribute("height", `${state.zoom * 100}%`);
  updateZoomLabel();
  requestAnimationFrame(() => {
    win.scrollTo(
      ratioX * svg.getBoundingClientRect().width - win.innerWidth / 2,
      ratioY * svg.getBoundingClientRect().height - win.innerHeight / 2
    );
  });
}

function changeZoom(delta) {
  state.zoom = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, state.zoom + delta));
  applyZoom();
}

function updateZoomLabel() {
  $("#zoomValue").textContent = `${Math.round(state.zoom * 100)}%`;
}

function hideStages() {
  $("#welcome").hidden = true;
  $("#loading").hidden = true;
  $("#error").hidden = true;
  $("#imageStage").hidden = true;
  $("#documentStage").hidden = true;
}

function showWelcome(title, message) {
  hideStages();
  $("#welcome h3").textContent = title;
  $("#welcome p").textContent = message;
  $("#welcome").hidden = false;
  $("#sourceLink").hidden = true;
  $("#filePath").textContent = "Chọn một file";
  $("#fileTitle").textContent = state.mode === "mindmaps" ? "Mindmap" : "Tài liệu";
}

function showError(message) {
  hideStages();
  $("#error").textContent = message;
  $("#error").hidden = false;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>\"]/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[char]);
}

$("#mindmapTab").addEventListener("click", () => {
  history.replaceState(null, "", location.pathname + location.search);
  selectMode("mindmaps");
});
$("#documentTab").addEventListener("click", () => {
  history.replaceState(null, "", "#documents");
  selectMode("documents");
});
$("#searchInput").addEventListener("input", event => renderList(event.target.value));
$("#zoomOutButton").addEventListener("click", () => changeZoom(-ZOOM_STEP));
$("#zoomInButton").addEventListener("click", () => changeZoom(ZOOM_STEP));
$("#fitButton").addEventListener("click", () => {
  state.zoom = 1;
  applyZoom();
  $("#mindmapFrame").contentWindow?.scrollTo(0, 0);
});

setupInteractionLayer();
loadLibrary();
