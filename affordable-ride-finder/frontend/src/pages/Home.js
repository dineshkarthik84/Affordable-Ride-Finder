import React from "react";
import { Link } from "react-router-dom";

const features = [
  { icon: "⚡", title: "Real-Time Comparison", desc: "Simultaneously fetches fares from Uber, Rapido, Ola & InDrive" },
  { icon: "🤖", title: "AI Price Prediction", desc: "ML algorithms forecast surge pricing to pick the best booking time" },
  { icon: "🗺️", title: "Route Optimization", desc: "Smart routing considers live traffic and distance for accuracy" },
  { icon: "💰", title: "Instant Savings", desc: "See exactly how much you save by choosing the cheapest option" },
  { icon: "📊", title: "Savings Dashboard", desc: "Track your total savings and booking patterns over time" },
  { icon: "❤️", title: "Saved Locations", desc: "Save home, office and frequent destinations for quick searches" },
];

const providers = [
  { name: "Uber", color: "#000", emoji: "🚗" },
  { name: "Rapido", color: "#FFD700", emoji: "🏍️" },
  { name: "Ola", color: "#43A047", emoji: "🛺" },
  { name: "InDrive", color: "#00C853", emoji: "🚖" },
];

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section style={styles.hero}>
        <div style={styles.heroBg} />
        <div style={styles.heroContent}>
          <div style={styles.heroTag}>🚀 Fare Comparison System</div>
          <h1 style={styles.heroTitle}>
            Find the <span style={styles.accent}>Cheapest Ride</span><br />in Seconds
          </h1>
          <p style={styles.heroSub}>
            Compare fares across Uber, Rapido, Ola & InDrive instantly.<br />
            No more switching apps — save time and money on every trip.
          </p>
          <div style={styles.heroCta}>
            <Link to="/compare" style={styles.ctaPrimary}>Compare Rides Now →</Link>
            <Link to="/register" style={styles.ctaSecondary}>Create Free Account</Link>
          </div>
          <div style={styles.providers}>
            {providers.map((p) => (
              <div key={p.name} style={{ ...styles.providerChip, background: p.color === "#FFD700" ? "#FFD700" : p.color }}>
                <span>{p.emoji}</span>
                <span style={{ color: p.color === "#FFD700" ? "#000" : "#fff", fontWeight: 600, fontSize: "13px" }}>{p.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section style={styles.statsSection}>
        {[
          { value: "4+", label: "Providers Compared" },
          { value: "₹120", label: "Avg Savings/Trip" },
          { value: "<2s", label: "Compare Speed" },
          { value: "100%", label: "Free to Use" },
        ].map((s) => (
          <div key={s.label} style={styles.statCard}>
            <div style={styles.statValue}>{s.value}</div>
            <div style={styles.statLabel}>{s.label}</div>
          </div>
        ))}
      </section>

      {/* Features */}
      <section style={styles.featuresSection}>
        <div style={{ textAlign: "center", marginBottom: "48px" }}>
          <h2 style={styles.sectionTitle}>Everything You Need</h2>
          <p style={styles.sectionSub}>Smart features to make every ride decision effortless</p>
        </div>
        <div style={styles.featuresGrid}>
          {features.map((f) => (
            <div key={f.title} style={styles.featureCard}>
              <div style={styles.featureIcon}>{f.icon}</div>
              <h3 style={styles.featureTitle}>{f.title}</h3>
              <p style={styles.featureDesc}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={styles.ctaSection}>
        <h2 style={styles.ctaTitle}>Ready to Save on Every Ride?</h2>
        <p style={styles.ctaSub}>Join thousands of smart commuters who never overpay for rides.</p>
        <Link to="/compare" style={styles.ctaPrimary}>Start Comparing for Free →</Link>
      </section>
    </div>
  );
}

const styles = {
  hero: { position: "relative", padding: "100px 24px 80px", textAlign: "center", overflow: "hidden" },
  heroBg: {
    position: "absolute", inset: 0, zIndex: 0,
    background: "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(99,102,241,0.15) 0%, transparent 70%)",
  },
  heroContent: { position: "relative", zIndex: 1, maxWidth: "700px", margin: "0 auto" },
  heroTag: {
    display: "inline-block", background: "rgba(99,102,241,0.12)", color: "#818cf8",
    padding: "6px 16px", borderRadius: "100px", fontSize: "13px", fontWeight: 600,
    border: "1px solid rgba(99,102,241,0.25)", marginBottom: "24px",
  },
  heroTitle: { fontFamily: "'Syne', sans-serif", fontSize: "clamp(36px, 6vw, 64px)", fontWeight: 800, lineHeight: 1.1, marginBottom: "20px", color: "#f1f5f9" },
  accent: { background: "linear-gradient(135deg, #6366f1, #818cf8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" },
  heroSub: { fontSize: "18px", color: "#94a3b8", lineHeight: 1.6, marginBottom: "36px" },
  heroCta: { display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap", marginBottom: "40px" },
  ctaPrimary: {
    background: "#6366f1", color: "#fff", textDecoration: "none",
    padding: "16px 32px", borderRadius: "14px", fontSize: "16px", fontWeight: 700,
    boxShadow: "0 0 30px rgba(99,102,241,0.4)",
  },
  ctaSecondary: {
    background: "rgba(255,255,255,0.05)", color: "#f1f5f9", textDecoration: "none",
    padding: "16px 32px", borderRadius: "14px", fontSize: "16px", fontWeight: 600,
    border: "1.5px solid rgba(255,255,255,0.1)",
  },
  providers: { display: "flex", gap: "10px", justifyContent: "center", flexWrap: "wrap" },
  providerChip: { display: "flex", alignItems: "center", gap: "6px", padding: "8px 16px", borderRadius: "100px" },
  statsSection: {
    display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1px",
    background: "rgba(255,255,255,0.05)", borderTop: "1px solid rgba(255,255,255,0.06)",
    borderBottom: "1px solid rgba(255,255,255,0.06)",
  },
  statCard: { padding: "40px 24px", textAlign: "center", background: "#0f172a" },
  statValue: { fontFamily: "'Syne', sans-serif", fontSize: "36px", fontWeight: 800, color: "#818cf8", marginBottom: "6px" },
  statLabel: { fontSize: "14px", color: "#64748b", fontWeight: 500 },
  featuresSection: { maxWidth: "1100px", margin: "0 auto", padding: "80px 24px" },
  sectionTitle: { fontFamily: "'Syne', sans-serif", fontSize: "36px", fontWeight: 700, color: "#f1f5f9", marginBottom: "12px" },
  sectionSub: { color: "#64748b", fontSize: "17px" },
  featuresGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "20px" },
  featureCard: { background: "#1e293b", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "16px", padding: "28px" },
  featureIcon: { fontSize: "32px", marginBottom: "14px" },
  featureTitle: { fontSize: "18px", fontWeight: 700, color: "#f1f5f9", marginBottom: "8px" },
  featureDesc: { fontSize: "14px", color: "#64748b", lineHeight: 1.6 },
  ctaSection: { textAlign: "center", padding: "80px 24px", background: "rgba(99,102,241,0.04)" },
  ctaTitle: { fontFamily: "'Syne', sans-serif", fontSize: "36px", fontWeight: 700, marginBottom: "12px", color: "#f1f5f9" },
  ctaSub: { color: "#64748b", fontSize: "17px", marginBottom: "32px" },
};
