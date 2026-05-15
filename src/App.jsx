import { useFinance } from "./context/FinanceContext";
import Dashboard from "./pages/Dashboard";

function App() {
  const { darkMode } = useFinance();

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <Dashboard />
    </div>
  );
}

export default App;