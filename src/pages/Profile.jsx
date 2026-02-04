import { Link } from "react-router-dom";

export default function Profile() {
  const user = JSON.parse(localStorage.getItem("currentUser"));

  return (
    <div className="container mt-4">
      <div className="card p-4 shadow">
        <h2>👤 User Profile</h2>

        <p>
          <strong>Username:</strong> {user.username}
        </p>

        <p>
          <strong>Role:</strong> {user.role}
        </p>

        <p className="text-muted">
          This profile is stored locally using browser storage.
        </p>

        <Link to="/dashboard" className="btn btn-secondary mt-3">
          ⬅ Back Dashboard
        </Link>
      </div>
    </div>
  );
}
