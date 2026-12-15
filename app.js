const REPOSITORY = "https://github.com/lmToT27/ktct-mac-lenin-on-tap-cuoi-ki/blob/main/";
const state = { files: [], selected: null, zoom: 1.8, frameReady: false };
const MIN_ZOOM = 0.5;
const MAX_ZOOM = 20;
const ZOOM_STEP = 0.25;
const $ = (selector) => document.querySelector(selector);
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
    showError(`${error.message} Hãy chạy “npm run generate” để tạo lại danh sách.`);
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

function openFile(file) {
  state.selected = file;
  renderList($("#searchInput").value);
  $("#welcome").hidden = true;
  $("#error").hidden = true;
  $("#loading").hidden = false;
  $("#imageStage").hidden = true;
  state.zoom = 1.8;
  state.frameReady = false;
  updateZoomLabel();
  $("#fileTitle").textContent = cleanName(file.path);
  $("#filePath").textContent = file.path;
  $("#sourceLink").href = REPOSITORY + encodePath(file.path);
  $("#sourceLink").hidden = false;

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

function prepareMindmapFrame(frame) {
  const doc = frame.contentDocument;
  const svg = doc?.documentElement;
  if (!doc || !svg) return;

  svg.style.userSelect = "none";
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
  const ratioX = centerX / previousWidth;
  const previousHeight = svg.getBoundingClientRect().height || win.innerHeight;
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

function showError(message) {
  $("#loading").hidden = true;
  $("#imageStage").hidden = true;
  $("#welcome").hidden = true;
  $("#error").textContent = message;
  $("#error").hidden = false;
}

function escapeHtml(value) {
  return value.replace(/[&<>"]/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[char]);
}

$("#searchInput").addEventListener("input", event => renderList(event.target.value));
$("#zoomOutButton").addEventListener("click", () => changeZoom(-ZOOM_STEP));
$("#zoomInButton").addEventListener("click", () => changeZoom(ZOOM_STEP));
$("#fitButton").addEventListener("click", () => {
  state.zoom = 1;
  applyZoom();
  $("#mindmapFrame").contentWindow?.scrollTo(0, 0);
});

setupInteractionLayer();
loadManifest();
