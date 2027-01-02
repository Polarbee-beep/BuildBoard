// The client communicates with the Express server through fetch().
const BASE_URL = "http://localhost:3000/api";
const API_URL = `${BASE_URL}/commissions`;
const LIMIT = 5;
let page = 1;

const form = document.getElementById("commission-form");
const formTitle = document.getElementById("form-title");
const saveButton = document.getElementById("save-button");
const cancelEditButton = document.getElementById("cancel-edit");
const formMessage = document.getElementById("form-message");
const listMessage = document.getElementById("list-message");
const commissionList = document.getElementById("commission-list");
const searchInput = document.getElementById("search");
const refreshButton = document.getElementById("refresh-button");

let editingId = null;
let commissions = [];

function showMessage(element, message, isError = false) {
  element.textContent = message;
  element.classList.toggle("error", isError);
}

function getFormData() {
  return {
    title: document.getElementById("title").value.trim(),
    clientId: Number(document.getElementById("clientId").value),
    status: document.getElementById("status").value,
    buildType: document.getElementById("buildType").value.trim(),
    description: document.getElementById("description").value.trim(),
    budget: Number(document.getElementById("budget").value)
  };
}

async function readResponse(response) {
  if (response.status === 204) return null;
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || `Request failed (${response.status})`);
  }
  return data;
}

async function loadCommissions() {
  showMessage(listMessage, "Loading commissions...");
  try {
    const search = searchInput.value.trim();
    const query = new URLSearchParams({ page, limit: LIMIT });
    if (search) query.set("search", search);

    const response = await fetch(`${API_URL}?${query.toString()}`);
    const data = await readResponse(response);
    const pages = Math.max(1, Math.ceil(data.total / LIMIT));
    if (page > pages) {
      page = pages;
      return 
loadClients();
loadCommissions();
    }
    commissions = data.data;
    document.getElementById("page-info").textContent = `Page ${page} of ${pages}`;
    document.getElementById("prev").disabled = page === 1;
    document.getElementById("next").disabled = page === pages;
    renderCommissions(commissions);
    showMessage(listMessage, commissions.length ? "" : "No commissions found.");
  } catch (error) {
    commissions = [];
    renderCommissions([]);
    showMessage(listMessage, error.message, true);
  }
}

function renderCommissions(items) {
  commissionList.replaceChildren();

  items.forEach((commission) => {
    const card = document.createElement("article");
    card.className = "commission-card";

    const heading = document.createElement("h3");
    heading.textContent = commission.title;

    const client = document.createElement("p");
    client.textContent = `Client: ${commission.clientName}`;

    const type = document.createElement("p");
    type.textContent = `Build type: ${commission.buildType}`;

    const description = document.createElement("p");
    description.textContent = commission.description;

    const budget = document.createElement("p");
    budget.textContent = `Budget: ${commission.budget}`;

    const status = document.createElement("p");
    status.className = "status";
    status.textContent = `Status: ${commission.status || "Pending"}`;

    const actions = document.createElement("div");
    actions.className = "card-actions";

    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.className = "secondary";
    editButton.textContent = "Edit";
    editButton.addEventListener("click", () => startEditing(commission));

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "danger";
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", () => deleteCommission(commission.id));

    const details = document.createElement("p");
    details.className = "message";

    actions.append(
      editButton,
      button("Progress", () => showUpdates(commission.id, details)),
      button("Add update", () => addUpdate(commission.id, details)),
      button("In KZT", () => showConverted(commission.id, details)),
      deleteButton
    );
    card.append(heading, client, type, description, budget, status, actions, details);
    commissionList.append(card);
  });
}

function startEditing(commission) {
  editingId = commission.id;
  document.getElementById("title").value = commission.title || "";
  document.getElementById("clientId").value = commission.clientId;
  document.getElementById("status").value = commission.status;
  document.getElementById("buildType").value = commission.buildType || "";
  document.getElementById("description").value = commission.description || "";
  document.getElementById("budget").value = commission.budget ?? "";
  formTitle.textContent = "Edit commission";
  saveButton.textContent = "Save changes";
  cancelEditButton.hidden = false;
  showMessage(formMessage, `Editing commission #${editingId}`);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function resetForm() {
  form.reset();
  editingId = null;
  formTitle.textContent = "Create a commission";
  saveButton.textContent = "Add commission";
  cancelEditButton.hidden = true;
  showMessage(formMessage, "");
}

async function saveCommission(event) {
  event.preventDefault();
  const commission = getFormData();

  try {
    const isEditing = editingId !== null;
    const response = await fetch(
      isEditing ? `${API_URL}/${editingId}` : API_URL,
      {
        method: isEditing ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(commission)
      }
    );

    await readResponse(response);
    showMessage(formMessage, isEditing ? "Commission updated." : "Commission created.");
    resetForm();
    await loadCommissions();
  } catch (error) {
    showMessage(formMessage, error.message, true);
  }
}

async function deleteCommission(id) {
  if (!window.confirm("Delete this commission?")) return;

  try {
    const response = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    await readResponse(response);
    showMessage(listMessage, "Commission deleted.");
    await loadCommissions();
  } catch (error) {
    showMessage(listMessage, error.message, true);
  }
}

function button(label, onClick) {
  const element = document.createElement("button");
  element.type = "button";
  element.className = "secondary";
  element.textContent = label;
  element.addEventListener("click", onClick);
  return element;
}

const getJson = async (url, options) => readResponse(await fetch(url, options));
const postJson = (url, body) =>
  getJson(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });

async function showUpdates(id, element) {
  try {
    const updates = await getJson(`${API_URL}/${id}/updates`);
    element.replaceChildren(...updates.map((u) => {
      const line = document.createElement("div");
      line.textContent = `${u.progress}%: ${u.note}`;
      return line;
    }));
    if (!updates.length) element.textContent = "No updates yet.";
  } catch (error) {
    showMessage(element, error.message, true);
  }
}

async function addUpdate(id, element) {
  const note = window.prompt("What was done?");
  if (note === null) return;
  const progress = window.prompt("Progress (0-100)");
  if (progress === null) return;
  try {
    await postJson(`${API_URL}/${id}/updates`, { note, progress: progress.trim() ? Number(progress) : null });
    await showUpdates(id, element);
  } catch (error) {
    showMessage(element, error.message, true);
  }
}

async function showConverted(id, element) {
  try {
    const result = await getJson(`${API_URL}/${id}/budget?currency=KZT`);
    showMessage(element, `${result.amountUsd} USD = ${result.converted} KZT`);
  } catch (error) {
    showMessage(element, error.message, true);
  }
}

async function loadClients() {
  try {
    const clients = await getJson(`${BASE_URL}/clients`);
    document.getElementById("clientId").replaceChildren(
      new Option("Select a client", ""), ...clients.map((c) => new Option(c.name, c.id)));
  } catch (error) {
    showMessage(formMessage, error.message, true);
  }
}

document.getElementById("client-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const message = document.getElementById("client-message");
  try {
    await postJson(`${BASE_URL}/clients`, {
      name: document.getElementById("client-name").value,
      email: document.getElementById("client-email").value
    });
    event.target.reset();
    showMessage(message, "Client added.");
    await loadClients();
  } catch (error) {
    showMessage(message, error.message, true);
  }
});

document.getElementById("prev").addEventListener("click", () => { page--; loadCommissions(); });
document.getElementById("next").addEventListener("click", () => { page++; loadCommissions(); });

form.addEventListener("submit", saveCommission);
cancelEditButton.addEventListener("click", resetForm);
refreshButton.addEventListener("click", loadCommissions);

let searchTimeout;
searchInput.addEventListener("input", () => {
  clearTimeout(searchTimeout);
  searchTimeout = setTimeout(() => { page = 1; loadCommissions(); }, 250);
});

loadCommissions();