function Header() {
  return (
    <header className="header">
      <div>
        <h1>Admin Dashboard</h1>
        <p>Manage your users in one place.</p>
      </div>

      <div className="admin-info">
        <span>👤</span>
        <span>Admin</span>
      </div>
    </header>
  );
}

export default Header;