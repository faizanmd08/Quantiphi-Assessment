const { minimize } = require("../logic/minimize");

describe("DebtMinimizer", () => {
  it("produces one settlement for a two-person debt", () => {
    const balances = { Amit: 20, Rahul: -20, Sneha: 0 };
    const result = minimize(balances);

    expect(result).toEqual([{ from: "Rahul", to: "Amit", amount: 20 }]);
  });

  it("produces two settlements when one creditor and two debtors", () => {
    // Amit paid 90, split 50/30/20 → Amit net +45, Rahul -27, Sneha -18
    const balances = { Amit: 45, Rahul: -27, Sneha: -18 };
    const result = minimize(balances);

    expect(result).toHaveLength(2);
    expect(result).toContainEqual({ from: "Rahul", to: "Amit", amount: 27 });
    expect(result).toContainEqual({ from: "Sneha", to: "Amit", amount: 18 });
  });

  it("returns no settlements when all balances are zero", () => {
    const balances = { Amit: 0, Rahul: 0, Sneha: 0 };
    const result = minimize(balances);

    expect(result).toEqual([]);
  });

  it("minimizes circular debts to fewest transactions", () => {
    // After multiple expenses: Amit +10, Rahul -5, Sneha -5
    const balances = { Amit: 10, Rahul: -5, Sneha: -5 };
    const result = minimize(balances);

    expect(result).toHaveLength(2);
    expect(result).toContainEqual({ from: "Rahul", to: "Amit", amount: 5 });
    expect(result).toContainEqual({ from: "Sneha", to: "Amit", amount: 5 });
  });

  it("never produces counter-debts (A→B and B→A)", () => {
    // Net result: Amit +5, Rahul -5 (Sneha even)
    const balances = { Amit: 5, Rahul: -5, Sneha: 0 };
    const result = minimize(balances);

    // Should be exactly one settlement, not two opposing ones
    expect(result).toEqual([{ from: "Rahul", to: "Amit", amount: 5 }]);

    // No person appears as both sender and receiver
    const froms = result.map((s) => s.from);
    const tos = result.map((s) => s.to);
    const overlap = froms.filter((f) => tos.includes(f));
    expect(overlap).toHaveLength(0);
  });
});
