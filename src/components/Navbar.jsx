import { useFinance } from "../context/FinanceContext";

function Navbar() {
  const { darkMode, setDarkMode, balance } = useFinance();

  return (
    <nav className="navbar">
      <div className="nav-left">
        <h1>💰 Finance Tracker</h1>
        <span className="nav-balance">
          Balance: ₹{balance.toLocaleString("en-IN")}
        </span>
      </div>
      <div className="nav-right">
        <span className="nav-date">
          {new Date().toLocaleDateString("en-IN", { month: "long", year: "numeric" })}
        </span>
        <button className="toggle-btn" onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "☀️ Light" : "🌙 Dark"}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;