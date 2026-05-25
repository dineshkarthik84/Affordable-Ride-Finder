import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { updateProfile, updatePreferences } from "../utils/api";
import toast from "react-hot-toast";

export default function Profile() {
  const { user, updateUser } = useAuth();
  const [profile, setProfile] = useState({ name: user.name, phone: user.phone || "" });
  const [prefs, setPrefs] = useState(user.preferences || { prioritize: "cost", vehicleTypes: ["auto", "bike", "cab"] });
  const [saving, setSaving] = useState(false);
  const [savingPrefs, setSavingPrefs] = useState(false);

  const handleProfileSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await updateProfile(profile);
      updateUser(res.data.user);
      toast.success("Profile updated!");
    } catch { toast.error("Failed to update profile"); }
    setSaving(false);
  };

  const handlePrefSave = async () => {
    setSavingPrefs(true);
    try {
      await updatePreferences(prefs);
      toast.success("Preferences saved!");
    } catch { toast.error("Failed to save preferences"); }
    setSavingPrefs(false);
  };

  const toggleVehicle = (type) => {
    setPrefs(p => ({
      ...p,
      vehicleTypes: p.vehicleTypes.includes(type)
        ? p.vehicleTypes.filter(t => t !== type)
        : [...p.vehicleTypes, type],
    }));
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h1 style={styles.title}>Profile & Settings</h1>

        <div style={styles.grid}>
          {/* Profile */}
          <div style={styles.card}>
            <h2 style={styles.cardTitle}>Personal Info</h2>
            <div style={styles.avatar}>{user.name?.charAt(0).toUpperCase()}</div>
            <p style={styles.email}>{user.email}</p>

            <form onSubmit={handleProfileSave} style={styles.form}>
              {[
                { name: "name", label: "Full Name", type: "text" },
                { name: "phone", label: "Phone Number", type: "tel" },
              ].map((f) => (
                <div key={f.name} style={styles.field}>
                  <label style={styles.label}>{f.label}</label>
                  <input
                    name={f.name} type={f.type}
                    value={profile[f.name]} onChange={e => setProfile({ ...profile, [e.target.name]: e.target.value })}
                    style={styles.input}
                  />
                </div>
              ))}
              <button type="submit" style={styles.btn} disabled={saving}>
                {saving ? "Saving..." : "Save Profile"}
              </button>
            </form>
          </div>

          {/* Preferences */}
          <div style={styles.card}>
            <h2 style={styles.cardTitle}>Ride Preferences</h2>

            <div style={styles.field}>
              <label style={styles.label}>Prioritize By</label>
              <div style={styles.chipGroup}>
                {["cost", "speed", "comfort", "rating"].map(opt => (
                  <button
                    key={opt}
                    style={{ ...styles.chip, ...(prefs.prioritize === opt ? styles.chipActive : {}) }}
                    onClick={() => setPrefs({ ...prefs, prioritize: opt })}
                  >
                    {opt === "cost" ? "💰" : opt === "speed" ? "⚡" : opt === "comfort" ? "🛋️" : "⭐"} {opt}
                  </button>
                ))}
              </div>
            </div>

            <div style={styles.field}>
              <label style={styles.label}>Vehicle Types</label>
              <div style={styles.chipGroup}>
                {["bike", "auto", "cab", "premium"].map(type => (
                  <button
                    key={type}
                    style={{ ...styles.chip, ...(prefs.vehicleTypes.includes(type) ? styles.chipActive : {}) }}
                    onClick={() => toggleVehicle(type)}
                  >
                    {type === "bike" ? "🏍️" : type === "auto" ? "🛺" : type === "cab" ? "🚗" : "🚙"} {type}
                  </button>
                ))}
              </div>
            </div>

            <button style={styles.btn} onClick={handlePrefSave} disabled={savingPrefs}>
              {savingPrefs ? "Saving..." : "Save Preferences"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: { padding: "40px 20px" },
  container: { maxWidth: "900px", margin: "0 auto" },
  title: { fontFamily: "'Syne', sans-serif", fontSize: "30px", fontWeight: 700, color: "#f1f5f9", marginBottom: "32px" },
  grid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" },
  card: { background: "#1e293b", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "20px", padding: "28px" },
  cardTitle: { fontFamily: "'Syne', sans-serif", fontSize: "18px", fontWeight: 700, color: "#f1f5f9", marginBottom: "20px" },
  avatar: {
    width: "64px", height: "64px", borderRadius: "50%",
    background: "linear-gradient(135deg, #6366f1, #818cf8)",
    display: "flex", alignItems: "center", justifyContent: "center",
    fontSize: "26px", fontWeight: 700, color: "#fff", marginBottom: "8px",
  },
  email: { color: "#64748b", fontSize: "14px", marginBottom: "24px" },
  form: { display: "flex", flexDirection: "column", gap: "16px" },
  field: { display: "flex", flexDirection: "column", gap: "8px", marginBottom: "16px" },
  label: { fontSize: "12px", fontWeight: 600, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.05em" },
  input: {
    background: "#334155", border: "1.5px solid rgba(255,255,255,0.08)", borderRadius: "12px",
    padding: "13px 16px", color: "#f1f5f9", fontFamily: "inherit", fontSize: "15px", outline: "none",
  },
  btn: {
    padding: "14px", background: "#6366f1", color: "#fff", border: "none",
    borderRadius: "12px", fontSize: "14px", fontWeight: 700, cursor: "pointer", marginTop: "8px",
  },
  chipGroup: { display: "flex", gap: "8px", flexWrap: "wrap" },
  chip: {
    background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)",
    color: "#94a3b8", padding: "9px 16px", borderRadius: "10px", cursor: "pointer",
    fontSize: "13px", fontWeight: 500, textTransform: "capitalize",
  },
  chipActive: { background: "rgba(99,102,241,0.15)", color: "#818cf8", borderColor: "rgba(99,102,241,0.4)" },
};
