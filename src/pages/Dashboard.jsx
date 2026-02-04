import { Link, useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  // Get logged-in user
  const user = JSON.parse(localStorage.getItem("currentUser"));

  function logout() {
    localStorage.removeItem("currentUser");
    navigate("/");
  }

  return (
    <div className="container mt-4">
      <div className="card p-4 shadow">
        <h2>Welcome, {user.username} 👋</h2>
        <p className="text-muted">Role: {user.role}</p>

        <hr />

        <div className="d-flex gap-2 flex-wrap">
          <Link to="/products" className="btn btn-primary">
            📦 Products
          </Link>

          <Link to="/reports" className="btn btn-info">
            📊 Reports
          </Link>

          <Link to="/profile" className="btn btn-warning">
            👤 Profile
          </Link>

          <button onClick={logout} className="btn btn-danger">
            🚪 Logout
          </button>
        </div>

        <div className="mt-4">
          <h5>System Overview</h5>
          <ul>
            <li>Manage inventory products</li>
            <li>View stock and reports</li>
            <li>Check user profile</li>
            <li>Secure login system</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
