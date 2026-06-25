import { useState } from "react";
import PercentSliders from "./PercentSliders";

const MEMBERS = ["Amit", "Rahul", "Sneha"];

export default function BillForm({ onExpenseAdded }) {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [payer, setPayer] = useState(MEMBERS[0]);
  const [splits, setSplits] = useState({ Amit: 33, Rahul: 33, Sneha: 34 });
  const [errors, setErrors] = useState([]);
  const [submitting, setSubmitting] = useState(false);

  const total = Object.values(splits).reduce((sum, v) => sum + v, 0);
  const canSubmit =
    description.trim() !== "" &&
    parseFloat(amount) > 0 &&
    Math.abs(total - 100) < 0.01 &&
    !submitting;

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setErrors([]);

    try {
      const res = await fetch("http://localhost:3001/api/expenses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          description: description.trim(),
          amount: parseFloat(amount),
          payer,
          splits,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrors(data.errors || ["Something went wrong"]);
      } else {
        onExpenseAdded(data);
        setDescription("");
        setAmount("");
        setPayer(MEMBERS[0]);
        setSplits({ Amit: 33, Rahul: 33, Sneha: 34 });
      }
    } catch {
      setErrors(["Failed to connect to server"]);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="bill-form" onSubmit={handleSubmit}>
      <h2>Add Expense</h2>

      {errors.length > 0 && (
        <div className="error-list">
          {errors.map((err, i) => (
            <p key={i} className="error">{err}</p>
          ))}
        </div>
      )}

      <label>
        Description
        <input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="e.g. Dinner, Taxi, Groceries"
        />
      </label>

      <label>
        Amount ($)
        <input
          type="number"
          min="0.01"
          step="0.01"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="0.00"
        />
      </label>

      <label>
        Paid by
        <select value={payer} onChange={(e) => setPayer(e.target.value)}>
          {MEMBERS.map((m) => (
            <option key={m} value={m}>{m}</option>
          ))}
        </select>
      </label>

      <PercentSliders splits={splits} onChange={setSplits} />

      <button type="submit" disabled={!canSubmit}>
        {submitting ? "Adding..." : "Add Expense"}
      </button>
    </form>
  );
}
