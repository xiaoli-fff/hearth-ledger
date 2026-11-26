// data.js — seed data for Hearth Ledger, the Alvarez household budget.
// Every figure is invented for this fictional household and is kept
// coherent: category totals are computed from the transactions below,
// so the dashboard, budgets and reports always agree with each other.

export const HOUSEHOLD = {
  name: "The Alvarez Family",
  members: "Maya & Daniel Alvarez, with Sofia (9) and Leo (6)",
  home: "Austin, Texas",
  currency: "USD",
  note: "Maya teaches fourth grade; Daniel is a licensed electrician. They track every dollar in one place so they can save for a house deposit.",
};

export const MONTHS = [
  { key: "2026-09", label: "September 2026" },
  { key: "2026-10", label: "October 2026" },
  { key: "2026-11", label: "November 2026" },
];

// Monthly totals for months with no transaction detail (trend chart only).
export const EARLIER_MONTHS = [
  { key: "2026-07", label: "Jul", income: 8640, spending: 5120 },
  { key: "2026-08", label: "Aug", income: 8780, spending: 5640 },
];

export const CATEGORIES = [
  { id: "housing", label: "Housing", color: "#2e6b4f", budget: 1950 },
  { id: "groceries", label: "Groceries", color: "#d97b29", budget: 800 },
  { id: "utilities", label: "Utilities", color: "#3a7ca5", budget: 320 },
  { id: "transport", label: "Transport", color: "#7a5ea3", budget: 260 },
  { id: "dining", label: "Dining out", color: "#c94f5e", budget: 200 },
  { id: "kids", label: "Kids & school", color: "#2a9d8f", budget: 300 },
  { id: "health", label: "Health", color: "#b56576", budget: 200 },
  { id: "entertainment", label: "Entertainment", color: "#c99a2e", budget: 120 },
  { id: "clothing", label: "Clothing", color: "#8a6d3b", budget: 150 },
  { id: "savings", label: "Savings transfer", color: "#1f4d3a", budget: 1200 },
  { id: "misc", label: "Everything else", color: "#8a8f9e", budget: 200 },
];

export const CATEGORY_MAP = Object.fromEntries(CATEGORIES.map((c) => [c.id, c]));

// Transactions: id, date (ISO), description, category, amount, kind.
// November is the current month and the most detailed; September and
// October carry a full month each so the month switcher re-computes.
export const SEED_TRANSACTIONS = [
  // ---- November 2026: income ----
  { id: "t-n01", date: "2026-11-01", desc: "Maya's salary — Austin ISD", cat: "income", amount: 3900, kind: "income" },
  { id: "t-n02", date: "2026-11-01", desc: "Daniel's salary — Bright Spark Electric", cat: "income", amount: 4600, kind: "income" },
  { id: "t-n03", date: "2026-11-14", desc: "Tutoring — two Saturday sessions", cat: "income", amount: 320, kind: "income" },
  // ---- November 2026: housing ----
  { id: "t-n04", date: "2026-11-01", desc: "Rent — Maple Court Apartments", cat: "housing", amount: 1850, kind: "expense" },
  { id: "t-n05", date: "2026-11-03", desc: "Renter's insurance — State Farm", cat: "housing", amount: 96, kind: "expense" },
  // ---- November 2026: groceries ----
  { id: "t-n06", date: "2026-11-02", desc: "H-E-B weekly shop", cat: "groceries", amount: 142.6, kind: "expense" },
  { id: "t-n07", date: "2026-11-07", desc: "Costco bulk shop", cat: "groceries", amount: 186.4, kind: "expense" },
  { id: "t-n08", date: "2026-11-11", desc: "H-E-B weekly shop", cat: "groceries", amount: 98.25, kind: "expense" },
  { id: "t-n09", date: "2026-11-15", desc: "Trader Joe's", cat: "groceries", amount: 74.8, kind: "expense" },
  { id: "t-n10", date: "2026-11-21", desc: "Costco bulk shop", cat: "groceries", amount: 132.15, kind: "expense" },
  { id: "t-n11", date: "2026-11-22", desc: "Farmers market — vegetables & eggs", cat: "groceries", amount: 36.5, kind: "expense" },
  { id: "t-n12", date: "2026-11-25", desc: "H-E-B weekly shop", cat: "groceries", amount: 88.9, kind: "expense" },
  // ---- November 2026: utilities ----
  { id: "t-n13", date: "2026-11-05", desc: "Electric — Austin Energy", cat: "utilities", amount: 118.4, kind: "expense" },
  { id: "t-n14", date: "2026-11-08", desc: "Water — City of Austin", cat: "utilities", amount: 64.2, kind: "expense" },
  { id: "t-n15", date: "2026-11-10", desc: "Internet — Spectrum", cat: "utilities", amount: 79, kind: "expense" },
  { id: "t-n16", date: "2026-11-18", desc: "Natural gas — Texas Gas Service", cat: "utilities", amount: 52.75, kind: "expense" },
  // ---- November 2026: transport ----
  { id: "t-n17", date: "2026-11-01", desc: "Bus pass — CapMetro monthly", cat: "transport", amount: 68, kind: "expense" },
  { id: "t-n18", date: "2026-11-04", desc: "Gas — Shell", cat: "transport", amount: 46.2, kind: "expense" },
  { id: "t-n19", date: "2026-11-12", desc: "Gas — H-E-B Fuel", cat: "transport", amount: 41.8, kind: "expense" },
  { id: "t-n20", date: "2026-11-14", desc: "Downtown parking", cat: "transport", amount: 12, kind: "expense" },
  { id: "t-n21", date: "2026-11-19", desc: "Gas — Shell", cat: "transport", amount: 44.5, kind: "expense" },
  { id: "t-n22", date: "2026-11-23", desc: "Car wash", cat: "transport", amount: 18, kind: "expense" },
  // ---- November 2026: dining out ----
  { id: "t-n23", date: "2026-11-06", desc: "Taco truck — Friday dinner", cat: "dining", amount: 28.4, kind: "expense" },
  { id: "t-n24", date: "2026-11-09", desc: "Coffee — Houndstooth", cat: "dining", amount: 6.4, kind: "expense" },
  { id: "t-n25", date: "2026-11-13", desc: "Pizza night — Home Slice", cat: "dining", amount: 42.75, kind: "expense" },
  { id: "t-n26", date: "2026-11-17", desc: "Lunch — food truck by the school", cat: "dining", amount: 18.9, kind: "expense" },
  { id: "t-n27", date: "2026-11-20", desc: "Sushi — Uchi takeout", cat: "dining", amount: 58.2, kind: "expense" },
  // ---- November 2026: kids & school ----
  { id: "t-n28", date: "2026-11-03", desc: "School lunches — Sofia & Leo", cat: "kids", amount: 120, kind: "expense" },
  { id: "t-n29", date: "2026-11-10", desc: "Soccer fees — Leo's team", cat: "kids", amount: 85, kind: "expense" },
  { id: "t-n30", date: "2026-11-15", desc: "Workbooks — Sofia's reading set", cat: "kids", amount: 42.3, kind: "expense" },
  { id: "t-n31", date: "2026-11-21", desc: "Field trip — science museum", cat: "kids", amount: 38, kind: "expense" },
  // ---- November 2026: health ----
  { id: "t-n32", date: "2026-11-01", desc: "Gym — Anytime Fitness", cat: "health", amount: 48, kind: "expense" },
  { id: "t-n33", date: "2026-11-07", desc: "Pharmacy — CVS", cat: "health", amount: 34.8, kind: "expense" },
  { id: "t-n34", date: "2026-11-12", desc: "Dentist copay — Sofia's checkup", cat: "health", amount: 75, kind: "expense" },
  // ---- November 2026: entertainment ----
  { id: "t-n35", date: "2026-11-02", desc: "Streaming — StreamFlix", cat: "entertainment", amount: 15.99, kind: "expense" },
  { id: "t-n36", date: "2026-11-14", desc: "Movie night — Alamo Drafthouse", cat: "entertainment", amount: 36.5, kind: "expense" },
  { id: "t-n37", date: "2026-11-22", desc: "Board game — Catan for family night", cat: "entertainment", amount: 28, kind: "expense" },
  // ---- November 2026: clothing ----
  { id: "t-n38", date: "2026-11-16", desc: "Kids' shoes — Leo outgrew his", cat: "clothing", amount: 64.99, kind: "expense" },
  { id: "t-n39", date: "2026-11-24", desc: "Winter jacket — Maya", cat: "clothing", amount: 89, kind: "expense" },
  // ---- November 2026: savings ----
  { id: "t-n40", date: "2026-11-05", desc: "Transfer to house deposit fund", cat: "savings", amount: 1200, kind: "expense" },
  // ---- November 2026: everything else ----
  { id: "t-n41", date: "2026-11-02", desc: "Bank fee — out-of-network ATM", cat: "misc", amount: 12, kind: "expense" },
  { id: "t-n42", date: "2026-11-08", desc: "Pet food — Biscuit the dog", cat: "misc", amount: 38.5, kind: "expense" },
  { id: "t-n43", date: "2026-11-17", desc: "Plumber — fixed the kitchen tap", cat: "misc", amount: 120, kind: "expense" },
  { id: "t-n44", date: "2026-11-19", desc: "Birthday gift — Maya's mum", cat: "misc", amount: 45, kind: "expense" },

  // ---- October 2026: income ----
  { id: "t-o01", date: "2026-10-01", desc: "Maya's salary — Austin ISD", cat: "income", amount: 3900, kind: "income" },
  { id: "t-o02", date: "2026-10-01", desc: "Daniel's salary — Bright Spark Electric", cat: "income", amount: 4600, kind: "income" },
  { id: "t-o03", date: "2026-10-17", desc: "Tutoring — three Saturday sessions", cat: "income", amount: 405, kind: "income" },
  // ---- October 2026: spending ----
  { id: "t-o04", date: "2026-10-01", desc: "Rent — Maple Court Apartments", cat: "housing", amount: 1850, kind: "expense" },
  { id: "t-o05", date: "2026-10-03", desc: "Renter's insurance — State Farm", cat: "housing", amount: 96, kind: "expense" },
  { id: "t-o06", date: "2026-10-03", desc: "H-E-B weekly shop", cat: "groceries", amount: 168.3, kind: "expense" },
  { id: "t-o07", date: "2026-10-10", desc: "Costco bulk shop", cat: "groceries", amount: 121.45, kind: "expense" },
  { id: "t-o08", date: "2026-10-17", desc: "H-E-B weekly shop", cat: "groceries", amount: 94.2, kind: "expense" },
  { id: "t-o09", date: "2026-10-24", desc: "Trader Joe's", cat: "groceries", amount: 152.8, kind: "expense" },
  { id: "t-o10", date: "2026-10-05", desc: "Electric — Austin Energy", cat: "utilities", amount: 132.6, kind: "expense" },
  { id: "t-o11", date: "2026-10-08", desc: "Water — City of Austin", cat: "utilities", amount: 58.9, kind: "expense" },
  { id: "t-o12", date: "2026-10-10", desc: "Internet — Spectrum", cat: "utilities", amount: 79, kind: "expense" },
  { id: "t-o13", date: "2026-10-18", desc: "Natural gas — Texas Gas Service", cat: "utilities", amount: 47.3, kind: "expense" },
  { id: "t-o14", date: "2026-10-01", desc: "Bus pass — CapMetro monthly", cat: "transport", amount: 68, kind: "expense" },
  { id: "t-o15", date: "2026-10-06", desc: "Gas — Shell", cat: "transport", amount: 52.4, kind: "expense" },
  { id: "t-o16", date: "2026-10-15", desc: "Gas — H-E-B Fuel", cat: "transport", amount: 44.1, kind: "expense" },
  { id: "t-o17", date: "2026-10-21", desc: "Downtown parking", cat: "transport", amount: 22, kind: "expense" },
  { id: "t-o18", date: "2026-10-09", desc: "Taco truck — Friday dinner", cat: "dining", amount: 34.6, kind: "expense" },
  { id: "t-o19", date: "2026-10-16", desc: "Pizza night — Home Slice", cat: "dining", amount: 61.2, kind: "expense" },
  { id: "t-o20", date: "2026-10-23", desc: "Lunch — food truck by the school", cat: "dining", amount: 18.4, kind: "expense" },
  { id: "t-o21", date: "2026-10-03", desc: "School lunches — Sofia & Leo", cat: "kids", amount: 120, kind: "expense" },
  { id: "t-o22", date: "2026-10-12", desc: "School supplies — notebooks & pencils", cat: "kids", amount: 65, kind: "expense" },
  { id: "t-o23", date: "2026-10-01", desc: "Gym — Anytime Fitness", cat: "health", amount: 48, kind: "expense" },
  { id: "t-o24", date: "2026-10-11", desc: "Pharmacy — CVS", cat: "health", amount: 28.4, kind: "expense" },
  { id: "t-o25", date: "2026-10-02", desc: "Streaming — StreamFlix", cat: "entertainment", amount: 15.99, kind: "expense" },
  { id: "t-o26", date: "2026-10-17", desc: "Movie night — Alamo Drafthouse", cat: "entertainment", amount: 42, kind: "expense" },
  { id: "t-o27", date: "2026-10-19", desc: "Rain boots — Sofia", cat: "clothing", amount: 78.5, kind: "expense" },
  { id: "t-o28", date: "2026-10-05", desc: "Transfer to house deposit fund", cat: "savings", amount: 1200, kind: "expense" },
  { id: "t-o29", date: "2026-10-08", desc: "Pet food — Biscuit the dog", cat: "misc", amount: 32, kind: "expense" },
  { id: "t-o30", date: "2026-10-20", desc: "Birthday gift — Daniel's dad", cat: "misc", amount: 54, kind: "expense" },

  // ---- September 2026: income ----
  { id: "t-s01", date: "2026-09-01", desc: "Maya's salary — Austin ISD", cat: "income", amount: 3900, kind: "income" },
  { id: "t-s02", date: "2026-09-01", desc: "Daniel's salary — Bright Spark Electric", cat: "income", amount: 4600, kind: "income" },
  { id: "t-s03", date: "2026-09-12", desc: "Tutoring — two Saturday sessions", cat: "income", amount: 320, kind: "income" },
  // ---- September 2026: spending ----
  { id: "t-s04", date: "2026-09-01", desc: "Rent — Maple Court Apartments", cat: "housing", amount: 1850, kind: "expense" },
  { id: "t-s05", date: "2026-09-03", desc: "Renter's insurance — State Farm", cat: "housing", amount: 96, kind: "expense" },
  { id: "t-s06", date: "2026-09-05", desc: "H-E-B weekly shop", cat: "groceries", amount: 145.2, kind: "expense" },
  { id: "t-s07", date: "2026-09-12", desc: "Costco bulk shop", cat: "groceries", amount: 132.6, kind: "expense" },
  { id: "t-s08", date: "2026-09-19", desc: "H-E-B weekly shop", cat: "groceries", amount: 88.4, kind: "expense" },
  { id: "t-s09", date: "2026-09-05", desc: "Electric — Austin Energy", cat: "utilities", amount: 141.2, kind: "expense" },
  { id: "t-s10", date: "2026-09-08", desc: "Water — City of Austin", cat: "utilities", amount: 61.4, kind: "expense" },
  { id: "t-s11", date: "2026-09-10", desc: "Internet — Spectrum", cat: "utilities", amount: 79, kind: "expense" },
  { id: "t-s12", date: "2026-09-18", desc: "Natural gas — Texas Gas Service", cat: "utilities", amount: 44.8, kind: "expense" },
  { id: "t-s13", date: "2026-09-01", desc: "Bus pass — CapMetro monthly", cat: "transport", amount: 68, kind: "expense" },
  { id: "t-s14", date: "2026-09-07", desc: "Gas — Shell", cat: "transport", amount: 48.3, kind: "expense" },
  { id: "t-s15", date: "2026-09-16", desc: "Gas — H-E-B Fuel", cat: "transport", amount: 39.6, kind: "expense" },
  { id: "t-s16", date: "2026-09-04", desc: "Taco truck — Friday dinner", cat: "dining", amount: 26.8, kind: "expense" },
  { id: "t-s17", date: "2026-09-18", desc: "Pizza night — Home Slice", cat: "dining", amount: 47.5, kind: "expense" },
  { id: "t-s18", date: "2026-09-03", desc: "School lunches — Sofia & Leo", cat: "kids", amount: 120, kind: "expense" },
  { id: "t-s19", date: "2026-09-11", desc: "Back-to-school supplies", cat: "kids", amount: 58, kind: "expense" },
  { id: "t-s20", date: "2026-09-01", desc: "Gym — Anytime Fitness", cat: "health", amount: 48, kind: "expense" },
  { id: "t-s21", date: "2026-09-14", desc: "Pharmacy — CVS", cat: "health", amount: 31.2, kind: "expense" },
  { id: "t-s22", date: "2026-09-02", desc: "Streaming — StreamFlix", cat: "entertainment", amount: 15.99, kind: "expense" },
  { id: "t-s23", date: "2026-09-13", desc: "Family board-game afternoon", cat: "entertainment", amount: 24, kind: "expense" },
  { id: "t-s24", date: "2026-09-21", desc: "School jumpers — Leo", cat: "clothing", amount: 52.3, kind: "expense" },
  { id: "t-s25", date: "2026-09-05", desc: "Transfer to house deposit fund", cat: "savings", amount: 1200, kind: "expense" },
  { id: "t-s26", date: "2026-09-09", desc: "Pet food — Biscuit the dog", cat: "misc", amount: 41, kind: "expense" },
];

export const SEED_GOALS = [
  { id: "g-house", name: "House down payment", saved: 18400, target: 30000, deadline: "June 2027", note: "A three-bedroom place near the kids' school." },
  { id: "g-car", name: "New car fund", saved: 6250, target: 9000, deadline: "March 2027", note: "Replace the 2011 Civic before it gives up." },
  { id: "g-trip", name: "Summer vacation", saved: 1850, target: 2400, deadline: "May 2027", note: "A week at the coast — Gulf Shores." },
  { id: "g-rainy", name: "Emergency fund", saved: 12000, target: 12000, deadline: "Done", note: "Six months of essentials, kept in a high-yield savings account." },
];

export const SEED_BILLS = [
  { id: "b-rent", name: "Rent — Maple Court Apartments", amount: 1850, due: "2026-11-01", paid: true, recurring: "Monthly" },
  { id: "b-gym", name: "Gym — Anytime Fitness", amount: 48, due: "2026-11-01", paid: true, recurring: "Monthly" },
  { id: "b-stream", name: "Streaming — StreamFlix", amount: 15.99, due: "2026-11-02", paid: true, recurring: "Monthly" },
  { id: "b-electric", name: "Electric — Austin Energy", amount: 118.4, due: "2026-11-05", paid: true, recurring: "Monthly" },
  { id: "b-water", name: "Water — City of Austin", amount: 64.2, due: "2026-11-08", paid: true, recurring: "Monthly" },
  { id: "b-net", name: "Internet — Spectrum", amount: 79, due: "2026-11-10", paid: true, recurring: "Monthly" },
  { id: "b-car-ins", name: "Car insurance — State Farm", amount: 142, due: "2026-11-15", paid: false, recurring: "Monthly" },
  { id: "b-phone", name: "Phone plan — T-Mobile", amount: 96, due: "2026-11-20", paid: false, recurring: "Monthly" },
  { id: "b-card", name: "Credit card — Chase Freedom", amount: 310, due: "2026-11-25", paid: false, recurring: "Monthly" },
];
