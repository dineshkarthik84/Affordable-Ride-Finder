import React, { useEffect, useState } from "react";
import { getHistory, deleteHistory } from "../utils/api";
import toast from "react-hot-toast";

export default function History() {
  const [history, setHistory] = useState([]);
  const [pagination, setPagination] = useState({});
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  const fetchHistory = async (p = 1) => {
    setLoading(true);
    try {
      const res = await getHistory(p);
      setHistory(res.data.data);
      setPagination(res.data.pagination);
    } catch (err) {
      toast.error("Failed to load history");
    }
    setLoading(false);
  };

  useEffect(() => { fetchHistory(page); }, [page]);

  const handleDelete = async (id) => {
    try {
      await deleteHistory(id);
      setHistory((h) => h.filter((item) => item._id !== id));
      toast.success("Entry deleted");
    } catch { toast.error("Failed to delete"); }
  };

  if (loading) return <div style={styles.loader}><div className="spinner" /></div>;

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h1 style={styles.title}>Search History</h1>
        <p style={styles.sub}>All your past ride comparisons</p>

        {history.length === 0 ? (
          <div style={styles.empty}>
            <div style={{ fontSize: "48px", marginBottom: "16px" }}>📭</div>
            <p>No search history yet. Start comparing rides!</p>
          </div>
        ) : (
          <>
            <div style={styles.list}>
              {history.map((item) => (
                <div key={item._id} style={styles.card}>
                  <div style={styles.cardLeft}>
                    <div style={styles.route}>
                      <div style={styles.routeItem}>
                        <span style={styles.routeDot}>●</span>
                        <span style={styles.routeAddr}>{item.pickup.address}</span>
                      </div>
                      <div style={styles.routeConnector} />
                      <div style={styles.routeItem}>
                        <span style={{ ...styles.routeDot, color: "#ef4444" }}>■</span>
                        <span style={styles.routeAddr}>{item.dropoff.address}</span>
                      </div>
                    </div>
                  </div>
                  <div style={styles.cardMeta}>
                    <div style={styles.metaRow}>
                      <span style={styles.metaLabel}>Distance</span>
                      <span style={styles.metaVal}>{item.distance?.toFixed(1)} km</span>
                    </div>
                    {item.savedAmount > 0 && (
                      <div style={styles.savings}>💰 Saved ₹{Math.round(item.savedAmount)}</div>
                    )}
                    <div style={styles.date}>{new Date(item.searchedAt).toLocaleString()}</div>
                  </div>
                  <button style={styles.deleteBtn} onClick={() => handleDelete(item._id)}>✕</button>
                </div>
              ))}
            </div>

            {/* Pagination */}
            <div style={styles.pagination}>
              <button style={styles.pageBtn} disabled={page === 1} onClick={() => setPage(p => p - 1)}>← Prev</button>
              <span style={styles.pageInfo}>Page {pagination.page} of {pagination.pages}</span>
              <button style={styles.pageBtn} disabled={page >= pagination.pages} onClick={() => setPage(p => p + 1)}>Next →</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: { padding: "40px 20px" },
  loader: { display: "flex", justifyContent: "center", alignItems: "center", height: "60vh" },
  container: { maxWidth: "900px", margin: "0 auto" },
  title: { fontFamily: "'Syne', sans-serif", fontSize: "30px", fontWeight: 700, color: "#f1f5f9", marginBottom: "6px" },
  sub: { color: "#64748b", fontSize: "15px", marginBottom: "32px" },
  empty: { textAlign: "center", color: "#475569", padding: "60px 0", fontSize: "16px" },
  list: { display: "flex", flexDirection: "column", gap: "12px", marginBottom: "32px" },
  card: {
    background: "#1e293b", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "16px",
    padding: "20px 24px", display: "flex", gap: "20px", alignItems: "center",
  },
  cardLeft: { flex: 1 },
  route: { display: "flex", flexDirection: "column", gap: "0" },
  routeItem: { display: "flex", alignItems: "center", gap: "10px" },
  routeDot: { color: "#10b981", fontSize: "10px", flexShrink: 0 },
  routeAddr: { fontSize: "14px", color: "#cbd5e1" },
  routeConnector: { width: "1px", height: "10px", background: "rgba(255,255,255,0.1)", marginLeft: "5px" },
  cardMeta: { display: "flex", flexDirection: "column", gap: "4px", alignItems: "flex-end", flexShrink: 0 },
  metaRow: { display: "flex", gap: "8px", alignItems: "center" },
  metaLabel: { fontSize: "12px", color: "#64748b" },
  metaVal: { fontSize: "14px", color: "#94a3b8", fontWeight: 600 },
  savings: { fontSize: "12px", color: "#10b981", fontWeight: 700 },
  date: { fontSize: "11px", color: "#475569" },
  deleteBtn: {
    background: "rgba(239,68,68,0.1)", border: "none", color: "#ef4444",
    width: "32px", height: "32px", borderRadius: "8px", cursor: "pointer", fontSize: "13px", flexShrink: 0,
  },
  pagination: { display: "flex", justifyContent: "center", alignItems: "center", gap: "16px" },
  pageBtn: {
    background: "#1e293b", border: "1px solid rgba(255,255,255,0.08)",
    color: "#94a3b8", padding: "10px 20px", borderRadius: "10px", cursor: "pointer", fontSize: "14px",
  },
  pageInfo: { color: "#64748b", fontSize: "14px" },
};
