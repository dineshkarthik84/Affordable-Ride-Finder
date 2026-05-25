import React from "react";

const providerColors = {
  Uber: { bg: "#000", text: "#fff", badge: "#1a1a1a" },
  Rapido: { bg: "#FFD700", text: "#000", badge: "#e6c200" },
  Ola: { bg: "#43A047", text: "#fff", badge: "#388E3C" },
  InDrive: { bg: "#00C853", text: "#fff", badge: "#00a844" },
};

const vehicleIcons = {
  bike: "🏍️", auto: "🛺", uberGo: "🚗", mini: "🚗",
  premier: "🚙", prime: "🚙", cab: "🚖",
};

export default function RideCard({ ride, isCheapest, rank }) {
  const colors = providerColors[ride.provider] || { bg: "#6366f1", text: "#fff" };

  return (
    <div style={{ ...styles.card, ...(isCheapest ? styles.cheapestCard : {}) }}>
      {isCheapest && <div style={styles.bestBadge}>⭐ Best Price</div>}
      {ride.isSurge && <div style={styles.surgeBadge}>⚡ Surge ×{ride.surgeMultiplier}</div>}

      <div style={styles.top}>
        <div style={styles.providerInfo}>
          <div style={{ ...styles.providerDot, background: colors.bg }}>
            <span style={{ color: colors.text, fontSize: "11px", fontWeight: 700 }}>
              {ride.provider.slice(0, 2).toUpperCase()}
            </span>
          </div>
          <div>
            <div style={styles.providerName}>{ride.provider}</div>
            <div style={styles.vehicleType}>
              {vehicleIcons[ride.vehicleType] || "🚗"} {ride.vehicleType}
            </div>
          </div>
        </div>
        <div style={styles.fareBlock}>
          <div style={styles.fare}>₹{ride.fare}</div>
          <div style={styles.fareLabel}>estimated</div>
        </div>
      </div>

      <div style={styles.meta}>
        <div style={styles.metaItem}>
          <span style={styles.metaIcon}>⏱</span>
          <span>{ride.eta} min ETA</span>
        </div>
        <div style={styles.metaItem}>
          <span style={styles.metaIcon}>📍</span>
          <span>{ride.distance} km</span>
        </div>
        <div style={styles.metaItem}>
          <span style={styles.metaIcon}>⏩</span>
          <span>{ride.duration} min</span>
        </div>
        <div style={styles.metaItem}>
          <span style={styles.metaIcon}>⭐</span>
          <span>{ride.rating}</span>
        </div>
      </div>

      {ride.promotions?.length > 0 && (
        <div style={styles.promo}>🎁 {ride.promotions[0]}</div>
      )}

      <a
        href={ride.deepLink}
        target="_blank"
        rel="noreferrer"
        style={{ ...styles.bookBtn, background: isCheapest ? "#6366f1" : "rgba(255,255,255,0.06)" }}
      >
        Book on {ride.provider} →
      </a>
    </div>
  );
}

const styles = {
  card: {
    background: "#1e293b",
    border: "1.5px solid rgba(255,255,255,0.07)",
    borderRadius: "16px",
    padding: "20px",
    position: "relative",
    transition: "border-color 0.2s, transform 0.2s",
    overflow: "hidden",
  },
  cheapestCard: {
    border: "1.5px solid rgba(99,102,241,0.5)",
    background: "rgba(99,102,241,0.06)",
  },
  bestBadge: {
    position: "absolute", top: "12px", right: "12px",
    background: "rgba(99,102,241,0.2)", color: "#818cf8",
    fontSize: "11px", fontWeight: 700, padding: "4px 10px", borderRadius: "100px",
  },
  surgeBadge: {
    position: "absolute", top: "12px", left: "12px",
    background: "rgba(245,158,11,0.15)", color: "#f59e0b",
    fontSize: "11px", fontWeight: 700, padding: "4px 10px", borderRadius: "100px",
  },
  top: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "16px", marginTop: "8px" },
  providerInfo: { display: "flex", gap: "12px", alignItems: "center" },
  providerDot: {
    width: "42px", height: "42px", borderRadius: "10px",
    display: "flex", alignItems: "center", justifyContent: "center",
  },
  providerName: { fontSize: "16px", fontWeight: 700, color: "#f1f5f9" },
  vehicleType: { fontSize: "13px", color: "#94a3b8", marginTop: "2px", textTransform: "capitalize" },
  fareBlock: { textAlign: "right" },
  fare: { fontSize: "26px", fontWeight: 800, color: "#f1f5f9" },
  fareLabel: { fontSize: "11px", color: "#64748b", textTransform: "uppercase", letterSpacing: "0.05em" },
  meta: { display: "flex", gap: "12px", flexWrap: "wrap", marginBottom: "14px" },
  metaItem: { display: "flex", gap: "5px", alignItems: "center", fontSize: "13px", color: "#94a3b8" },
  metaIcon: { fontSize: "14px" },
  promo: {
    background: "rgba(16,185,129,0.1)", color: "#10b981",
    fontSize: "12px", fontWeight: 600, padding: "6px 12px",
    borderRadius: "8px", marginBottom: "14px",
  },
  bookBtn: {
    display: "block", textAlign: "center", textDecoration: "none",
    color: "#f1f5f9", padding: "11px", borderRadius: "10px",
    fontSize: "14px", fontWeight: 600, transition: "opacity 0.2s",
  },
};
