const form = document.querySelector("#item-form");
const input = document.querySelector("#item-input");
const list = document.querySelector("#item-list");
const status = document.querySelector("#list-status");

let nextId = 1;
const items = [];

function renderItems() {
  list.replaceChildren();

  if (items.length === 0) {
    status.textContent = "Your list is empty. Add your first item above.";
    return;
  }

  const completedCount = items.filter((item) => item.completed).length;
  status.textContent = `${completedCount} of ${items.length} items completed.`;

  for (const item of items) {
    const row = document.createElement("li");
    row.className = "list-item";
    row.dataset.itemId = String(item.id);

    const label = document.createElement("label");
    label.className = "item-label";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = item.completed;
    checkbox.setAttribute("aria-label", `Mark ${item.name} as complete`);

    const name = document.createElement("span");
    name.textContent = item.name;
    if (item.completed) name.classList.add("completed");

    checkbox.addEventListener("change", () => {
      item.completed = checkbox.checked;
      renderItems();
    });

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.className = "remove-button";
    removeButton.textContent = "Remove";
    removeButton.setAttribute("aria-label", `Remove ${item.name}`);

    removeButton.addEventListener("click", () => {
      const index = items.findIndex((entry) => entry.id === item.id);
      if (index !== -1) items.splice(index, 1);
      renderItems();
    });

    label.append(checkbox, name);
    row.append(label, removeButton);
    list.append(row);
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = input.value.trim();

  if (!name) {
    input.focus();
    return;
  }

  items.push({ id: nextId++, name, completed: false });
  input.value = "";
  input.focus();
  renderItems();
});

renderItems();
