import { Link, useNavigate } from "react-router-dom";

export default function Sidebar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("currentUser"));

  function logout() {
    localStorage.removeItem("currentUser");
    navigate("/");
  }

  return (
    <div className="sidebar">
      <h3 className="sidebar-title">📦 Inventory</h3>

      <p className="sidebar-user">
        {user.username} ({user.role})
      </p>

      <nav>
        <Link to="/dashboard">🏠 Dashboard</Link>
        <Link to="/products">📦 Products</Link>
        <Link to="/reports">📊 Reports</Link>
        <Link to="/profile">👤 Profile</Link>
      </nav>

      <button onClick={logout} className="btn btn-sm btn-danger mt-auto">
        Logout
      </button>
    </div>
  );
}