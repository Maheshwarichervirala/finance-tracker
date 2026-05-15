import Navbar from "../components/Navbar";
import SummaryCard from "../components/SummaryCard";
import TransactionForm from "../components/TransactionForm";
import TransactionList from "../components/TransactionList";
import Chart from "../components/Chart";
import BudgetGoal from "../components/BudgetGoal";
import { useFinance } from "../context/FinanceContext";

function Dashboard() {
  const { balance, income, expense } = useFinance();

  return (
    <div className="dashboard">
      <Navbar />
      <div className="container">
        <p className="page-title">Dashboard</p>

        <div className="summary-grid">
          <SummaryCard title="Total Balance" amount={balance} type="balance" />
          <SummaryCard title="Income"        amount={income}  type="income"  />
          <SummaryCard title="Expenses"      amount={expense} type="expense" />
        </div>

        <div className="main-grid">
          <div className="left-col">
            <TransactionForm />
            <BudgetGoal />
          </div>
          <TransactionList />
        </div>

        <Chart />
      </div>

      <footer className="footer">
        <p>💰 Finance Tracker · Built with React · {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
}

export default Dashboard;