export default function ExpenseList({ expenses }) {
  if (expenses.length === 0) {
    return (
      <div className="expense-list">
        <h3>Expense History</h3>
        <p className="empty-message">No expenses yet. Add one above!</p>
      </div>
    );
  }

  return (
    <div className="expense-list">
      <h3>Expense History</h3>
      {expenses.map((exp, i) => (
        <div key={i} className="expense-item">
          <div className="expense-header">
            <strong>{exp.description}</strong>
            <span className="amount">${exp.amount.toFixed(2)}</span>
          </div>
          <div className="expense-detail">
            Paid by {exp.payer} — Split:{" "}
            {Object.entries(exp.splits)
              .filter(([, pct]) => pct > 0)
              .map(([name, pct]) => `${name} ${pct}%`)
              .join(", ")}
          </div>
        </div>
      ))}
    </div>
  );
}
