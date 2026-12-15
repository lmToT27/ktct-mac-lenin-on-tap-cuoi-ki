const topics = [
  {
    title: "Nền sản xuất hàng hóa",
    summary: "Kiểu tổ chức hoạt động kinh tế trong đó người sản xuất tạo ra sản phẩm nhằm mục đích trao đổi, mua bán.",
    points: [
      ["Vai trò", "Phù hợp với nền sản xuất lớn, phá vỡ sự bảo thủ, trì trệ và khép kín."],
      ["Cốt lõi", "Sản phẩm được làm ra không chỉ để tự dùng mà để đi vào trao đổi trên thị trường."]
    ]
  },
  {
    title: "Hai điều kiện tồn tại",
    summary: "Sản xuất hàng hóa chỉ hình thành khi đồng thời có phân công lao động xã hội và sự tách biệt tương đối về kinh tế giữa các chủ thể.",
    points: [
      ["Phân công lao động xã hội", "Lao động được chia thành ngành, lĩnh vực; tạo chuyên môn hóa, tăng năng suất và làm xuất hiện sản phẩm dư thừa."],
      ["Tách biệt về kinh tế", "Các chủ thể độc lập về sở hữu, tự chủ và tự chịu trách nhiệm nên muốn dùng sản phẩm của nhau phải trao đổi."],
      ["Hệ quả", "Mỗi người làm một vài sản phẩm nhưng nhu cầu đa dạng, vì vậy họ phụ thuộc lẫn nhau."],
      ["Ý nghĩa", "Tạo sự sòng phẳng và minh bạch trong hoạt động kinh tế."]
    ]
  },
  {
    title: "Mâu thuẫn cơ bản",
    summary: "Mâu thuẫn giữa tính chất xã hội và tính chất tư nhân của lao động sản xuất hàng hóa, còn gọi là lao động xã hội và lao động cá biệt.",
    points: [
      ["Tính chất xã hội", "Sản phẩm đáp ứng nhu cầu xã hội và quá trình sản xuất luôn liên kết nhiều nhà sản xuất."],
      ["Tính chất tư nhân", "Mỗi chủ thể độc lập, tự chủ; ý chí riêng của họ tác động tới sản xuất và thị trường."],
      ["Động lực", "Mỗi nhà sản xuất phải điều chỉnh sản phẩm cho phù hợp với nhu cầu xã hội."],
      ["Rủi ro", "Nếu lao động cá biệt không được xã hội thừa nhận, hàng hóa có thể không bán được."]
    ]
  },
  {
    title: "Ưu thế của sản xuất hàng hóa",
    summary: "Mâu thuẫn và cạnh tranh tạo áp lực để nền kinh tế liên tục vận động, đổi mới và mở rộng phạm vi hợp tác.",
    points: [
      ["Năng suất", "Thúc đẩy phân công lao động, chuyên môn hóa sâu và phát triển lực lượng sản xuất."],
      ["Đổi mới", "Gây áp lực đổi mới công nghệ, quản lý; phát huy tính năng động, sáng tạo của nguồn nhân lực."],
      ["Hội nhập", "Thúc đẩy hợp tác kinh tế, toàn cầu hóa và phát huy lợi thế so sánh của mỗi quốc gia."],
      ["Văn hóa", "Tăng giao lưu, tiếp thu giá trị văn minh nhân loại để xây dựng nền văn hóa tiên tiến."]
    ]
  },
  {
    title: "Hàng hóa",
    summary: "Hàng hóa là sản phẩm của lao động, có thể thỏa mãn một nhu cầu nào đó của con người thông qua trao đổi, mua bán.",
    points: [
      ["Điều kiện 1", "Phải là sản phẩm của lao động."],
      ["Điều kiện 2", "Đi vào tiêu dùng thông qua trao đổi, mua bán, không phải chỉ để người sản xuất tự dùng."],
      ["Hai thuộc tính", "Mọi hàng hóa đều thống nhất giữa giá trị sử dụng và giá trị."],
      ["Mối quan hệ", "Giá trị sử dụng là vật mang giá trị; giá trị được thực hiện qua trao đổi."]
    ]
  },
  {
    title: "Giá trị sử dụng",
    summary: "Toàn bộ công năng, ích lợi của hàng hóa có khả năng đáp ứng nhu cầu vật chất hoặc tinh thần của con người.",
    points: [
      ["Phạm trù", "Là phạm trù vĩnh viễn, tồn tại cùng xã hội loài người."],
      ["Lĩnh vực", "Chỉ thể hiện và phát huy tác dụng trong lĩnh vực tiêu dùng."],
      ["Xu hướng", "Khi xã hội phát triển, giá trị tinh thần ngày càng quan trọng đối với sức cạnh tranh."],
      ["Trao đổi", "Giá trị sử dụng là cơ sở vật chất và là vật mang giá trị trao đổi."]
    ]
  },
  {
    title: "Giá trị hàng hóa",
    summary: "Giá trị là hao phí lao động xã hội của người sản xuất kết tinh trong hàng hóa; lao động là cơ sở chung để so sánh các hàng hóa.",
    points: [
      ["Phạm trù", "Là phạm trù lịch sử, chỉ xuất hiện khi có sản xuất và trao đổi hàng hóa."],
      ["Biểu hiện", "Giá trị thể hiện trong lưu thông, trao đổi; giá cả là hình thức biểu hiện bằng tiền của giá trị."],
      ["Bản chất", "Phản ánh quan hệ xã hội giữa những người sản xuất, cụ thể là quan hệ trao đổi."],
      ["Giá trị trao đổi", "Quan hệ tỷ lệ về lượng khi đổi hàng hóa này lấy hàng hóa khác, ví dụ 1 bò đổi 10 gà."]
    ]
  }
];

const cards = [
  ["Khái niệm", "Nền sản xuất hàng hóa là gì?", "Kiểu tổ chức kinh tế trong đó sản phẩm được tạo ra nhằm trao đổi, mua bán."],
  ["Điều kiện", "Hai điều kiện tồn tại của sản xuất hàng hóa?", "Phân công lao động xã hội và sự tách biệt tương đối về kinh tế giữa các chủ thể."],
  ["Phân công lao động", "Vì sao phân công lao động dẫn tới trao đổi?", "Chuyên môn hóa làm sản phẩm dư thừa, trong khi nhu cầu mỗi người vẫn đa dạng."],
  ["Tách biệt kinh tế", "Chủ thể tách biệt về kinh tế có đặc điểm gì?", "Độc lập về sở hữu, tự chủ, tự chịu trách nhiệm và có lợi ích riêng."],
  ["Mâu thuẫn", "Mâu thuẫn cơ bản của sản xuất hàng hóa?", "Mâu thuẫn giữa tính chất xã hội và tính chất tư nhân của lao động."],
  ["Tính chất xã hội", "Tính chất xã hội của lao động thể hiện ra sao?", "Sản phẩm đáp ứng nhu cầu xã hội và liên kết lao động của nhiều nhà sản xuất."],
  ["Ưu thế", "Sản xuất hàng hóa tạo động lực đổi mới thế nào?", "Cạnh tranh gây áp lực đổi mới công nghệ, quản lý và phát huy sáng tạo."],
  ["Khái niệm", "Hàng hóa là gì?", "Sản phẩm của lao động, thỏa mãn nhu cầu thông qua trao đổi, mua bán."],
  ["Hai thuộc tính", "Hai thuộc tính của hàng hóa?", "Giá trị sử dụng và giá trị."],
  ["Giá trị sử dụng", "Giá trị sử dụng thuộc loại phạm trù nào?", "Phạm trù vĩnh viễn; thể hiện trong lĩnh vực tiêu dùng."],
  ["Giá trị", "Giá trị hàng hóa là gì?", "Hao phí lao động xã hội của người sản xuất kết tinh trong hàng hóa."],
  ["Phân biệt", "Giá trị và giá cả khác nhau thế nào?", "Giá trị là nội dung; giá cả là hình thức biểu hiện bằng tiền của giá trị."]
];

const questions = [
  ["Mục đích trực tiếp của sản xuất hàng hóa là gì?", ["Tự tiêu dùng", "Trao đổi, mua bán", "Dự trữ", "Phân phối miễn phí"], 1, "Sản phẩm được sản xuất để đi vào trao đổi, mua bán."],
  ["Điều nào KHÔNG phải biểu hiện của sự tách biệt tương đối về kinh tế?", ["Độc lập về sở hữu", "Tự chủ", "Tự chịu trách nhiệm", "Sở hữu chung mọi tư liệu"], 3, "Tách biệt kinh tế đòi hỏi các chủ thể có sự độc lập về sở hữu."],
  ["Chuyên môn hóa sản xuất trước hết là hệ quả của yếu tố nào?", ["Phân công lao động xã hội", "Lạm phát", "Tích lũy tiền", "Quảng cáo"], 0, "Phân công lao động chia lao động thành các ngành, lĩnh vực khác nhau."],
  ["Mâu thuẫn cơ bản của sản xuất hàng hóa là gì?", ["Cung và cầu", "Giàu và nghèo", "Lao động xã hội và lao động cá biệt", "Sản xuất và tiêu dùng"], 2, "Đó cũng là mâu thuẫn giữa tính chất xã hội và tính chất tư nhân của lao động."],
  ["Hàng hóa bắt buộc phải là…", ["vật hữu hình", "sản phẩm của lao động", "sản phẩm đắt tiền", "tài nguyên tự nhiên"], 1, "Không phải mọi vật có ích đều là hàng hóa; nó phải là sản phẩm của lao động và được trao đổi."],
  ["Giá trị sử dụng được thực hiện trong lĩnh vực nào?", ["Sản xuất", "Phân phối", "Tiêu dùng", "Tích lũy"], 2, "Công năng của hàng hóa chỉ phát huy khi con người sử dụng nó."],
  ["Giá trị hàng hóa do yếu tố nào tạo nên?", ["Độ khan hiếm", "Lao động xã hội", "Quảng cáo", "Màu sắc"], 1, "Lao động là cơ sở chung tồn tại trong hàng hóa để có thể so sánh chúng."],
  ["Giá trị là phạm trù…", ["vĩnh viễn", "tự nhiên", "lịch sử", "sinh học"], 2, "Giá trị chỉ tồn tại khi có sản xuất và trao đổi hàng hóa."],
  ["Giá cả là gì trong quan hệ với giá trị?", ["Nội dung của giá trị", "Hình thức biểu hiện bằng tiền của giá trị", "Giá trị sử dụng", "Hao phí cá biệt"], 1, "Giá trị là nội dung, còn giá cả là hình thức biểu hiện bằng tiền."],
  ["Một ưu thế của sản xuất hàng hóa là…", ["Loại bỏ mọi cạnh tranh", "Giảm chuyên môn hóa", "Thúc đẩy đổi mới công nghệ", "Khép kín nền kinh tế"], 2, "Áp lực thị trường thúc đẩy đổi mới công nghệ, quản lý và sáng tạo."]
];

const state = {
  card: 0,
  flipped: false,
  quiz: 0,
  score: 0,
  answered: false,
  completed: new Set(JSON.parse(localStorage.getItem("ktct-completed") || "[]"))
};

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const normalize = (text) => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

function renderTopics(filter = "") {
  const query = normalize(filter.trim());
  const visible = topics.map((topic, i) => ({ topic, i })).filter(({ topic }) => normalize(JSON.stringify(topic)).includes(query));
  $("#topicIndex").innerHTML = visible.map(({ topic, i }, j) => `<button class="index-item ${j === 0 ? "active" : ""}" data-topic="topic-${i}"><span>${String(i + 1).padStart(2, "0")}</span>${topic.title}</button>`).join("");
  $("#topicContent").innerHTML = visible.map(({ topic, i }) => `
    <article class="topic-card" id="topic-${i}" data-number="${String(i + 1).padStart(2, "0")}">
      <h3>${topic.title}</h3><p class="topic-summary">${topic.summary}</p>
      <div class="points">${topic.points.map(([label, text]) => `<div class="point"><strong>${label}</strong>${text}</div>`).join("")}</div>
      <label class="complete-label"><input type="checkbox" data-complete="${i}" ${state.completed.has(i) ? "checked" : ""} /> Đánh dấu đã học</label>
    </article>`).join("");
  $("#emptyState").hidden = visible.length > 0;
  bindTopicEvents();
}

function bindTopicEvents() {
  $$(".index-item").forEach(button => button.addEventListener("click", () => {
    document.getElementById(button.dataset.topic)?.scrollIntoView({ behavior: "smooth", block: "center" });
    $$(".index-item").forEach(x => x.classList.toggle("active", x === button));
  }));
  $$('[data-complete]').forEach(input => input.addEventListener("change", () => {
    const id = Number(input.dataset.complete);
    input.checked ? state.completed.add(id) : state.completed.delete(id);
    localStorage.setItem("ktct-completed", JSON.stringify([...state.completed]));
    updateProgress();
  }));
}

function updateProgress() {
  $("#progressValue").textContent = `${Math.round(state.completed.size / topics.length * 100)}%`;
}

function showView(name) {
  $$(".view").forEach(view => view.classList.toggle("active", view.id === `${name}View`));
  $$(".nav-link").forEach(link => link.classList.toggle("active", link.dataset.view === name));
  document.getElementById(`${name}View`).scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderCard() {
  const [label, front, back] = cards[state.card];
  $("#cardLabel").textContent = state.flipped ? "Trả lời" : label;
  $("#cardText").textContent = state.flipped ? back : front;
  $("#currentCard").textContent = state.card + 1;
  $$(".card-dot").forEach((dot, i) => dot.classList.toggle("active", i === state.card));
}

function moveCard(direction) {
  state.card = (state.card + direction + cards.length) % cards.length;
  state.flipped = false;
  renderCard();
}

function renderQuiz() {
  const progress = state.quiz >= questions.length ? 100 : (state.quiz / questions.length) * 100;
  $("#quizProgress").style.width = `${progress}%`;
  if (state.quiz >= questions.length) {
    const percent = Math.round(state.score / questions.length * 100);
    const message = percent >= 80 ? "Nắm bài rất chắc!" : percent >= 60 ? "Khá ổn, ôn thêm một lượt nhé." : "Hãy xem lại bản đồ nội dung.";
    $("#quizContent").innerHTML = `<div class="result"><div class="result-score">${state.score}/10</div><h3>${message}</h3><p>Bạn trả lời đúng ${percent}% số câu hỏi.</p><button class="primary-button" onclick="restartQuiz()">Làm lại <span>↻</span></button></div>`;
    return;
  }
  const [question, answers] = questions[state.quiz];
  $("#quizContent").innerHTML = `<div class="quiz-body"><span class="quiz-number">Câu ${state.quiz + 1} / ${questions.length}</span><div class="quiz-question">${question}</div><div class="answers">${answers.map((answer, i) => `<button class="answer" data-answer="${i}"><span class="answer-key">${String.fromCharCode(65 + i)}</span>${answer}</button>`).join("")}</div><p class="quiz-feedback" id="quizFeedback"></p><div class="quiz-actions"><button class="primary-button" id="nextQuestion" hidden>Câu tiếp <span>→</span></button></div></div>`;
  $$('[data-answer]').forEach(button => button.addEventListener("click", () => answerQuestion(Number(button.dataset.answer))));
}

function answerQuestion(choice) {
  if (state.answered) return;
  state.answered = true;
  const correct = questions[state.quiz][2];
  if (choice === correct) state.score++;
  $$('[data-answer]').forEach((button, i) => {
    if (i === correct) button.classList.add("correct");
    else if (i === choice) button.classList.add("wrong");
  });
  $("#quizFeedback").textContent = `${choice === correct ? "Chính xác. " : "Chưa đúng. "}${questions[state.quiz][3]}`;
  $("#nextQuestion").hidden = false;
  $("#nextQuestion").addEventListener("click", () => { state.quiz++; state.answered = false; renderQuiz(); });
}

function restartQuiz() {
  state.quiz = 0; state.score = 0; state.answered = false; renderQuiz();
}
window.restartQuiz = restartQuiz;

renderTopics();
updateProgress();
$("#topicCount").textContent = String(topics.length).padStart(2, "0");
$("#cardCount").textContent = String(cards.length).padStart(2, "0");
$("#totalCards").textContent = cards.length;
$("#cardDots").innerHTML = cards.map((_, i) => `<button class="card-dot ${i === 0 ? "active" : ""}" data-card="${i}" aria-label="Thẻ ${i + 1}"></button>`).join("");
renderCard();
renderQuiz();

$("#searchInput").addEventListener("input", event => renderTopics(event.target.value));
$$('[data-view]').forEach(link => link.addEventListener("click", () => showView(link.dataset.view)));
$$('[data-go]').forEach(link => link.addEventListener("click", () => showView(link.dataset.go)));
$("#flashcard").addEventListener("click", () => { state.flipped = !state.flipped; renderCard(); });
$("#prevCard").addEventListener("click", () => moveCard(-1));
$("#nextCard").addEventListener("click", () => moveCard(1));
$$("[data-card]").forEach(dot => dot.addEventListener("click", () => { state.card = Number(dot.dataset.card); state.flipped = false; renderCard(); }));
$("#restartQuiz").addEventListener("click", restartQuiz);

const savedTheme = localStorage.getItem("ktct-theme");
if (savedTheme === "dark") document.documentElement.dataset.theme = "dark";
$("#themeToggle").addEventListener("click", () => {
  const dark = document.documentElement.dataset.theme !== "dark";
  document.documentElement.dataset.theme = dark ? "dark" : "";
  localStorage.setItem("ktct-theme", dark ? "dark" : "light");
});
