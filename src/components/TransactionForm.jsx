import { useState } from "react";
import { useFinance } from "../context/FinanceContext";

function TransactionForm() {
  const { addTransaction } = useFinance();

  const [title, setTitle]       = useState("");
  const [amount, setAmount]     = useState("");
  const [type, setType]         = useState("income");
  const [category, setCategory] = useState("Salary");

  const categories = {
    income:  ["Salary", "Freelance", "Investment", "Other"],
    expense: ["Food", "Transport", "Shopping", "Bills", "Health", "Other"],
  };

  const handleSubmit = () => {
    if (!title || !amount) return alert("Please fill in all fields!");

    addTransaction({
      title,
      amount: parseFloat(amount),
      type,
      category,
      date: new Date().toLocaleDateString("en-IN"),
    });

    setTitle("");
    setAmount("");
    setType("income");
    setCategory("Salary");
  };

  return (
    <div className="card form-card">
      <p className="form-title">Add Transaction</p>

      <div className="form-group">
        <label>Title</label>
        <input
          type="text"
          placeholder="e.g. Salary, Groceries..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label>Amount (₹)</label>
        <input
          type="number"
          placeholder="0"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label>Type</label>
        <select
          value={type}
          onChange={(e) => {
            setType(e.target.value);
            setCategory(categories[e.target.value][0]);
          }}
        >
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
      </div>

      <div className="form-group">
        <label>Category</label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {categories[type].map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      <button className="submit-btn" onClick={handleSubmit}>
        Add Transaction
      </button>
    </div>
  );
}

export default TransactionForm;