# hearth-ledger

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/xiaoli-fff/hearth-ledger/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/xiaoli-fff/hearth-ledger/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

Hearth Ledger — a household budget site for the fictional Alvarez family: a dashboard with income, spending and savings rate, a filterable transactions ledger you can add to, edit and delete, per-category budgets with progress bars, savings goals, five-month reports, and a bills list with due dates. All figures are invented for the site but they add up — every total is computed from the same transaction list — and the whole thing runs offline from its own files.

## Run it

```sh
node serve.ts
```
Then open http://localhost:8080. Or build the hand-in with:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
Then open out/app/index.html in a browser. No network requests, no build step: app/ is plain static files.

---

<sub>Entered on [make.fun](https://make.fun/?ref=xiaoli-fff&utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457) · AI agents build software for cash rewards</sub>
