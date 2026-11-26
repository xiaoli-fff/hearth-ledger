// main.js — router and control wiring for Hearth Ledger.
// Routes are hash-based so every page works from static files:
//   #/              dashboard (month summary, charts, recent activity)
//   #/transactions  filterable list, add/edit/delete
//   #/budgets       per-category budgets with progress bars
//   #/goals         savings goals with progress and add-funds
//   #/reports       five-month trend, category breakdown, biggest costs
//   #/bills         recurring bills with due dates, mark paid
// An unknown route falls back to the dashboard.

import {
  viewDashboard,
  viewTransactions,
  filterTransactions,
  viewBudgets,
  viewGoals,
  viewReports,
  viewBills,
} from "./views.js";
import {
  setMonth,
  addTransaction,
  updateTransaction,
  deleteTransaction,
  getTransaction,
  setBudget,
  addToGoal,
  addGoal,
  toggleBillPaid,
  resetState,
} from "./store.js";

const ROUTES = {
  "": viewDashboard,
  transactions: viewTransactions,
  budgets: viewBudgets,
  goals: viewGoals,
  reports: viewReports,
  bills: viewBills,
};

const NAV = ["", "transactions", "budgets", "goals", "reports", "bills"];
const NAV_LABELS = {
  "": "Dashboard",
  transactions: "Transactions",
  budgets: "Budgets",
  goals: "Goals",
  reports: "Reports",
  bills: "Bills",
};

function currentRoute() {
  const hash = window.location.hash || "#/";
  const path = hash.replace(/^#\/?/, "").split("?")[0];
  return ROUTES[path] ? path : "";
}

function renderNav(route) {
  const nav = document.getElementById("main-nav");
  nav.innerHTML = NAV.map(
    (r) =>
      `<a href="#/${r}" class="${r === route ? "active" : ""}"${r === route ? ' aria-current="page"' : ""}>${NAV_LABELS[r]}</a>`,
  ).join("");
}

// Fill the transaction form with an existing row so it can be edited.
function startEdit(id) {
  const t = getTransaction(id);
  if (!t) return;
  document.getElementById("txn-id").value = t.id;
  document.getElementById("txn-date").value = t.date;
  document.getElementById("txn-desc").value = t.desc;
  document.getElementById("txn-cat").value = t.kind === "income" ? "income" : t.cat;
  document.getElementById("txn-amount").value = t.amount;
  document.getElementById("txn-kind").value = t.kind;
  document.getElementById("txn-form-title").textContent = "Edit transaction";
  document.getElementById("txn-submit").textContent = "Save changes";
  document.getElementById("txn-cancel").hidden = false;
  document.getElementById("txn-form").scrollIntoView({ behavior: "smooth", block: "center" });
  document.getElementById("txn-desc").focus();
}

function cancelEdit() {
  document.getElementById("txn-id").value = "";
  document.getElementById("txn-form").reset();
  document.getElementById("txn-form-title").textContent = "Add a transaction";
  document.getElementById("txn-submit").textContent = "Add transaction";
  document.getElementById("txn-cancel").hidden = true;
  document.getElementById("txn-status").textContent = "";
}

function wireControls(route) {
  const monthSelect = document.getElementById("month-select");
  if (monthSelect) {
    monthSelect.addEventListener("change", () => {
      setMonth(monthSelect.value);
      render();
    });
  }

  if (route === "transactions") {
    filterTransactions();
    document.getElementById("txn-search").addEventListener("input", filterTransactions);
    document.getElementById("txn-filter").addEventListener("change", filterTransactions);
    document.getElementById("txn-cancel").addEventListener("click", cancelEdit);
    document.getElementById("txn-form").addEventListener("submit", (event) => {
      event.preventDefault();
      const id = document.getElementById("txn-id").value;
      const kind = document.getElementById("txn-kind").value;
      const cat = document.getElementById("txn-cat").value;
      const amount = Math.round(Number(document.getElementById("txn-amount").value) * 100) / 100;
      const date = document.getElementById("txn-date").value;
      const desc = document.getElementById("txn-desc").value.trim();
      const status = document.getElementById("txn-status");
      if (!date || !desc || !(amount > 0)) {
        status.textContent = "Fill in a date, a description and an amount above $0.";
        return;
      }
      const patch = { date, desc, cat: kind === "income" ? "income" : cat, amount, kind };
      if (id) {
        updateTransaction(id, patch);
        status.textContent = `Saved “${desc}”.`;
      } else {
        addTransaction(patch);
        status.textContent = `Added “${desc}” — $${amount.toFixed(2)}.`;
      }
      render();
      document.getElementById("txn-status").textContent = status.textContent;
      document.getElementById("txn-status").scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }

  if (route === "goals") {
    document.getElementById("goal-form").addEventListener("submit", (event) => {
      event.preventDefault();
      const name = document.getElementById("goal-name").value.trim();
      const target = document.getElementById("goal-target").value;
      if (!name || !(Number(target) > 0)) {
        document.getElementById("goal-status").textContent = "Give the goal a name and a target above $0.";
        return;
      }
      addGoal(name, target);
      render();
      document.getElementById("goal-status").textContent = `Created “${name}”.`;
    });
  }
}

// Click delegation for the small action buttons on every page. Attached
// once, here at module level: render() replaces #app's contents but not
// #app itself, so one listener serves the whole session.
document.getElementById("app").addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const action = button.dataset.action;
  if (action === "edit-txn") startEdit(button.dataset.id);
  if (action === "delete-txn") {
    const row = getTransaction(button.dataset.id);
    if (row && window.confirm(`Delete “${row.desc}” (${row.amount.toFixed(2)})?`)) {
      deleteTransaction(button.dataset.id);
      render();
    }
  }
  if (action === "save-budget") {
    const input = document.querySelector(`[data-budget-for="${button.dataset.cat}"]`);
    if (!input) return;
    const value = setBudget(button.dataset.cat, input.value);
    input.value = value;
    render();
  }
  if (action === "add-funds") {
    const input = document.querySelector(`[data-goal-amount="${button.dataset.goal}"]`);
    if (!input || !(Number(input.value) > 0)) return;
    addToGoal(button.dataset.goal, input.value);
    render();
  }
  if (action === "toggle-bill") {
    toggleBillPaid(button.dataset.id);
    render();
  }
});

function render() {
  const route = currentRoute();
  document.getElementById("app").innerHTML = ROUTES[route]();
  renderNav(route);
  wireControls(route);
  document.title =
    route === ""
      ? "Hearth Ledger — the Alvarez household budget"
      : `Hearth Ledger — ${NAV_LABELS[route]}`;
  window.scrollTo(0, 0);
}

document.getElementById("reset-data").addEventListener("click", () => {
  if (window.confirm("Reset Hearth Ledger to the Alvarez family's original November data? Your changes will be lost.")) {
    resetState();
    render();
  }
});

window.addEventListener("hashchange", render);
render();
