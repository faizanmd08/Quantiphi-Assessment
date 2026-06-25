const MEMBERS = ["Amit", "Rahul", "Sneha"];

export default function SettlementBoard({ settlements, balances }) {
  // Find members who are even (no settlements involving them)
  const involved = new Set();
  for (const s of settlements) {
    involved.add(s.from);
    involved.add(s.to);
  }
  const evenMembers = MEMBERS.filter((m) => !involved.has(m));

  return (
    <div className="settlement-board">
      <h2>Net Balances</h2>
      {settlements.length === 0 && evenMembers.length === MEMBERS.length ? (
        <p className="even-message">Everyone is settled up!</p>
      ) : (
        <div className="settlement-list">
          {settlements.map((s, i) => (
            <p key={i} className="settlement-item">
              <strong>{s.from}</strong> owes <strong>{s.to}</strong>{" "}
              <span className="amount">${s.amount.toFixed(2)}</span>
            </p>
          ))}
          {evenMembers.map((m) => (
            <p key={m} className="settlement-item even">
              <strong>{m}</strong> owes nobody (Even)
            </p>
          ))}
        </div>
      )}
    </div>
  );
}
