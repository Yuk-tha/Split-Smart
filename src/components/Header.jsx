
function Header() {
  const today = new Date().toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <header className="dashboard-header">
      <div>
        <p className="header-greeting">WELCOME BACK 👋</p>
        <h1>Dashboard</h1>
        <p className="header-subtitle">
          Manage your shared expenses and stay on top of your spending.
        </p>
      </div>

      <div className="header-actions">
        <div className="date-display">
          <span>📅</span>
          <span>{today}</span>
        </div>

        <button className="notification-button" aria-label="Notifications">
          ♧
          <span className="notification-dot"></span>
        </button>

        <div className="header-avatar">Y</div>
      </div>
    </header>
  );
}

export default Header;
