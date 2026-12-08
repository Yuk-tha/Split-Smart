
import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import SummaryCards from "./components/SummaryCards";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import "./App.css";

function App() {
  const [expenses, setExpenses] = useState([]);

  const addExpense = (expense) => {
    setExpenses((prev) => [
      { ...expense, id: Date.now() },
      ...prev,
    ]);
  };

  const deleteExpense = (id) => {
    setExpenses((prev) => prev.filter((expense) => expense.id !== id));
  };

  const totalExpenses = expenses.reduce(
    (total, expense) => total + Number(expense.amount),
    0
  );

  return (
    <div className="app-container">
      <Sidebar />

      <main className="main-content">
        <Header />

        <SummaryCards
          totalExpenses={totalExpenses}
          expenseCount={expenses.length}
        />

        <div className="dashboard-grid">
          <ExpenseForm onAddExpense={addExpense} />
          <ExpenseList
            expenses={expenses}
            onDeleteExpense={deleteExpense}
          />
        </div>
      </main>
    </div>
  );
}

export default App;
