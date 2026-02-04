import { useEffect, useState } from "react";
import { getReports } from "../api";

export default function Reports() {
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(null);

  const fetchReports = async () => {
    try {
      setLoading(true);
      const data = await getReports();
      setReport(data);
      setLastUpdated(new Date().toLocaleTimeString());
    } catch (err) {
      console.error("Failed to load reports", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  if (!report) {
    return (
      <div style={styles.center}>
        <div style={styles.loader}></div>
        <p>Loading Inventory Insights...</p>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      {/* Header */}
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>📊 Inventory Reports</h1>
          <p style={styles.subtitle}>
            Clean overview of your product and stock health
          </p>
        </div>

        <button onClick={fetchReports} style={styles.button}>
          {loading ? "Refreshing..." : "🔄 Refresh"}
        </button>
      </div>

      {/* Cards */}
      <div style={styles.grid}>
        <StatCard
          title="Total Products"
          value={report.totalProducts}
          color="#2563eb"
          emoji="📦"
        />
        <StatCard
          title="Total Stock"
          value={report.totalStock}
          color="#16a34a"
          emoji="🏬"
        />
        <StatCard
          title="Low Stock"
          value={report.lowStock}
          color="#dc2626"
          emoji="⚠️"
        />
      </div>

      {/* Footer */}
      <p style={styles.footer}>
        Last updated: {lastUpdated || "Just now"}
      </p>
    </div>
  );
}

/* Card Component */
function StatCard({ title, value, color, emoji }) {
  return (
    <div
      style={{
        ...styles.card,
        borderTop: `5px solid ${color}`,
      }}
    >
      <div style={styles.cardHeader}>
        <span style={styles.emoji}>{emoji}</span>
        <span style={styles.cardTitle}>{title}</span>
      </div>
      <div style={{ ...styles.cardValue, color }}>{value}</div>
    </div>
  );
}

/* Styles */
const styles = {
  page: {
    minHeight: "100vh",
    padding: "30px",
    background: "#f8fafc",
    color: "#0f172a",
    fontFamily: "Segoe UI, sans-serif",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "30px",
    flexWrap: "wrap",
    gap: "15px",
  },
  title: {
    fontSize: "32px",
    margin: 0,
  },
  subtitle: {
    color: "#475569",
  },
  button: {
    background: "#2563eb",
    border: "none",
    padding: "10px 18px",
    borderRadius: "10px",
    color: "white",
    cursor: "pointer",
    fontWeight: "bold",
    transition: "0.3s",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "25px",
  },
  card: {
    background: "white",
    borderRadius: "18px",
    padding: "25px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
    transition: "0.3s",
  },
  cardHeader: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginBottom: "15px",
  },
  cardTitle: {
    fontSize: "14px",
    color: "#64748b",
    letterSpacing: "1px",
    textTransform: "uppercase",
  },
  emoji: {
    fontSize: "28px",
  },
  cardValue: {
    fontSize: "40px",
    fontWeight: "bold",
  },
  footer: {
    marginTop: "30px",
    color: "#64748b",
    textAlign: "center",
  },
  center: {
    minHeight: "60vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    color: "#334155",
  },
  loader: {
    width: "50px",
    height: "50px",
    border: "5px solid #e2e8f0",
    borderTop: "5px solid #2563eb",
    borderRadius: "50%",
    animation: "spin 1s linear infinite",
    marginBottom: "15px",
  },
};
