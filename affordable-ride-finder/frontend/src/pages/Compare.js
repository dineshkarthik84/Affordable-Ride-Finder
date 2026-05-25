import React, { useState } from "react";
import LocationInput from "../components/LocationInput";
import RideCard from "../components/RideCard";
import { compareRides } from "../utils/api";
import toast from "react-hot-toast";

const sortOptions = ["Cheapest First", "Fastest ETA", "Best Rated"];

export default function Compare() {
  const [pickup, setPickup] = useState(null);
  const [dropoff, setDropoff] = useState(null);
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [sortBy, setSortBy] = useState("Cheapest First");
  const [filterProvider, setFilterProvider] = useState("All");

  const handleCompare = async () => {
    if (!pickup || !dropoff) return toast.error("Please select pickup and dropoff locations");
    setLoading(true);
    try {
      const res = await compareRides({ pickup, dropoff });
      setResults(res.data.data);
      toast.success(`Found ${res.data.data.rideOptions.length} ride options!`);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to fetch rides");
    }
    setLoading(false);
  };

  const getSorted = () => {
    if (!results) return [];
    let rides = [...results.rideOptions];
    if (filterProvider !== "All") rides = rides.filter(r => r.provider === filterProvider);
    if (sortBy === "Cheapest First") rides.sort((a, b) => a.fare - b.fare);
    if (sortBy === "Fastest ETA") rides.sort((a, b) => a.eta - b.eta);
    if (sortBy === "Best Rated") rides.sort((a, b) => b.rating - a.rating);
    return rides;
  };

  const providers = results ? ["All", ...new Set(results.rideOptions.map(r => r.provider))] : ["All"];

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <div style={styles.header}>
          <h1 style={styles.title}>Compare Rides</h1>
          <p style={styles.subtitle}>Enter your route and instantly compare fares across all platforms</p>
        </div>

        {/* Search Panel */}
        <div style={styles.searchPanel}>
          <div style={styles.inputs}>
            <LocationInput label="📍 Pickup Location" value={pickup} onChange={setPickup} placeholder="Enter pickup address" />
            <div style={styles.swapLine}>
              <div style={styles.line} />
              <button style={styles.swapBtn} onClick={() => { const t = pickup; setPickup(dropoff); setDropoff(t); }}>⇅</button>
              <div style={styles.line} />
            </div>
            <LocationInput label="🏁 Dropoff Location" value={dropoff} onChange={setDropoff} placeholder="Enter destination address" />
          </div>
          <button style={styles.searchBtn} onClick={handleCompare} disabled={loading}>
            {loading ? <><span style={styles.spin}>⟳</span> Fetching Prices...</> : "🔍 Compare All Rides"}
          </button>
        </div>

        {/* Results */}
        {results && (
          <div style={styles.results}>
            {/* Summary */}
            <div style={styles.summary}>
              <div style={styles.summaryCard}>
                <div style={styles.sumLabel}>Distance</div>
                <div style={styles.sumValue}>{results.distance} km</div>
              </div>
              <div style={styles.summaryCard}>
                <div style={styles.sumLabel}>Est. Duration</div>
                <div style={styles.sumValue}>{results.duration} min</div>
              </div>
              <div style={styles.summaryCard}>
                <div style={styles.sumLabel}>Best Price</div>
                <div style={{ ...styles.sumValue, color: "#10b981" }}>₹{results.summary.cheapest.fare}</div>
              </div>
              <div style={styles.summaryCard}>
                <div style={styles.sumLabel}>You Save Up To</div>
                <div style={{ ...styles.sumValue, color: "#6366f1" }}>₹{results.summary.potentialSavings}</div>
              </div>
            </div>

            {/* Filters & Sort */}
            <div style={styles.controls}>
              <div style={styles.filterGroup}>
                {providers.map(p => (
                  <button
                    key={p}
                    style={{ ...styles.filterBtn, ...(filterProvider === p ? styles.filterActive : {}) }}
                    onClick={() => setFilterProvider(p)}
                  >{p}</button>
                ))}
              </div>
              <select style={styles.sortSelect} value={sortBy} onChange={e => setSortBy(e.target.value)}>
                {sortOptions.map(o => <option key={o}>{o}</option>)}
              </select>
            </div>

            {/* Ride Cards */}
            <div style={styles.ridesGrid}>
              {getSorted().map((ride, i) => (
                <RideCard key={`${ride.provider}-${ride.vehicleType}`} ride={ride} isCheapest={i === 0 && filterProvider === "All" && sortBy === "Cheapest First"} rank={i + 1} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: { padding: "40px 20px", minHeight: "100vh" },
  container: { maxWidth: "900px", margin: "0 auto" },
  header: { marginBottom: "32px" },
  title: { fontFamily: "'Syne', sans-serif", fontSize: "36px", fontWeight: 700, color: "#f1f5f9", marginBottom: "8px" },
  subtitle: { color: "#64748b", fontSize: "16px" },
  searchPanel: {
    background: "#1e293b", border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: "20px", padding: "28px", marginBottom: "32px",
  },
  inputs: { marginBottom: "20px", display: "flex", flexDirection: "column", gap: "0" },
  swapLine: { display: "flex", alignItems: "center", gap: "12px", margin: "8px 0" },
  line: { flex: 1, height: "1px", background: "rgba(255,255,255,0.06)" },
  swapBtn: {
    background: "#334155", border: "1px solid rgba(255,255,255,0.1)", color: "#94a3b8",
    width: "36px", height: "36px", borderRadius: "50%", cursor: "pointer", fontSize: "16px",
  },
  searchBtn: {
    width: "100%", padding: "16px", background: "#6366f1", color: "#fff",
    border: "none", borderRadius: "14px", fontSize: "16px", fontWeight: 700,
    cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
    boxShadow: "0 0 24px rgba(99,102,241,0.35)",
  },
  spin: { display: "inline-block", animation: "spin 0.8s linear infinite" },
  results: {},
  summary: { display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "12px", marginBottom: "24px" },
  summaryCard: { background: "#1e293b", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "14px", padding: "18px" },
  sumLabel: { fontSize: "12px", color: "#64748b", fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "6px" },
  sumValue: { fontSize: "22px", fontWeight: 800, color: "#f1f5f9" },
  controls: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px", gap: "12px", flexWrap: "wrap" },
  filterGroup: { display: "flex", gap: "8px", flexWrap: "wrap" },
  filterBtn: {
    background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)",
    color: "#94a3b8", padding: "8px 16px", borderRadius: "100px", cursor: "pointer",
    fontSize: "13px", fontWeight: 500,
  },
  filterActive: { background: "rgba(99,102,241,0.15)", color: "#818cf8", borderColor: "rgba(99,102,241,0.4)" },
  sortSelect: {
    background: "#1e293b", border: "1px solid rgba(255,255,255,0.08)",
    color: "#94a3b8", padding: "8px 14px", borderRadius: "10px",
    fontFamily: "inherit", fontSize: "13px", cursor: "pointer",
  },
  ridesGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "16px" },
};
