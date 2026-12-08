
function ExpenseList({ expenses, onDeleteExpense }) {
  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(amount);

  const categoryIcons = {
    Food: "🍕",
    Travel: "✈️",
    Shopping: "🛍️",
    Entertainment: "🎬",
    Accommodation: "🏨",
    Other: "📌",
  };

  return (
    <section className="expense-list-card" id="expenses">
      <div className="section-heading">
        <div>
          <p className="section-eyebrow">TRANSACTION HISTORY</p>
          <h2>Recent Expenses</h2>
        </div>

        <span className="expense-count">{expenses.length} Records</span>
      </div>

      {expenses.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">🧾</div>
          <h3>No expenses yet</h3>
          <p>Your expense transactions will appear here.</p>
        </div>
      ) : (
        <div className="expense-items">
          {expenses.map((expense) => (
            <div className="expense-item" key={expense.id}>
              <div className="expense-item-icon">
                {categoryIcons[expense.category] || "📌"}
              </div>

              <div className="expense-item-details">
                <h3>{expense.title}</h3>
                <p>
                  {expense.category} · Paid by {expense.paidBy}
                </p>
                <small>
                  {expense.date}
                  {expense.splitWith.length > 0 &&
                    ` · Split with ${expense.splitWith.join(", ")}`}
                </small>
              </div>

              <div className="expense-item-right">
                <strong>{formatCurrency(expense.amount)}</strong>
                <button
                  className="delete-expense-button"
                  onClick={() => onDeleteExpense(expense.id)}
                  aria-label={`Delete ${expense.title}`}
                  title="Delete expense"
                >
                  🗑
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default ExpenseList;

