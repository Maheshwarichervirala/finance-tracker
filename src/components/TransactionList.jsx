import { useState } from "react";
import { useFinance } from "../context/FinanceContext";

const categoryIcons = {
  Salary: "💼", Freelance: "💻", Investment: "📈", Food: "🍔",
  Transport: "🚗", Shopping: "🛍️", Bills: "📄", Health: "🏥",
  Other: "📦",
};

function TransactionList() {
  const { transactions, deleteTransaction } = useFinance();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const filtered = transactions
    .filter((t) => filter === "all" || t.type === filter)
    .filter((t) => t.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="card">
      <p className="form-title">Transaction History
        <span className="tx-count">{transactions.length} total</span>
      </p>

      <div className="list-controls">
        <input
          type="text"
          placeholder="🔍 Search transactions..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
        <div className="filter-btns">
          {["all", "income", "expense"].map((f) => (
            <button
              key={f}
              className={`filter-btn ${filter === f ? "active" : ""}`}
              onClick={() => setFilter(f)}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <p style={{ fontSize: "32px", marginBottom: "8px" }}>
            {search ? "🔍" : "💸"}
          </p>
          <p>{search ? "No results found" : "No transactions yet. Add one!"}</p>
        </div>
      ) : (
        <ul className="transaction-list">
          {filtered.map((t) => (
            <li key={t.id} className="transaction-item">
              <div className="t-icon">
                {categoryIcons[t.category] || "📦"}
              </div>
              <div className="t-left">
                <span className="t-title">{t.title}</span>
                <span className="t-meta">
                  <span className={`t-badge ${t.type}`}>{t.category}</span>
                  · {t.date}
                </span>
              </div>
              <div className="t-right">
                <span className={`t-amount ${t.type}`}>
                  {t.type === "income" ? "+" : "-"} ₹{t.amount.toLocaleString("en-IN")}
                </span>
                <button
                  className="delete-btn"
                  onClick={() => deleteTransaction(t.id)}
                  title="Delete"
                >✕</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}


export default TransactionList;