
function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">S</div>
        <h2>SplitSmart</h2>
      </div>

      <div className="sidebar-section">
        <p className="sidebar-label">MENU</p>

        <nav className="sidebar-nav">
          <a href="#dashboard" className="nav-link active">
            <span>▦</span>
            Dashboard
          </a>

          <a href="#expenses" className="nav-link">
            <span>↗</span>
            Expenses
          </a>

          <a href="#friends" className="nav-link">
            <span>♙</span>
            Friends
          </a>

          <a href="#settlements" className="nav-link">
            <span>⇄</span>
            Settlements
          </a>
        </nav>
      </div>

      <div className="sidebar-bottom">
        <div className="profile-avatar">Y</div>
        <div>
          <h4>My Account</h4>
          <p>Personal Workspace</p>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
