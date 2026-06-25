# Splitwise Lite - Expense Tracker

A collaborative group expense tracker where friends can log shared bills and instantly see a minimized settlement of who owes whom.

Built for a fixed group of three members: **Amit**, **Rahul**, and **Sneha**.

## What It Does

1. **Log an expense** — Enter a description (e.g. "Dinner"), the total amount, who paid, and how the cost should be split using percentage sliders.
2. **Custom percentage splits** — Instead of equal splits, each person gets a slider (0-100%). The form only submits when the sliders total exactly 100%.
3. **See settlements instantly** — A live panel shows the minimized list of who owes whom, e.g. "Rahul owes Amit $27.00". Debts are netted so you never see both "A owes B" and "B owes A" at the same time.

## Architecture

```
Client (React + Vite)          Server (Express)
┌─────────────────────┐        ┌──────────────────────────┐
│  BillForm           │──POST──▶  ExpenseValidator        │
│  PercentSliders     │        │  ExpenseLedger           │
│  SettlementBoard    │◀─JSON──│  DebtMinimizer           │
│  ExpenseList        │        └──────────────────────────┘
└─────────────────────┘
```

- **All business logic lives on the server** — validation, balance computation, and debt minimization. The frontend only handles UI and user interaction.
- **In-memory storage** — expenses are stored in server memory for the session (no database).

### Server Modules

| Module | Purpose |
|---|---|
| `ExpenseValidator` | Validates inputs — non-empty description, positive amount, valid payer, splits summing to 100% |
| `ExpenseLedger` | Stores expenses and computes each person's net balance (total paid minus total owed) |
| `DebtMinimizer` | Greedy algorithm that reduces overlapping debts to the minimum number of transfers |

### API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/expenses` | Add a new expense. Body: `{ description, amount, payer, splits }` |
| `GET` | `/api/balances` | Get current net balances and minimized settlements |
| `GET` | `/api/expenses` | Get the list of all recorded expenses |

## How the Debt Minimization Works

After all expenses are recorded, each person has a **net balance** (total paid minus total owed across all expenses). The algorithm:

1. Separates people into **creditors** (positive balance, owed money) and **debtors** (negative balance, owe money).
2. Sorts both lists by amount (largest first).
3. Matches the largest debtor with the largest creditor, settles the smaller of the two amounts, and repeats.

This produces the fewest possible transactions. For example, if Amit is owed $45 and both Rahul ($27) and Sneha ($18) owe money, the output is exactly two settlements instead of a tangled web of IOUs.

## Getting Started

### Prerequisites

- Node.js (v18+)

### Install and Run

```bash
# Install server dependencies
npm install

# Install client dependencies
cd client && npm install && cd ..

# Start the backend (port 3001)
npm run server

# In a second terminal, start the frontend (port 5173)
cd client && npm run dev
```

Then open **http://localhost:5173** in your browser.

### Run Tests

```bash
npm test
```

Runs unit tests for the three server-side modules (Validator, Ledger, Minimizer) using Vitest.

## Tech Stack

- **Backend:** Node.js, Express, CORS
- **Frontend:** React, Vite
- **Testing:** Vitest
