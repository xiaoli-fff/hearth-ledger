// store.js — the household's books: loads the seed data, keeps every
// change in localStorage, and answers every "how much?" question the
// pages ask. Views never touch localStorage directly; they ask the store.

import { CATEGORIES, SEED_TRANSACTIONS, SEED_GOALS, SEED_BILLS, MONTHS } from "./data.js";

const STORAGE_KEY = "hearth-ledger-v1";

function freshState() {
  return {
    transactions: SEED_TRANSACTIONS.map((t) => ({ ...t })),
    budgets: Object.fromEntries(CATEGORIES.map((c) => [c.id, c.budget])),
    goals: SEED_GOALS.map((g) => ({ ...g })),
    bills: SEED_BILLS.map((b) => ({ ...b })),
  };
}

function loadState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return freshState();
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed.transactions) || !Array.isArray(parsed.goals) || !Array.isArray(parsed.bills)) {
      return freshState();
    }
    return parsed;
  } catch {
    return freshState();
  }
}

let state = loadState();
let currentMonth = "2026-11";

export function saveState() {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage full or unavailable: the site still works for this visit.
  }
}

export function resetState() {
  state = freshState();
  saveState();
}

export function getMonth() {
  return currentMonth;
}

export function setMonth(key) {
  if (MONTHS.some((m) => m.key === key)) currentMonth = key;
}

export function monthLabel(key) {
  const found = MONTHS.find((m) => m.key === key);
  return found ? found.label : key;
}

export function monthTransactions(key) {
  return state.transactions
    .filter((t) => t.date.startsWith(key))
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.id < b.id ? 1 : -1));
}

export function monthTotals(key) {
  let income = 0;
  let spending = 0;
  for (const t of state.transactions) {
    if (!t.date.startsWith(key)) continue;
    if (t.kind === "income") income += t.amount;
    else spending += t.amount;
  }
  return { income, spending, left: income - spending };
}

export function categoryTotals(key) {
  const totals = Object.fromEntries(CATEGORIES.map((c) => [c.id, 0]));
  for (const t of state.transactions) {
    if (t.kind !== "expense" || !t.date.startsWith(key)) continue;
    if (totals[t.cat] !== undefined) totals[t.cat] += t.amount;
  }
  return totals;
}

export function budgetFor(catId) {
  return state.budgets[catId] ?? 0;
}

export function setBudget(catId, amount) {
  const value = Math.max(0, Math.round(Number(amount) || 0));
  state.budgets[catId] = value;
  saveState();
  return value;
}

export function totalBudget() {
  return CATEGORIES.reduce((sum, c) => sum + budgetFor(c.id), 0);
}

export function addTransaction(tx) {
  const id = `u-${Date.now().toString(36)}-${Math.floor(Math.random() * 1000)}`;
  const row = { id, ...tx };
  state.transactions.push(row);
  saveState();
  return row;
}

export function updateTransaction(id, patch) {
  const row = state.transactions.find((t) => t.id === id);
  if (!row) return false;
  Object.assign(row, patch);
  saveState();
  return true;
}

export function deleteTransaction(id) {
  const before = state.transactions.length;
  state.transactions = state.transactions.filter((t) => t.id !== id);
  if (state.transactions.length !== before) saveState();
  return state.transactions.length !== before;
}

export function getTransaction(id) {
  return state.transactions.find((t) => t.id === id) || null;
}

export function getGoals() {
  return state.goals;
}

export function addToGoal(id, amount) {
  const goal = state.goals.find((g) => g.id === id);
  if (!goal) return false;
  const value = Math.max(0, Math.round(Number(amount) || 0) * 100) / 100;
  if (value <= 0) return false;
  goal.saved = Math.round((goal.saved + value) * 100) / 100;
  saveState();
  return true;
}

export function addGoal(name, target) {
  const goalTarget = Math.max(1, Math.round(Number(target) || 0));
  const goal = {
    id: `g-${Date.now().toString(36)}`,
    name: String(name).slice(0, 60),
    saved: 0,
    target: goalTarget,
    deadline: "Not set yet",
    note: "A new goal — add funds whenever there is money left over.",
  };
  state.goals.push(goal);
  saveState();
  return goal;
}

export function getBills() {
  return state.bills;
}

export function toggleBillPaid(id) {
  const bill = state.bills.find((b) => b.id === id);
  if (!bill) return false;
  bill.paid = !bill.paid;
  saveState();
  return true;
}

export function unpaidBillsTotal() {
  return state.bills.filter((b) => !b.paid).reduce((sum, b) => sum + b.amount, 0);
}
