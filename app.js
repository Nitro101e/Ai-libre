const tabs = document.querySelectorAll(".tab");
const panels = document.querySelectorAll(".panel");

tabs.forEach((tab) => tab.addEventListener("click", () => {
  tabs.forEach((item) => item.classList.toggle("active", item === tab));
  panels.forEach((panel) => panel.classList.toggle("active", panel.id === tab.dataset.panel));
}));

const messagesEl = document.getElementById("messages");
const chatForm = document.getElementById("chat-form");
const chatInput = document.getElementById("chat-input");
const history = [];

function addMessage(role, content) {
  const bubble = document.createElement("div");
  bubble.className = `bubble ${role}`;
  bubble.textContent = content;
  messagesEl.appendChild(bubble);
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

chatForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const content = chatInput.value.trim();
  if (!content) return;
  addMessage("user", content);
  history.push({ role: "user", content });
  chatInput.value = "";
  const button = chatForm.querySelector("button");
  button.disabled = true;
  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: history })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Erreur de connexion.");
    addMessage("assistant", data.answer);
    history.push({ role: "assistant", content: data.answer });
  } catch (error) {
    addMessage("assistant", `Connexion non configurée : ${error.message}`);
  } finally {
    button.disabled = false;
  }
});

async function requestGeneration(kind) {
  const promptEl = document.getElementById(`${kind}-prompt`);
  const resultEl = document.getElementById(`${kind}-result`);
  const button = document.getElementById(`${kind}-btn`);
  const prompt = promptEl.value.trim();
  if (!prompt) {
    resultEl.textContent = "Écris d’abord une description.";
    return;
  }
  button.disabled = true;
  resultEl.textContent = "Envoi de la demande…";
  try {
    const response = await fetch(`/api/${kind}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Service non disponible.");
    resultEl.textContent = data.message || "Demande envoyée.";
  } catch (error) {
    resultEl.textContent = error.message;
  } finally {
    button.disabled = false;
  }
}
document.getElementById("image-btn").addEventListener("click", () => requestGeneration("image"));
document.getElementById("video-btn").addEventListener("click", () => requestGeneration("video"));
