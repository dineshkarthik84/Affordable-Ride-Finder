import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getStats, getHistory } from "../utils/api";

export default function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [recentHistory, setRecentHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getStats(), getHistory(1)])
      .then(([statsRes, histRes]) => {
        setStats(statsRes.data.data);
        setRecentHistory(histRes.data.data.slice(0, 5));
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div style={styles.loader}><div className="spinner" /></div>;

  const summary = stats?.summary || {};
  const providerUsage = stats?.providerUsage || [];

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        {/* Welcome */}
        <div style={styles.welcome}>
          <div>
            <h1 style={styles.title}>Welcome back, {user.name.split(" ")[0]} 👋</h1>
            <p style={styles.sub}>Here's your ride savings overview</p>
          </div>
          <Link to="/compare" style={styles.compareBtn}>+ New Comparison</Link>
        </div>

        {/* Stats */}
        <div style={styles.statsGrid}>
          {[
            { label: "Total Searches", value: summary.totalSearches || 0, icon: "🔍", color: "#6366f1" },
            { label: "Total Savings", value: `₹${Math.round(summary.totalSavings || 0)}`, icon: "💰", color: "#10b981" },
            { label: "Avg Savings/Trip", value: `₹${Math.round(summary.avgSavings || 0)}`, icon: "📈", color: "#f59e0b" },
            { label: "Total Distance", value: `${Math.round(summary.totalDistance || 0)} km`, icon: "🗺️", color: "#818cf8" },
          ].map((s) => (
            <div key={s.label} style={styles.statCard}>
              <div style={{ ...styles.statIcon, background: s.color + "22" }}>{s.icon}</div>
              <div style={{ ...styles.statValue, color: s.color }}>{s.value}</div>
              <div style={styles.statLabel}>{s.label}</div>
            </div>
          ))}
        </div>

        <div style={styles.row}>
          {/* Provider Usage */}
          <div style={styles.panel}>
            <h2 style={styles.panelTitle}>Preferred Providers</h2>
            {providerUsage.length === 0
              ? <p style={styles.empty}>No bookings recorded yet</p>
              : providerUsage.map((p) => (
                  <div key={p._id} style={styles.providerRow}>
                    <span style={styles.providerName}>{p._id}</span>
                    <div style={styles.barWrap}>
                      <div style={{ ...styles.bar, width: `${(p.count / providerUsage[0].count) * 100}%` }} />
                    </div>
                    <span style={styles.providerCount}>{p.count}x</span>
                  </div>
                ))
            }
          </div>

          {/* Recent History */}
          <div style={styles.panel}>
            <div style={styles.panelHeader}>
              <h2 style={styles.panelTitle}>Recent Searches</h2>
              <Link to="/history" style={styles.viewAll}>View All →</Link>
            </div>
            {recentHistory.length === 0
              ? <p style={styles.empty}>No search history yet. <Link to="/compare" style={{ color: "#818cf8" }}>Compare rides!</Link></p>
              : recentHistory.map((h) => (
                  <div key={h._id} style={styles.historyRow}>
                    <div style={styles.historyRoute}>
                      <span style={styles.historyFrom}>📍 {h.pickup.address.slice(0, 30)}...</span>
                      <span style={styles.historyTo}>🏁 {h.dropoff.address.slice(0, 30)}...</span>
                    </div>
                    <div style={styles.historySaved}>
                      {h.savedAmount > 0 && <span style={styles.savings}>Saved ₹{Math.round(h.savedAmount)}</span>}
                      <span style={styles.historyDate}>{new Date(h.searchedAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                ))
            }
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: { padding: "40px 20px" },
  loader: { display: "flex", justifyContent: "center", alignItems: "center", height: "60vh" },
  container: { maxWidth: "1100px", margin: "0 auto" },
  welcome: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "32px", flexWrap: "wrap", gap: "16px" },
  title: { fontFamily: "'Syne', sans-serif", fontSize: "30px", fontWeight: 700, color: "#f1f5f9", marginBottom: "6px" },
  sub: { color: "#64748b", fontSize: "15px" },
  compareBtn: { background: "#6366f1", color: "#fff", textDecoration: "none", padding: "12px 24px", borderRadius: "12px", fontSize: "14px", fontWeight: 700 },
  statsGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "16px", marginBottom: "28px" },
  statCard: { background: "#1e293b", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "16px", padding: "24px", textAlign: "center" },
  statIcon: { width: "50px", height: "50px", borderRadius: "14px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "24px", margin: "0 auto 14px" },
  statValue: { fontSize: "28px", fontWeight: 800, marginBottom: "4px" },
  statLabel: { fontSize: "13px", color: "#64748b" },
  row: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" },
  panel: { background: "#1e293b", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "16px", padding: "24px" },
  panelHeader: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" },
  panelTitle: { fontFamily: "'Syne', sans-serif", fontSize: "17px", fontWeight: 700, color: "#f1f5f9" },
  viewAll: { color: "#6366f1", textDecoration: "none", fontSize: "13px", fontWeight: 600 },
  providerRow: { display: "flex", alignItems: "center", gap: "12px", marginBottom: "14px" },
  providerName: { fontSize: "14px", color: "#94a3b8", width: "70px", flexShrink: 0 },
  barWrap: { flex: 1, height: "8px", background: "rgba(255,255,255,0.06)", borderRadius: "100px", overflow: "hidden" },
  bar: { height: "100%", background: "linear-gradient(90deg, #6366f1, #818cf8)", borderRadius: "100px", transition: "width 0.6s" },
  providerCount: { fontSize: "13px", color: "#64748b", width: "28px", textAlign: "right" },
  historyRow: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderBottom: "1px solid rgba(255,255,255,0.05)" },
  historyRoute: { display: "flex", flexDirection: "column", gap: "3px" },
  historyFrom: { fontSize: "13px", color: "#94a3b8" },
  historyTo: { fontSize: "13px", color: "#64748b" },
  historySaved: { display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "4px" },
  savings: { fontSize: "12px", background: "rgba(16,185,129,0.12)", color: "#10b981", padding: "3px 8px", borderRadius: "6px", fontWeight: 600 },
  historyDate: { fontSize: "11px", color: "#475569" },
  empty: { color: "#475569", fontSize: "14px", textAlign: "center", padding: "24px 0" },
};
