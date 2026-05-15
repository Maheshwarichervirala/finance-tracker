import { useState } from "react";
import { useFinance } from "../context/FinanceContext";

function BudgetGoal() {
  const { expense, budget, setBudget } = useFinance();
  const [input, setInput] = useState("");

  const handleSet = () => {
    if (!input || parseFloat(input) <= 0) return alert("Enter a valid budget!");
    setBudget(parseFloat(input));
    setInput("");
  };

  const percentage  = budget > 0 ? Math.min((expense / budget) * 100, 100) : 0;
  const remaining   = budget - expense;
  const isOver      = expense > budget && budget > 0;
  const isWarning   = percentage >= 80 && !isOver;

  const barColor = isOver ? "#dc2626" : isWarning ? "#f59e0b" : "#16a34a";
  const statusText = isOver
    ? `⚠️ Over budget by ₹${Math.abs(remaining).toLocaleString("en-IN")}!`
    : isWarning
    ? `🔔 Almost at limit — ₹${remaining.toLocaleString("en-IN")} left`
    : budget > 0
    ? `✅ ₹${remaining.toLocaleString("en-IN")} remaining`
    : null;

  return (
    <div className="card budget-card">
      <p className="form-title">Monthly Budget Goal</p>
      <p className="budget-subtitle">Set your spending limit for this month</p>

      <div className="budget-input-row">
        <input
          type="number"
          placeholder="Enter budget e.g. 10000"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="budget-input"
        />
        <button className="budget-btn" onClick={handleSet}>Set</button>
      </div>

      {budget > 0 && (
        <>
          <div className="budget-info">
            <span>Spent: <strong style={{ color: "#dc2626" }}>
              ₹{expense.toLocaleString("en-IN")}
            </strong></span>
            <span>Budget: <strong>
              ₹{budget.toLocaleString("en-IN")}
            </strong></span>
          </div>

          <div className="progress-bar-bg">
            <div
              className="progress-bar-fill"
              style={{ width: `${percentage}%`, background: barColor }}
            ></div>
          </div>

          <div className="budget-footer">
            <span style={{ color: barColor, fontWeight: 600 }}>
              {Math.round(percentage)}% used
            </span>
            {statusText && (
              <span className="status-text">{statusText}</span>
            )}
          </div>
        </>
      )}
    </div>
  );
}

export default BudgetGoal;