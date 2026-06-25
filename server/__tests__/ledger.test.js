const { createLedger } = require("../logic/ledger");

describe("ExpenseLedger", () => {
  it("computes correct net balances for a single expense", () => {
    const ledger = createLedger();
    // Amit pays 90, split: Amit 50%, Rahul 30%, Sneha 20%
    ledger.addExpense({
      description: "Dinner",
      amount: 90,
      payer: "Amit",
      splits: { Amit: 50, Rahul: 30, Sneha: 20 },
    });

    const balances = ledger.getNetBalances();
    // Amit paid 90, owes 45 (50% of 90) → net +45
    // Rahul paid 0, owes 27 (30% of 90) → net -27
    // Sneha paid 0, owes 18 (20% of 90) → net -18
    expect(balances).toEqual({ Amit: 45, Rahul: -27, Sneha: -18 });
  });

  it("accumulates balances across multiple expenses", () => {
    const ledger = createLedger();
    // Expense 1: Amit pays 90, equal split (33.33% each)
    ledger.addExpense({
      description: "Dinner",
      amount: 90,
      payer: "Amit",
      splits: { Amit: 33.33, Rahul: 33.33, Sneha: 33.34 },
    });
    // Expense 2: Rahul pays 30, equal split
    ledger.addExpense({
      description: "Taxi",
      amount: 30,
      payer: "Rahul",
      splits: { Amit: 33.33, Rahul: 33.33, Sneha: 33.34 },
    });

    const balances = ledger.getNetBalances();
    // Amit: paid 90, owes 33.33% of 90 (30) + 33.33% of 30 (10) = 40 → net +50
    // Rahul: paid 30, owes 33.33% of 90 (30) + 33.33% of 30 (10) = 40 → net -10
    // Sneha: paid 0, owes 33.34% of 90 (30.006) + 33.34% of 30 (10.002) = 40.008 → net -40.01
    // Sum should be ~0
    const sum = Object.values(balances).reduce((a, b) => a + b, 0);
    expect(Math.abs(sum)).toBeLessThan(0.02);
    expect(balances.Amit).toBeGreaterThan(0);
    expect(balances.Rahul).toBeLessThan(0);
    expect(balances.Sneha).toBeLessThan(0);
  });

  it("gives payer full credit when they have 0% split", () => {
    const ledger = createLedger();
    // Amit pays 100, but doesn't participate — only Rahul and Sneha split
    ledger.addExpense({
      description: "Gift",
      amount: 100,
      payer: "Amit",
      splits: { Amit: 0, Rahul: 50, Sneha: 50 },
    });

    const balances = ledger.getNetBalances();
    expect(balances).toEqual({ Amit: 100, Rahul: -50, Sneha: -50 });
  });
});
