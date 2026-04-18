(function () {
  const chat = document.getElementById("chat");
  const input = document.getElementById("composer-input");
  const sendBtn = document.getElementById("send-btn");
  const quickBtn = document.getElementById("quick-btn");

  const QUICK_COMMANDS = [
    "总结最近的任务进展",
    "安排新的会议",
    "查找特定的文档或知识",
    "分析当前的数据报表",
  ];

  // Quick commands popover
  const wrapper = document.createElement("div");
  wrapper.className = "quick-wrapper";
  const menu = document.createElement("div");
  menu.className = "quick-menu";
  QUICK_COMMANDS.forEach((cmd) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = cmd;
    btn.addEventListener("click", () => {
      input.value = cmd;
      updateSendState();
      menu.classList.remove("open");
      input.focus();
    });
    menu.appendChild(btn);
  });
  quickBtn.parentNode.insertBefore(wrapper, quickBtn);
  wrapper.appendChild(quickBtn);
  wrapper.appendChild(menu);

  quickBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    menu.classList.toggle("open");
  });
  document.addEventListener("click", (e) => {
    if (!wrapper.contains(e.target)) menu.classList.remove("open");
  });

  function updateSendState() {
    const hasText = input.value.trim().length > 0;
    sendBtn.disabled = !hasText;
    sendBtn.classList.toggle("can-send", hasText);
  }

  function formatTime(d) {
    const hh = String(d.getHours()).padStart(2, "0");
    const mm = String(d.getMinutes()).padStart(2, "0");
    return `${hh}:${mm}`;
  }

  function appendMessage({ text, role }) {
    const msg = document.createElement("div");
    msg.className = `message ${role}`;

    const avatar = document.createElement("div");
    avatar.className = role === "user" ? "user-avatar" : "bot-avatar";
    avatar.setAttribute("aria-hidden", "true");
    avatar.innerHTML =
      role === "user"
        ? '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>'
        : '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7" width="18" height="13" rx="2"></rect><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><circle cx="9" cy="13" r="1"></circle><circle cx="15" cy="13" r="1"></circle></svg>';

    const body = document.createElement("div");
    body.className = "message-body";

    const meta = document.createElement("div");
    meta.className = "message-meta";
    const sender = document.createElement("span");
    sender.className = "sender";
    sender.textContent = role === "user" ? "我" : "工作助手";
    const time = document.createElement("span");
    time.className = "time";
    time.textContent = formatTime(new Date());
    meta.appendChild(sender);
    meta.appendChild(time);

    const bubble = document.createElement("div");
    bubble.className = "bubble";
    const p = document.createElement("p");
    p.textContent = text;
    bubble.appendChild(p);

    body.appendChild(meta);
    body.appendChild(bubble);
    msg.appendChild(avatar);
    msg.appendChild(body);
    chat.appendChild(msg);
    chat.scrollTop = chat.scrollHeight;
    return bubble;
  }

  function replyTo(text) {
    const lower = text.trim();
    let reply = "收到，我正在处理你的请求……";
    if (lower.includes("任务")) reply = "好的，我来整理最近的任务进展，请稍候。";
    else if (lower.includes("会议")) reply = "请告诉我会议的时间、参与人和议题，我来帮你安排。";
    else if (lower.includes("文档") || lower.includes("知识"))
      reply = "请提供关键字或文档名称，我会帮你检索。";
    else if (lower.includes("数据") || lower.includes("报表"))
      reply = "请告诉我需要分析的数据来源或指标，我来帮你梳理。";
    return reply;
  }

  function sendMessage() {
    const text = input.value.trim();
    if (!text) return;
    appendMessage({ text, role: "user" });
    input.value = "";
    updateSendState();
    setTimeout(() => {
      appendMessage({ text: replyTo(text), role: "bot" });
    }, 400);
  }

  sendBtn.addEventListener("click", sendMessage);

  input.addEventListener("input", updateSendState);
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey && !e.isComposing) {
      e.preventDefault();
      sendMessage();
    }
  });

  // Sidebar nav active state
  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".nav-item").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
    });
  });

  updateSendState();
})();
