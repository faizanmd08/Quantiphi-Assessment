# PRD: Splitwise-Lite Expense Tracker

## Problem Statement

Roommates or travel friends who share expenses (dinners, vacations, etc.) need a simple way to log shared bills and instantly see who owes whom. Manually tracking and netting out overlapping debts is error-prone and tedious. Users need a tool that accepts a bill, splits it by custom percentages among participants, and produces a minimized, human-readable settlement list.

## Solution

A web application with two panels: a left-side bill creation form and a right-side live settlement board. Users enter an expense description, amount, select who paid, and assign percentage splits to each group member (Amit, Rahul, Sneha) using sliders. The backend validates the input, stores the expense, computes net balances across all expenses, and runs a debt minimization algorithm to produce the fewest possible settlement transactions. The frontend displays these as clear sentences like "Rahul owes Sneha $15.00".

## User Stories

1. As a group member, I want to enter an expense description, so that I can identify what the expense was for.
2. As a group member, I want to enter the total bill amount, so that the system knows how much to split.
3. As a group member, I want to select the payer from a dropdown (Amit, Rahul, Sneha), so that the system knows who fronted the money.
4. As a group member, I want to assign a percentage split to each person using sliders, so that I can customize how much each person owes.
5. As a group member, I want the sliders to show a running total percentage, so that I know when I've reached 100%.
6. As a group member, I want the submit button to be disabled until sliders total exactly 100%, so that I cannot submit invalid splits.
7. As a group member, I want to see a live settlement board on the right side of the screen, so that I can instantly see the current state of debts.
8. As a group member, I want settlements displayed as human-readable sentences ("Rahul owes Sneha $15.00"), so that I can easily understand who owes whom.
9. As a group member, I want to see "Amit owes nobody (Even)" when a person has no net debt, so that I know they are settled up.
10. As a group member, I want the settlement board to update immediately after adding an expense, so that I always see the current state.
11. As a group member, I want debts to be minimized (e.g., counter-debts netted out), so that the settlement list is as simple as possible.
12. As a group member, I want to see a list of all expenses that have been added, so that I can review the history.
13. As a group member, I want the percentage split to allow 0% for a person, so that I can exclude someone from a particular expense without them owing anything.
14. As a group member, I want all calculations to be accurate to two decimal places, so that the amounts are precise.
15. As a group member, I want the form to reset after a successful submission, so that I can quickly add another expense.
16. As a group member, I want validation errors to be shown clearly (e.g., missing description, zero amount), so that I can fix my input.

## Implementation Decisions

### Architecture

- **Client-server architecture** with a clear separation: all business logic, validation, and computation on the server; frontend handles only presentation and user interaction.
- **Backend:** Node.js with Express. In-memory storage (no database). This keeps the stack simple and avoids unnecessary infrastructure for a ledger that lives in a single session.
- **Frontend:** React with Vite. Component-based UI with state managed via React hooks. API calls to the backend for all data operations.

### Server Modules

- **ExpenseLedger:** Maintains an in-memory array of expenses. Computes each person's net balance (total paid minus total owed across all expenses). Interface: `addExpense(expense) -> void`, `getNetBalances() -> { [person]: number }`, `getExpenses() -> Expense[]`.
- **DebtMinimizer:** Pure algorithm module. Takes a net-balances map and produces a minimal list of settlements. Uses a greedy approach: separates people into creditors (positive balance) and debtors (negative balance), matches the largest debtor with the largest creditor, settles the minimum of the two amounts, and repeats. Interface: `minimize(balances) -> Settlement[]` where `Settlement = { from, to, amount }`.
- **ExpenseValidator:** Validates incoming expense data — description is non-empty, amount is a positive number, payer is one of the known group members, percentages sum to exactly 100. Interface: `validate(expense) -> { valid: boolean, errors: string[] }`.

### API Contract

- `POST /api/expenses` — Body: `{ description, amount, payer, splits: { Amit: number, Rahul: number, Sneha: number } }` where splits are percentages summing to 100. Returns the created expense and updated settlements.
- `GET /api/balances` — Returns `{ balances: { [person]: number }, settlements: Settlement[] }`.
- `GET /api/expenses` — Returns the list of all recorded expenses.

### Frontend Components

- **BillForm:** Contains description input, amount input, payer dropdown. Calls PercentSliders as a child.
- **PercentSliders:** Three range sliders (0-100) with labels and a live total display. Submit button is disabled unless total === 100.
- **SettlementBoard:** Fetches and displays settlements from the API. Shows human-readable sentences. Updates after each expense submission.
- **ExpenseList:** Simple list of added expenses with description, amount, payer, and split breakdown.

### Group Members

- Hardcoded to three members: Amit, Rahul, Sneha. Extensibility to dynamic groups is out of scope.

## Testing Decisions

### Philosophy

- Test **external behavior**, not implementation details. Assert on outputs given inputs, not on internal data structures.
- Tests should be deterministic and fast (no network, no timers).

### Modules Under Test

1. **DebtMinimizer** — The core algorithm. Tests should cover:
   - Two-person debt (A owes B)
   - Three-person circular debt (A->B->C->A) to verify minimization
   - All-even scenario (no settlements needed)
   - One person paid everything
   - Zero balances mixed with non-zero

2. **ExpenseValidator** — Input validation. Tests should cover:
   - Valid expense passes
   - Missing/empty description rejected
   - Zero or negative amount rejected
   - Invalid payer name rejected
   - Percentages not summing to 100 rejected
   - Negative percentages rejected

3. **ExpenseLedger** — Balance computation. Tests should cover:
   - Single expense, equal split
   - Single expense, unequal percentage split
   - Multiple expenses accumulate correctly
   - Payer who is also a participant gets correct net balance
   - All expenses by one person

### Test Runner

- Jest or Vitest (whichever is already in the Vite toolchain — likely Vitest for consistency).

## Out of Scope

- Persistent storage / database — expenses live in memory for the session only.
- User authentication or multi-group support.
- Dynamic group member management (adding/removing people).
- Editing or deleting expenses after creation.
- Currency selection or multi-currency support.
- Mobile-responsive layout optimization (functional on desktop is sufficient).
- Deployment or hosting.

## Further Notes

- The "Vibe Check" requirement explicitly replaces the original checkbox-based equal-split design with percentage sliders. The original checkbox approach should NOT be implemented.
- The submission guidelines require incremental, meaningful git commits reflecting each stage of development. The implementation should be committed in logical stages (scaffold, form, sliders, backend logic, settlement board, polish).
- A viva round will follow, so the developer must understand every part of the implementation — the debt minimization algorithm, the API design, the slider validation logic, and the architectural separation between client and server.
