const MEMBERS = ["Amit", "Rahul", "Sneha"];

function validate(expense) {
  const errors = [];

  if (!expense.description || expense.description.trim() === "") {
    errors.push("Description is required");
  }

  if (typeof expense.amount !== "number" || expense.amount <= 0) {
    errors.push("Amount must be a positive number");
  }

  if (!MEMBERS.includes(expense.payer)) {
    errors.push("Payer must be one of: " + MEMBERS.join(", "));
  }

  if (!expense.splits || typeof expense.splits !== "object") {
    errors.push("Splits are required");
  } else {
    const total = Object.values(expense.splits).reduce((sum, v) => sum + v, 0);
    if (Math.abs(total - 100) > 0.01) {
      errors.push("Splits must total exactly 100%");
    }

    for (const val of Object.values(expense.splits)) {
      if (typeof val !== "number" || val < 0) {
        errors.push("Split values must be non-negative numbers");
        break;
      }
    }
  }

  return { valid: errors.length === 0, errors };
}

module.exports = { validate };
