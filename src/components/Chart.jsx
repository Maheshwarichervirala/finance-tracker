import {
  PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid
} from "recharts";
import { useFinance } from "../context/FinanceContext";

const COLORS = ["#16a34a", "#dc2626"];

function Chart() {
  const { income, expense, transactions } = useFinance();

  const monthlyData = () => {
    const months = {};
    transactions.forEach((t) => {
      const date  = new Date();
      const month = date.toLocaleString("en-IN", { month: "short" });
      const key   = t.date.split("/").slice(1).join("/");

      const label = new Date(
        `${t.date.split("/")[1]}/${t.date.split("/")[0]}/${t.date.split("/")[2]}`
      ).toLocaleString("en-IN", { month: "short" });

      if (!months[label]) months[label] = { month: label, income: 0, expense: 0 };
      if (t.type === "income")  months[label].income  += t.amount;
      if (t.type === "expense") months[label].expense += t.amount;
    });
    return Object.values(months);
  };

  const pieData = [
    { name: "Income",  value: income  },
    { name: "Expense", value: expense },
  ];

  const isEmpty = income === 0 && expense === 0;

  return (
    <div>
      {isEmpty ? (
        <div className="card empty-state">
          <p>Add transactions to see your charts! 📊</p>
        </div>
      ) : (
        <div className="charts-grid">

          <div className="card chart-card">
            <p className="form-title">Income vs Expenses</p>
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={65}
                  outerRadius={95}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={index} fill={COLORS[index]} />
                  ))}
                </Pie>
                <Tooltip formatter={(v) => `₹${v.toLocaleString("en-IN")}`} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
            <div className="chart-summary">
              <div className="chart-stat">
                <span className="dot income-dot"></span>
                <div>
                  <p className="stat-label">Total Income</p>
                  <p className="stat-value income-text">₹{income.toLocaleString("en-IN")}</p>
                </div>
              </div>
              <div className="chart-stat">
                <span className="dot expense-dot"></span>
                <div>
                  <p className="stat-label">Total Expenses</p>
                  <p className="stat-value expense-text">₹{expense.toLocaleString("en-IN")}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="card chart-card">
            <p className="form-title">Monthly Breakdown</p>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={monthlyData()} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `₹${v}`} />
                <Tooltip formatter={(v) => `₹${v.toLocaleString("en-IN")}`} />
                <Legend />
                <Bar dataKey="income"  name="Income"  fill="#16a34a" radius={[4,4,0,0]} />
                <Bar dataKey="expense" name="Expense" fill="#dc2626" radius={[4,4,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

        </div>
      )}
    </div>
  );
}

export default Chart;