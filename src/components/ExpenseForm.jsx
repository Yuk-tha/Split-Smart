
import { useState } from "react";

function ExpenseForm({ onAddExpense }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [paidBy, setPaidBy] = useState("");
  const [splitWith, setSplitWith] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !amount || Number(amount) <= 0 || !paidBy.trim()) {
      alert("Please fill in all required fields correctly.");
      return;
    }

    const participants = splitWith
      .split(",")
      .map((name) => name.trim())
      .filter(Boolean);

    onAddExpense({
      title: title.trim(),
      amount: Number(amount),
      category,
      paidBy: paidBy.trim(),
      splitWith: participants,
      date: new Date().toLocaleDateString("en-IN"),
    });

    setTitle("");
    setAmount("");
    setCategory("Food");
    setPaidBy("");
    setSplitWith("");
  };

  return (
    <section className="expense-form-card">
      <div className="section-heading">
        <div>
          <p className="section-eyebrow">NEW TRANSACTION</p>
          <h2>Add an Expense</h2>
        </div>
        <span className="form-heading-icon">＋</span>
      </div>

      <form onSubmit={handleSubmit} className="expense-form">
        <div className="form-group">
          <label htmlFor="expense-title">Expense Name</label>
          <input
            id="expense-title"
            type="text"
            placeholder="e.g. Dinner at restaurant"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="expense-amount">Amount (₹)</label>
            <input
              id="expense-amount"
              type="number"
              placeholder="Enter amount"
              min="0.01"
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="expense-category">Category</label>
            <select
              id="expense-category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option>Food</option>
              <option>Travel</option>
              <option>Shopping</option>
              <option>Entertainment</option>
              <option>Accommodation</option>
              <option>Other</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="paid-by">Paid By</label>
          <input
            id="paid-by"
            type="text"
            placeholder="Enter person's name"
            value={paidBy}
            onChange={(e) => setPaidBy(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="split-with">Split With</label>
          <input
            id="split-with"
            type="text"
            placeholder="e.g. Alex, Sarah, John"
            value={splitWith}
            onChange={(e) => setSplitWith(e.target.value)}
          />
          <small>Separate multiple names using commas.</small>
        </div>

        <button type="submit" className="add-expense-button">
          <span>＋</span> Add Expense
        </button>
      </form>
    </section>
  );
}

export default ExpenseForm;
