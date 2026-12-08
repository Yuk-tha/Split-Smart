
function SummaryCards({ totalExpenses, expenseCount }) {
  const averageExpense =
    expenseCount > 0 ? totalExpenses / expenseCount : 0;

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(amount);

  const cards = [
    {
      title: "Total Expenses",
      amount: formatCurrency(totalExpenses),
      icon: "₹",
      description: "Combined spending",
      className: "blue-card",
    },
    {
      title: "Total Transactions",
      amount: expenseCount,
      icon: "↗",
      description: "Expenses recorded",
      className: "coral-card",
    },
    {
      title: "Average Expense",
      amount: formatCurrency(averageExpense),
      icon: "◷",
      description: "Average per transaction",
      className: "beige-card",
    },
  ];

  return (
    <section className="summary-grid">
      {cards.map((card) => (
        <div className={`summary-card ${card.className}`} key={card.title}>
          <div className="summary-card-top">
            <p>{card.title}</p>
            <span className="summary-icon">{card.icon}</span>
          </div>

          <h2>{card.amount}</h2>
          <p className="summary-description">{card.description}</p>
        </div>
      ))}
    </section>
  );
}

export default SummaryCards;
