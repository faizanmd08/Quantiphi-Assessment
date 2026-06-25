const MEMBERS = ["Amit", "Rahul", "Sneha"];

function createLedger() {
  const expenses = [];

  function addExpense(expense) {
    expenses.push({ ...expense });
  }

  function getNetBalances() {
    const balances = {};
    for (const member of MEMBERS) {
      balances[member] = 0;
    }

    for (const expense of expenses) {
      // Credit the payer
      balances[expense.payer] += expense.amount;

      // Debit each participant by their share
      for (const [person, pct] of Object.entries(expense.splits)) {
        const share = (pct / 100) * expense.amount;
        balances[person] -= share;
      }
    }

    // Round to 2 decimal places
    for (const member of MEMBERS) {
      balances[member] = parseFloat(balances[member].toFixed(2));
    }

    return balances;
  }

  function getExpenses() {
    return [...expenses];
  }

  return { addExpense, getNetBalances, getExpenses };
}

module.exports = { createLedger };
