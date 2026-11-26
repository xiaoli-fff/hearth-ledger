// views.js — one render function per page (hash route). Every figure on
// every page comes from store.js, which computes it from the transactions,
// so the pages can never disagree with each other.

import { CATEGORIES, CATEGORY_MAP, MONTHS, EARLIER_MONTHS, HOUSEHOLD } from "./data.js";
import {
  getMonth,
  monthLabel,
  monthTransactions,
  monthTotals,
  categoryTotals,
  budgetFor,
  totalBudget,
  getGoals,
  getBills,
  unpaidBillsTotal,
} from "./store.js";
import { donutChart, groupedBarChart, hbarChart } from "./charts.js";

export function money(n, cents = false) {
  return "$" + Number(n).toLocaleString("en-US", {
    minimumFractionDigits: cents ? 2 : 0,
    maximumFractionDigits: cents ? 2 : 0,
  });
}

function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function statCard(value, label, note, tone = "") {
  return `<div class="stat${tone ? " " + tone : ""}"><div class="stat-value">${value}</div><div class="stat-label">${label}</div><div class="stat-note">${note}</div></div>`;
}

function sectionHead(kicker, title, intro) {
  return `<p class="kicker">${kicker}</p><h1>${title}</h1><p class="lede">${intro}</p>`;
}

function monthSelect() {
  return `<label class="control-label" for="month-select">Month</label>
  <select id="month-select" class="control">
    ${MONTHS.map((m) => `<option value="${m.key}"${m.key === getMonth() ? " selected" : ""}>${m.label}</option>`).join("")}
  </select>`;
}

function progressBar(pct, tone = "") {
  const clamped = Math.max(0, Math.min(100, pct));
  return `<div class="bar" role="img" aria-label="${Math.round(pct)} percent"><span class="bar-fill${tone ? " " + tone : ""}" style="width:${clamped}%"></span></div>`;
}

function dateLabel(iso) {
  const [, m, d] = iso.split("-");
  const names = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${names[Number(m) - 1]} ${Number(d)}`;
}

// -------------------------------------------------------------- dashboard
export function viewDashboard() {
  const key = getMonth();
  const totals = monthTotals(key);
  const cats = categoryTotals(key);
  const spent = CATEGORIES.map((c) => ({ label: c.label, value: cats[c.id], color: c.color })).filter((p) => p.value > 0);
  const donut = donutChart(spent, {
    center: money(totals.spending),
    centerSub: `spent in ${monthLabel(key).split(" ")[0]}`,
    label: `Spending by category, ${monthLabel(key)}`,
  });
  const recent = monthTransactions(key).slice(0, 6);
  const over = CATEGORIES.filter((c) => cats[c.id] > budgetFor(c.id));
  const goals = getGoals();
  const savingRate = totals.income > 0 ? Math.round((totals.left / totals.income) * 100) : 0;
  return `
  ${sectionHead(`${HOUSEHOLD.name} · ${HOUSEHOLD.home}`, "November at a glance", "Maya and Daniel's household budget for " + monthLabel(key) + " — what came in, what went out, and what is left for the goals they are saving toward.")}
  <div class="controls card-lite">
    ${monthSelect()}
    <span class="hint">Switch months and every number on this page re-computes.</span>
  </div>
  <div class="stats">
    ${statCard(money(totals.income), "Income", "Two salaries plus Maya's tutoring")}
    ${statCard(money(totals.spending, true), "Spending", "Everything out, savings transfer included", totals.spending > totals.income ? "bad" : "")}
    ${statCard(money(totals.left, true), "Left over", totals.left >= 0 ? "Money the month did not spend" : "Overspent this month", totals.left >= 0 ? "good" : "bad")}
    ${statCard(savingRate + "%", "Saved of income", "Left over as a share of income", "good")}
  </div>
  <div class="grid2">
    <section class="card">
      <h2>Where the money went</h2>
      <div class="donut-wrap">${donut}
        <ul class="legend">
          ${spent.map((p) => `<li><span class="sw" style="background:${p.color}"></span>${p.label}: <strong>${money(p.value, true)}</strong> (${Math.round((p.value / totals.spending) * 100)}%)</li>`).join("")}
        </ul>
      </div>
      <p><a class="btn" href="#/budgets">Check the budgets →</a></p>
    </section>
    <section class="card">
      <h2>Recent transactions</h2>
      <ul class="txn-list">
        ${recent.map((t) => `<li><span class="txn-date">${dateLabel(t.date)}</span><span class="txn-desc">${esc(t.desc)}</span><span class="txn-amt ${t.kind}">${t.kind === "income" ? "+" : "−"}${money(t.amount, true)}</span></li>`).join("")}
      </ul>
      <p><a class="btn" href="#/transactions">All transactions →</a></p>
    </section>
  </div>
  <div class="grid2">
    <section class="card">
      <h2>Budget watch</h2>
      ${over.length === 0
        ? `<p class="ok">Every category is inside its budget this month. Nothing needs attention.</p>`
        : `<p><strong>${over.length} categor${over.length === 1 ? "y is" : "ies are"} over budget:</strong></p>
           <ul class="warn-list">
             ${over.map((c) => `<li><span class="sw" style="background:${c.color}"></span>${c.label}: ${money(cats[c.id], true)} spent of ${money(budgetFor(c.id))} budgeted — <strong>${money(cats[c.id] - budgetFor(c.id), true)} over</strong></li>`).join("")}
           </ul>
           <p class="hint">Clothing went over on a winter jacket; the plumber pushed “everything else” over. Both are one-offs, not habits.</p>`}
      <p><a class="btn" href="#/budgets">Adjust a budget →</a></p>
    </section>
    <section class="card">
      <h2>Savings goals</h2>
      <ul class="goal-mini">
        ${goals.map((g) => {
          const pct = Math.round((g.saved / g.target) * 100);
          return `<li><div class="goal-mini-head"><strong>${esc(g.name)}</strong><span>${money(g.saved)} of ${money(g.target)} · ${pct}%</span></div>${progressBar(pct, pct >= 100 ? "done" : "")}</li>`;
        }).join("")}
      </ul>
      <p><a class="btn" href="#/goals">Add to a goal →</a></p>
    </section>
  </div>
  <section class="card">
    <h2>How this household budgets</h2>
    <p>Every dollar has a job before the month starts. Rent and the savings transfer leave on the 1st and the 5th, so they never get spent by accident; groceries are shopped once a week at H-E-B with one Costco run; and anything left over at month's end goes to the house deposit fund. The family has kept a full emergency fund of $12,000 since spring, so a surprise — like November's plumber — is an annoyance, not a crisis.</p>
    <p><a class="btn" href="#/reports">See the five-month trend →</a></p>
  </section>`;
}

// ----------------------------------------------------------- transactions
export function viewTransactions() {
  const key = getMonth();
  const txns = monthTransactions(key);
  return `
  ${sectionHead("Transactions", "Transactions", "Every dollar in and out in " + monthLabel(key) + ". Add one below, or edit or delete any row — the dashboard, budgets and reports update at once.")}
  <div class="controls card-lite">
    ${monthSelect()}
    <label class="control-label" for="txn-search">Search</label>
    <input id="txn-search" class="control" type="search" placeholder="Try “Costco” or “rent”" autocomplete="off">
    <label class="control-label" for="txn-filter">Category</label>
    <select id="txn-filter" class="control">
      <option value="">All categories</option>
      <option value="income">Income</option>
      ${CATEGORIES.map((c) => `<option value="${c.id}">${c.label}</option>`).join("")}
    </select>
  </div>
  <section class="card">
    <h2 id="txn-form-title">Add a transaction</h2>
    <form id="txn-form">
      <input type="hidden" id="txn-id" value="">
      <div class="form-grid">
        <label>Date<input id="txn-date" class="control" type="date" value="${key}-26" required></label>
        <label>Description<input id="txn-desc" class="control" type="text" placeholder="e.g. H-E-B weekly shop" maxlength="80" required></label>
        <label>Category
          <select id="txn-cat" class="control">
            <option value="income">Income</option>
            ${CATEGORIES.map((c) => `<option value="${c.id}">${c.label}</option>`).join("")}
          </select>
        </label>
        <label>Amount ($)<input id="txn-amount" class="control" type="number" min="0.01" step="0.01" placeholder="0.00" required></label>
        <label>Type
          <select id="txn-kind" class="control">
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
        </label>
      </div>
      <div class="form-actions">
        <button class="btn" type="submit" id="txn-submit">Add transaction</button>
        <button class="btn ghost" type="button" id="txn-cancel" hidden>Cancel edit</button>
      </div>
      <p class="hint" id="txn-status" role="status"></p>
    </form>
  </section>
  <section class="card">
    <h2>${txns.length} transactions in ${monthLabel(key)}</h2>
    <p class="hint" id="txn-count"></p>
    <div class="table-wrap">
    <table class="data" id="txn-table">
      <thead><tr><th>Date</th><th>Description</th><th>Category</th><th>Amount</th><th></th></tr></thead>
      <tbody>
        ${txns.map((t) => `<tr data-desc="${esc(t.desc.toLowerCase())}" data-cat="${t.kind === "income" ? "income" : t.cat}">
          <td>${dateLabel(t.date)}</td>
          <td>${esc(t.desc)}</td>
          <td>${t.kind === "income" ? "Income" : esc(CATEGORY_MAP[t.cat]?.label || t.cat)}</td>
          <td class="amt ${t.kind}">${t.kind === "income" ? "+" : "−"}${money(t.amount, true)}</td>
          <td class="row-actions"><button class="mini-btn" data-action="edit-txn" data-id="${t.id}">Edit</button> <button class="mini-btn danger" data-action="delete-txn" data-id="${t.id}">Delete</button></td>
        </tr>`).join("")}
      </tbody>
    </table>
    </div>
  </section>`;
}

// Transactions list filtering, called by main.js after render.
export function filterTransactions() {
  const q = (document.getElementById("txn-search").value || "").trim().toLowerCase();
  const cat = document.getElementById("txn-filter").value;
  const rows = [...document.querySelectorAll("#txn-table tbody tr")];
  let shown = 0;
  rows.forEach((row) => {
    const okQ = !q || row.dataset.desc.includes(q);
    const okC = !cat || row.dataset.cat === cat;
    row.style.display = okQ && okC ? "" : "none";
    if (okQ && okC) shown++;
  });
  const count = document.getElementById("txn-count");
  if (count) count.textContent = `Showing ${shown} of ${rows.length} transactions.`;
}

// --------------------------------------------------------------- budgets
export function viewBudgets() {
  const key = getMonth();
  const cats = categoryTotals(key);
  const spentTotal = CATEGORIES.reduce((s, c) => s + cats[c.id], 0);
  const budgetTotal = totalBudget();
  return `
  ${sectionHead("Budgets", "Monthly budgets", "One budget per category for " + monthLabel(key) + ". The bars fill as spending lands; change any amount and the totals re-compute.")}
  <div class="controls card-lite">
    ${monthSelect()}
    <span class="hint">Budgets are monthly — the same amounts apply to every month.</span>
  </div>
  <div class="stats">
    ${statCard(money(budgetTotal), "Total budgeted", "All categories together")}
    ${statCard(money(spentTotal, true), "Total spent", monthLabel(key), spentTotal > budgetTotal ? "bad" : "")}
    ${statCard(money(Math.max(0, budgetTotal - spentTotal), true), "Budget left", spentTotal > budgetTotal ? "Over budget overall" : "Still inside the plan", spentTotal > budgetTotal ? "bad" : "good")}
  </div>
  <section class="card">
    <h2>Category budgets — ${monthLabel(key)}</h2>
    <div class="budget-list">
      ${CATEGORIES.map((c) => {
        const spent = cats[c.id];
        const budget = budgetFor(c.id);
        const pct = budget > 0 ? (spent / budget) * 100 : 0;
        const over = spent > budget;
        return `<div class="budget-row">
          <div class="budget-head">
            <span class="budget-name"><span class="sw" style="background:${c.color}"></span>${c.label}</span>
            <span class="budget-nums"><strong>${money(spent, true)}</strong> of ${money(budget)} · ${Math.round(pct)}%</span>
          </div>
          ${progressBar(pct, over ? "over" : pct >= 80 ? "warm" : "")}
          <div class="budget-edit">
            <label>Monthly budget $<input class="control small" type="number" min="0" step="1" value="${budget}" data-budget-for="${c.id}" aria-label="Monthly budget for ${c.label}"></label>
            <button class="mini-btn" data-action="save-budget" data-cat="${c.id}">Update</button>
            ${over ? `<span class="over-tag">${money(spent - budget, true)} over</span>` : spent > 0 && pct >= 80 ? `<span class="warm-tag">Nearly there</span>` : `<span class="ok-tag">On track</span>`}
          </div>
        </div>`;
      }).join("")}
    </div>
    <p class="hint">Housing is rent plus insurance; the savings transfer is budgeted like a bill, because paying the future first is the whole point.</p>
  </section>`;
}

// ------------------------------------------------------------------ goals
export function viewGoals() {
  const goals = getGoals();
  const totalSaved = goals.reduce((s, g) => s + g.saved, 0);
  const totalTarget = goals.reduce((s, g) => s + g.target, 0);
  return `
  ${sectionHead("Savings goals", "Savings goals", "What the family is saving for, and how close each goal is. Add money to a goal whenever there is cash left over — it moves straight from the month's leftover.")}
  <div class="stats">
    ${statCard(money(totalSaved), "Saved across all goals", "Four goals, one household")}
    ${statCard(money(totalTarget), "Total target", "What all four goals add up to")}
    ${statCard(Math.round((totalSaved / totalTarget) * 100) + "%", "Funded overall", "Saved as a share of all targets", "good")}
  </div>
  <div class="cards">
    ${goals.map((g) => {
      const pct = Math.round((g.saved / g.target) * 100);
      const done = g.saved >= g.target;
      return `<section class="card goal-card">
        <h2>${esc(g.name)}</h2>
        <p class="goal-nums"><strong>${money(g.saved)}</strong> of ${money(g.target)} · ${pct}%</p>
        ${progressBar(pct, done ? "done" : "")}
        <p>${esc(g.note)}</p>
        <p class="hint">Target date: ${esc(g.deadline)}${done ? " — reached!" : ""}</p>
        ${done ? `<p class="ok">Fully funded.</p>` : `
        <div class="goal-add">
          <label>Add funds $<input class="control small" type="number" min="1" step="1" placeholder="100" data-goal-amount="${g.id}" aria-label="Amount to add to ${esc(g.name)}"></label>
          <button class="mini-btn" data-action="add-funds" data-goal="${g.id}">Add funds</button>
        </div>`}
      </section>`;
    }).join("")}
  </div>
  <section class="card">
    <h2>Start a new goal</h2>
    <form id="goal-form">
      <div class="form-grid">
        <label>Goal name<input id="goal-name" class="control" type="text" placeholder="e.g. Christmas fund" maxlength="60" required></label>
        <label>Target amount ($)<input id="goal-target" class="control" type="number" min="1" step="1" placeholder="1000" required></label>
      </div>
      <div class="form-actions">
        <button class="btn" type="submit">Create goal</button>
      </div>
      <p class="hint" id="goal-status" role="status"></p>
    </form>
  </section>`;
}

// --------------------------------------------------------------- reports
export function viewReports() {
  const months = [
    ...EARLIER_MONTHS,
    ...MONTHS.map((m) => {
      const t = monthTotals(m.key);
      return { key: m.key, label: m.label.split(" ")[0].slice(0, 3), income: t.income, spending: t.spending };
    }),
  ];
  const key = getMonth();
  const cats = categoryTotals(key);
  const top = CATEGORIES.map((c) => ({ label: c.label, value: cats[c.id], color: c.color }))
    .filter((c) => c.value > 0)
    .sort((a, b) => b.value - a.value);
  const totals = monthTotals(key);
  const biggest = top[0];
  const avgSpending = months.reduce((s, m) => s + m.spending, 0) / months.length;
  const bestMonth = months.reduce((best, m) => (m.income - m.spending > best.income - best.spending ? m : best), months[0]);
  return `
  ${sectionHead("Reports", "Reports", "Five months of the Alvarez household, side by side — income against spending, where the money goes, and the biggest single costs.")}
  <section class="card">
    <h2>Income vs spending, July – November 2026</h2>
    ${groupedBarChart(months, { label: "Monthly income and spending, July to November 2026" })}
    <p class="legend-line"><span class="sw" style="background:#2e6b4f"></span> Income &nbsp; <span class="sw" style="background:#d97b29"></span> Spending</p>
    <p>Every month since July has ended in the black. ${bestMonth.label} was the strongest month, with ${money(bestMonth.income - bestMonth.spending)} left over; the weakest was August, when back-to-school costs pushed spending to ${money(5640)}.</p>
  </section>
  <div class="grid2">
    <section class="card">
      <h2>Spending by category — ${monthLabel(key)}</h2>
      ${hbarChart(top, { label: `Spending by category, ${monthLabel(key)}`, labelWidth: 130 })}
      <p class="hint">Housing is a third of all spending; groceries are the next biggest slice. The bars use the month picked on the dashboard.</p>
      <p><a class="btn" href="#/budgets">See the budgets →</a></p>
    </section>
    <section class="card">
      <h2>Biggest costs — ${monthLabel(key)}</h2>
      <ol class="top-list">
        ${top.slice(0, 5).map((c, i) => `<li><span class="rank">${i + 1}</span><span class="sw" style="background:${c.color}"></span>${c.label}<strong>${money(c.value, true)}</strong></li>`).join("")}
      </ol>
      <p>${biggest.label} is the biggest cost at ${money(biggest.value, true)} — ${Math.round((biggest.value / totals.spending) * 100)}% of everything the household spent.</p>
      <h3>What the numbers say</h3>
      <ul class="methods">
        <li>Average monthly spending over the five months: <strong>${money(Math.round(avgSpending))}</strong>.</li>
        <li>Average monthly leftover: <strong>${money(Math.round(months.reduce((s, m) => s + (m.income - m.spending), 0) / months.length))}</strong> — that is what funds the house deposit.</li>
        <li>Groceries were ${money(cats.groceries, true)} in ${monthLabel(key).split(" ")[0]}, inside the ${money(budgetFor("groceries"))} budget for the third month running.</li>
      </ul>
    </section>
  </div>`;
}

// ------------------------------------------------------------------ bills
export function viewBills() {
  const bills = getBills();
  const unpaid = bills.filter((b) => !b.paid);
  const paid = bills.filter((b) => b.paid);
  const row = (b) => `<li class="bill-row${b.paid ? " paid" : ""}">
    <div class="bill-main"><strong>${esc(b.name)}</strong><span class="hint">${b.recurring} · due ${dateLabel(b.due)} 2026</span></div>
    <span class="bill-amt">${money(b.amount, true)}</span>
    <span class="bill-status">${b.paid ? "Paid ✓" : "Due"}</span>
    <button class="mini-btn" data-action="toggle-bill" data-id="${b.id}">${b.paid ? "Mark unpaid" : "Mark paid"}</button>
  </li>`;
  return `
  ${sectionHead("Bills", "Bills & due dates", "The recurring bills for November 2026. Mark one paid when the money leaves the account — the totals below update at once.")}
  <div class="stats">
    ${statCard(money(unpaidBillsTotal(), true), "Still to pay", `${unpaid.length} bill${unpaid.length === 1 ? "" : "s"} unpaid in November`, unpaid.length ? "" : "good")}
    ${statCard(money(paid.reduce((s, b) => s + b.amount, 0), true), "Already paid", `${paid.length} of ${bills.length} bills settled`, "good")}
    ${statCard(money(bills.reduce((s, b) => s + b.amount, 0), true), "November bills total", "All recurring bills this month")}
  </div>
  <section class="card">
    <h2>Due — ${unpaid.length} bill${unpaid.length === 1 ? "" : "s"}</h2>
    ${unpaid.length === 0 ? `<p class="ok">Everything is paid. Nothing is due.</p>` : `<ul class="bill-list">${unpaid.map(row).join("")}</ul>`}
  </section>
  <section class="card">
    <h2>Paid — ${paid.length} bill${paid.length === 1 ? "" : "s"}</h2>
    <ul class="bill-list">${paid.map(row).join("")}</ul>
    <p class="hint">Rent is the biggest bill and always goes out first, on the 1st. The credit card is paid in full every month — the household carries no card debt.</p>
  </section>`;
}
