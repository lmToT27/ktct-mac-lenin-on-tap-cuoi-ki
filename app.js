const REPOSITORY = "https://github.com/lmToT27/ktct-mac-lenin-on-tap-cuoi-ki/blob/main/";
const state = { files: [], selected: null };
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
  $("#fileTitle").textContent = cleanName(file.path);
  $("#filePath").textContent = file.path;
  $("#sourceLink").href = REPOSITORY + encodePath(file.path);
  $("#sourceLink").hidden = false;

  const frame = $("#mindmapFrame");
  frame.onload = () => {
    $("#loading").hidden = true;
    $("#imageStage").hidden = false;
    $("#fitButton").disabled = false;
  };
  frame.src = `${encodePath(file.svg)}?t=${Date.now()}`;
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
$("#fitButton").addEventListener("click", () => {
  const frame = $("#mindmapFrame");
  frame.src = frame.src;
});

loadManifest();
