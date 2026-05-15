const icons = { balance: "💰", income: "📈", expense: "📉" };

function SummaryCard({ title, amount, type }) {
  return (
    <div className={`card summary-card ${type}`}>
      <div className="card-top">
        <p className="card-label">{title}</p>
        <span className="card-icon">{icons[type]}</span>
      </div>
      <h2 className="card-amount">₹ {amount.toLocaleString("en-IN")}</h2>
      <p className="card-sub">
        {type === "balance"  && "Net balance"}
        {type === "income"   && "Total earned"}
        {type === "expense"  && "Total spent"}
      </p>
    </div>
  );
}

export default SummaryCard;
