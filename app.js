"use strict";

const productGrid = document.getElementById("product-grid");
const sectorList = document.getElementById("sector-list");
const sectorDetail = document.getElementById("sector-detail");
const sectorSelect = document.getElementById("sector-select");
const toneSelect = document.getElementById("tone-select");
const chatMessages = document.getElementById("chat-messages");
const chatForm = document.getElementById("chat-form");
const chatInput = document.getElementById("chat-input");

let activeSector = B2A_SECTORS[0];
let activeAgent = createSectorAgent(activeSector);
let actionCount = 0;

function esc(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function renderProducts() {
  productGrid.innerHTML = B2A_PRODUCTS.map((product, index) => `
    <article class="product-card">
      <span class="product-number">${String(index + 1).padStart(2, "0")}</span>
      <h3>${esc(product.name)}</h3>
      <p>${esc(product.description)}</p>
    </article>
  `).join("");
}

function renderSectorList() {
  sectorList.innerHTML = B2A_SECTORS.map(sector => `
    <button class="sector-button${sector.id === activeSector.id ? " active" : ""}" type="button" data-sector="${sector.id}" role="listitem">
      <span class="sector-icon" aria-hidden="true">${sector.icon}</span>
      <strong>${esc(sector.name)}</strong>
    </button>
  `).join("");

  sectorList.querySelectorAll("[data-sector]").forEach(button => {
    button.addEventListener("click", () => selectSector(button.dataset.sector));
  });
}

function renderSectorDetail() {
  sectorDetail.innerHTML = `
    <div>
      <p class="eyebrow">${sectorDetailIcon(activeSector)} ${esc(activeSector.name)}</p>
      <h3>Um agente para sua operação.</h3>
      <p>Fluxos configuráveis para atendimento, vendas e acompanhamento, com transferência para pessoas e integrações quando necessário.</p>
      <div class="sector-tags">
        ${activeSector.actions.slice(0, 4).map(action => `<span>${esc(action)}</span>`).join("")}
      </div>
    </div>
    <div class="sector-flow">
      ${activeSector.actions.slice(0, 4).map((action, index) => `
        <div><span>${index + 1}</span><strong>${esc(action)}</strong></div>
      `).join("")}
    </div>
  `;
}

function sectorDetailIcon(sector) {
  return sector.icon;
}

function populateSectorSelect() {
  sectorSelect.innerHTML = B2A_SECTORS.map(sector => `
    <option value="${sector.id}">${esc(sector.name)}</option>
  `).join("");
}

function appendMessage(role, text) {
  const message = document.createElement("p");
  message.className = `message ${role}`;
  message.textContent = text;
  chatMessages.appendChild(message);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function resetChat() {
  actionCount = 0;
  chatMessages.innerHTML = "";
  appendMessage("agent", activeAgent.greet());
  document.getElementById("inspector-intent").textContent = "Aguardando";
  document.getElementById("inspector-actions").textContent = "0";
  renderSuggestedPrompts();
}

function renderSuggestedPrompts() {
  const container = document.getElementById("suggested-prompts");
  container.innerHTML = activeSector.prompts.map(prompt => `
    <button type="button" data-prompt="${esc(prompt)}">${esc(prompt)}</button>
  `).join("");
  container.querySelectorAll("[data-prompt]").forEach(button => {
    button.addEventListener("click", () => {
      chatInput.value = button.dataset.prompt;
      chatForm.requestSubmit();
    });
  });
}

function selectSector(sectorId) {
  const sector = B2A_SECTORS.find(item => item.id === sectorId);
  if (!sector) return;

  activeSector = sector;
  activeAgent = createSectorAgent(activeSector, toneSelect.value);
  sectorSelect.value = sector.id;
  document.getElementById("inspector-sector").textContent = sector.name;
  document.getElementById("chat-agent-name").textContent = "B2A Connect";
  document.getElementById("chat-agent-context").textContent = sector.name;
  renderSectorList();
  renderSectorDetail();
  resetChat();
}

chatForm.addEventListener("submit", event => {
  event.preventDefault();
  const text = chatInput.value.trim();
  if (!text) return;

  appendMessage("customer", text);
  chatInput.value = "";

  const result = activeAgent.reply(text);
  actionCount += 1;
  document.getElementById("inspector-intent").textContent = result.intent;
  document.getElementById("inspector-actions").textContent = String(actionCount);

  window.setTimeout(() => appendMessage("agent", result.response), 160);
});

sectorSelect.addEventListener("change", () => selectSector(sectorSelect.value));
toneSelect.addEventListener("change", () => {
  activeAgent = createSectorAgent(activeSector, toneSelect.value);
  resetChat();
});
document.getElementById("reset-chat").addEventListener("click", resetChat);

document.querySelectorAll("[data-scroll-demo]").forEach(button => {
  button.addEventListener("click", () => document.getElementById("demo").scrollIntoView({ behavior: "smooth" }));
});

renderProducts();
renderSectorList();
renderSectorDetail();
populateSectorSelect();
sectorSelect.value = activeSector.id;
resetChat();
