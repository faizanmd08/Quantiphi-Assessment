import { useState, useEffect } from "react";
import BillForm from "./components/BillForm";
import ExpenseList from "./components/ExpenseList";
import SettlementBoard from "./components/SettlementBoard";
import "./App.css";

export default function App() {
  const [expenses, setExpenses] = useState([]);
  const [settlements, setSettlements] = useState([]);
  const [balances, setBalances] = useState({});

  useEffect(() => {
    fetch("http://localhost:3001/api/balances")
      .then((res) => res.json())
      .then((data) => {
        setSettlements(data.settlements);
        setBalances(data.balances);
      })
      .catch(() => {});

    fetch("http://localhost:3001/api/expenses")
      .then((res) => res.json())
      .then((data) => setExpenses(data.expenses))
      .catch(() => {});
  }, []);

  function handleExpenseAdded(data) {
    setExpenses((prev) => [...prev, data.expense]);
    setSettlements(data.settlements);
    setBalances(data.balances);
  }

  return (
    <div className="app">
      <header>
        <h1>Splitwise Lite</h1>
        <p className="subtitle">Track shared expenses between Amit, Rahul & Sneha</p>
      </header>

      <main className="layout">
        <section className="left-panel">
          <BillForm onExpenseAdded={handleExpenseAdded} />
          <ExpenseList expenses={expenses} />
        </section>

        <section className="right-panel">
          <SettlementBoard settlements={settlements} balances={balances} />
        </section>
      </main>
    </div>
  );
}
