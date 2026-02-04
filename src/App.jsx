import { Routes, Route, Navigate } from "react-router-dom";

// Pages
import Login from "./pages/Login.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Products from "./pages/Products.jsx";
import Reports from "./pages/Reports.jsx";
import Profile from "./pages/Profile.jsx";

// Protect private pages
function PrivateRoute({ children }) {
  const user = localStorage.getItem("currentUser");
  return user ? children : <Navigate to="/" replace />;
}

export default function App() {
  return (
    <Routes>
      {/* Public Page */}
      <Route path="/" element={<Login />} />

      {/* Protected Pages */}
      <Route
        path="/dashboard"
        element={
          <PrivateRoute>
            <Dashboard />
          </PrivateRoute>
        }
      />

      <Route
        path="/products"
        element={
          <PrivateRoute>
            <Products />
          </PrivateRoute>
        }
      />

      <Route
        path="/reports"
        element={
          <PrivateRoute>
            <Reports />
          </PrivateRoute>
        }
      />

      <Route
        path="/profile"
        element={
          <PrivateRoute>
            <Profile />
          </PrivateRoute>
        }
      />

      {/* Redirect unknown URLs */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
