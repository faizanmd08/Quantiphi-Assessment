const express = require("express");
const { validate } = require("../logic/validate");
const { minimize } = require("../logic/minimize");

function createExpenseRouter(ledger) {
  const router = express.Router();

  // Add a new expense
  router.post("/expenses", (req, res) => {
    const expense = req.body;
    const validation = validate(expense);

    if (!validation.valid) {
      return res.status(400).json({ errors: validation.errors });
    }

    ledger.addExpense(expense);

    const balances = ledger.getNetBalances();
    const settlements = minimize(balances);

    res.status(201).json({
      expense,
      balances,
      settlements,
    });
  });

  // Get current balances and settlements
  router.get("/balances", (req, res) => {
    const balances = ledger.getNetBalances();
    const settlements = minimize(balances);
    res.json({ balances, settlements });
  });

  // Get all expenses
  router.get("/expenses", (req, res) => {
    res.json({ expenses: ledger.getExpenses() });
  });

  return router;
}

module.exports = { createExpenseRouter };
