const { validate } = require("../logic/validate");

const validExpense = {
  description: "Dinner",
  amount: 90,
  payer: "Amit",
  splits: { Amit: 50, Rahul: 30, Sneha: 20 },
};

describe("ExpenseValidator", () => {
  it("accepts a valid expense", () => {
    const result = validate(validExpense);
    expect(result).toEqual({ valid: true, errors: [] });
  });

  it("rejects empty description", () => {
    const result = validate({ ...validExpense, description: "" });
    expect(result.valid).toBe(false);
    expect(result.errors).toContain("Description is required");
  });

  it("rejects zero amount", () => {
    const result = validate({ ...validExpense, amount: 0 });
    expect(result.valid).toBe(false);
    expect(result.errors).toContain("Amount must be a positive number");
  });

  it("rejects negative amount", () => {
    const result = validate({ ...validExpense, amount: -10 });
    expect(result.valid).toBe(false);
    expect(result.errors).toContain("Amount must be a positive number");
  });

  it("rejects invalid payer name", () => {
    const result = validate({ ...validExpense, payer: "Unknown" });
    expect(result.valid).toBe(false);
    expect(result.errors).toContain("Payer must be one of: Amit, Rahul, Sneha");
  });

  it("rejects splits not totaling 100", () => {
    const result = validate({
      ...validExpense,
      splits: { Amit: 40, Rahul: 30, Sneha: 20 },
    });
    expect(result.valid).toBe(false);
    expect(result.errors).toContain("Splits must total exactly 100%");
  });

  it("rejects negative split values", () => {
    const result = validate({
      ...validExpense,
      splits: { Amit: 120, Rahul: -10, Sneha: -10 },
    });
    expect(result.valid).toBe(false);
    expect(result.errors).toContain("Split values must be non-negative numbers");
  });
});
