// The client communicates with the Express server through fetch().
const API_URL = "http://localhost:3000/api/commissions";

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
        const query = new URLSearchParams({ limit: "100" });
    

    const response = await fetch(`${API_URL}?${query.toString()}`);
    const data = await readResponse(response);
    commissions = data.data;
    const term = searchInput.value.trim().toLowerCase();
    commissions = commissions.filter((c) => c.title.toLowerCase().includes(term));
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

    const kztButton = document.createElement("button");
    kztButton.type = "button";
    kztButton.textContent = "In KZT";
    kztButton.addEventListener("click", async () => {
      try {
        const result = await readResponse(await fetch(`${API_URL}/${commission.id}/budget`));
        budget.textContent = `Budget: ${result.usd} USD = ${result.kzt} KZT`;
      } catch (error) {
        showMessage(listMessage, error.message, true);
      }
    });

    actions.append(editButton, deleteButton, kztButton);
    card.append(heading, client, type, description, budget, status, actions);
    commissionList.append(card);
  });
}

function startEditing(commission) {
  editingId = commission.id;
  document.getElementById("title").value = commission.title || "";
  document.getElementById("clientId").value = commission.clientId;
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

form.addEventListener("submit", saveCommission);
cancelEditButton.addEventListener("click", resetForm);
refreshButton.addEventListener("click", loadCommissions);

let searchTimeout;
searchInput.addEventListener("input", () => {
  clearTimeout(searchTimeout);
  searchTimeout = setTimeout(loadCommissions, 250);
});

loadCommissions();