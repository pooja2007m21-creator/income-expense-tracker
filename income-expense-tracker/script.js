// ===== 1. Select the elements we need from the page =====
const form = document.getElementById("transaction-form");
const list = document.getElementById("transaction-list");
const emptyMessage = document.getElementById("empty-message");
const filterType = document.getElementById("filter-type");
const filterCategory = document.getElementById("filter-category");
const themeToggle = document.getElementById("theme-toggle");
const exportBtn = document.getElementById("export-btn");

// ===== 2. App data =====
// Load saved transactions, or start with an empty array if nothing is saved.
let transactions = loadTransactions();

// ===== 3. localStorage helpers =====
function loadTransactions() {
  const saved = localStorage.getItem("transactions");
  return saved ? JSON.parse(saved) : [];
}

function saveTransactions() {
  localStorage.setItem("transactions", JSON.stringify(transactions));
}

// ===== 4. Formatting helpers =====
// Formats a number like 5000 as ₹5,000.00 (Indian style).
const formatMoney = (number) =>
  "₹" + number.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

// ===== 5. Summary calculations =====
function updateSummary() {
  // reduce() adds up the amounts of all transactions that match the type.
  const sumOf = (type) =>
    transactions.filter((t) => t.type === type).reduce((total, t) => total + t.amount, 0);

  const totalIncome = sumOf("income");
  const totalExpense = sumOf("expense");
  const balance = totalIncome - totalExpense;

  document.getElementById("total-income").textContent = formatMoney(totalIncome);
  document.getElementById("total-expense").textContent = formatMoney(totalExpense);
  const balanceEl = document.getElementById("balance");
  balanceEl.textContent = formatMoney(balance);
  balanceEl.classList.toggle("negative", balance < 0);
}

// ===== 6. Show the transaction list =====
function renderTransactions() {
  // The filters only change what we SHOW. The transactions array stays the same.
  const visible = transactions.filter(({ type, category }) =>
    (filterType.value === "all" || type === filterType.value) &&
    (filterCategory.value === "all" || category === filterCategory.value)
  );

  list.innerHTML = visible
    .map(({ id, description, amount, type, category, date }) => `
      <li class="transaction ${type}">
        <div>
          <p class="t-desc">${escapeHtml(description)}<span class="badge">${type}</span></p>
          <p class="t-meta">${category} • ${date}</p>
        </div>
        <p class="t-amount">${type === "income" ? "+" : "-"}${formatMoney(amount)}</p>
        <button class="delete-btn" data-id="${id}" aria-label="Delete ${escapeHtml(description)}">Delete</button>
      </li>`)
    .join("");

  // Show the friendly message only when there is nothing to display.
  emptyMessage.hidden = visible.length > 0;
  emptyMessage.textContent = transactions.length === 0
    ? "No transactions yet. Start by adding your first income or expense!"
    : "No transactions match this filter.";
}

// Stops user text from being treated as HTML (a basic safety step).
function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

// Refresh everything on the screen.
function updateUI() {
  updateSummary();
  renderTransactions();
}

// ===== 7. Validation =====
function showError(field, message) {
  document.getElementById(`${field}-error`).textContent = message;
  document.getElementById(field).classList.toggle("invalid", message !== "");
}

function validateForm({ description, amount, type, category, date }) {
  const errors = {
    description: description === "" ? "Please enter a description." : "",
    amount: amount === "" ? "Please enter an amount."
      : Number(amount) <= 0 ? "Amount must be greater than zero." : "",
    type: type === "" ? "Please select a transaction type." : "",
    category: category === "" ? "Please select a category." : "",
    date: date === "" ? "Please select a date." : "",
  };
  // Show (or clear) the message for every field.
  Object.entries(errors).forEach(([field, message]) => showError(field, message));
  // The form is valid only if every message is empty.
  return Object.values(errors).every((message) => message === "");
}

// ===== 8. Add a transaction =====
form.addEventListener("submit", (event) => {
  event.preventDefault(); // stop the page from reloading

  const values = {
    description: document.getElementById("description").value.trim(),
    amount: document.getElementById("amount").value,
    type: document.getElementById("type").value,
    category: document.getElementById("category").value,
    date: document.getElementById("date").value,
  };

  if (!validateForm(values)) return;

  const newTransaction = {
    id: Date.now(), // current time in milliseconds = unique ID
    ...values,
    amount: Number(values.amount),
  };

  transactions.push(newTransaction);
  saveTransactions();
  updateUI();
  form.reset();
});

// ===== 9. Delete a transaction =====
// One listener on the list handles all delete buttons (event delegation).
list.addEventListener("click", (event) => {
  if (!event.target.classList.contains("delete-btn")) return;
  const id = Number(event.target.dataset.id);
  transactions = transactions.filter((t) => t.id !== id);
  saveTransactions();
  updateUI();
});

// ===== 10. Filters =====
filterType.addEventListener("change", renderTransactions);
filterCategory.addEventListener("change", renderTransactions);

// ===== 11. Dark / light mode (bonus) =====
function applyTheme(theme) {
  document.body.classList.toggle("dark", theme === "dark");
  themeToggle.textContent = theme === "dark" ? "Light mode" : "Dark mode";
  themeToggle.setAttribute("aria-pressed", theme === "dark");
}

themeToggle.addEventListener("click", () => {
  const newTheme = document.body.classList.contains("dark") ? "light" : "dark";
  localStorage.setItem("theme", newTheme);
  applyTheme(newTheme);
});

// ===== 12. Export to CSV (bonus) =====
exportBtn.addEventListener("click", () => {
  if (transactions.length === 0) {
    alert("There are no transactions to export yet.");
    return;
  }
  const header = "Description,Amount,Type,Category,Date";
  const rows = transactions.map(({ description, amount, type, category, date }) =>
    `"${description.replace(/"/g, '""')}",${amount},${type},${category},${date}`);
  const csv = [header, ...rows].join("\n");

  // Create a temporary link so the browser downloads the text as a file.
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
  link.download = "transactions.csv";
  link.click();
  URL.revokeObjectURL(link.href);
});

// ===== 13. Start the app =====
applyTheme(localStorage.getItem("theme") || "light");
document.getElementById("date").valueAsDate = null;
updateUI();
