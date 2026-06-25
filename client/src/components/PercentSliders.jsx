const MEMBERS = ["Amit", "Rahul", "Sneha"];

export default function PercentSliders({ splits, onChange }) {
  const total = Object.values(splits).reduce((sum, v) => sum + v, 0);
  const isValid = Math.abs(total - 100) < 0.01;

  function handleChange(person, value) {
    onChange({ ...splits, [person]: parseInt(value, 10) || 0 });
  }

  return (
    <div className="percent-sliders">
      <h3>Split Percentage</h3>
      {MEMBERS.map((member) => (
        <div key={member} className="slider-row">
          <label>{member}</label>
          <input
            type="range"
            min="0"
            max="100"
            value={splits[member] || 0}
            onChange={(e) => handleChange(member, e.target.value)}
          />
          <span className="slider-value">{splits[member] || 0}%</span>
        </div>
      ))}
      <p className={`slider-total ${isValid ? "valid" : "invalid"}`}>
        Total: {total}% {isValid ? "✓" : "(must be 100%)"}
      </p>
    </div>
  );
}
