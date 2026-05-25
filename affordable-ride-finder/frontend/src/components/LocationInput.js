import React, { useState, useEffect, useRef } from "react";
import { geocodeAddress } from "../utils/api";

export default function LocationInput({ label, value, onChange, placeholder }) {
  const [query, setQuery] = useState(value?.address || "");
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const debounce = useRef(null);
  const wrapRef = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleChange = (e) => {
    const val = e.target.value;
    setQuery(val);
    clearTimeout(debounce.current);
    if (val.length < 2) { setSuggestions([]); setOpen(false); return; }
    debounce.current = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await geocodeAddress(val);
        setSuggestions(res.data.results || []);
        setOpen(true);
      } catch { setSuggestions([]); }
      setLoading(false);
    }, 400);
  };

  const select = (item) => {
    setQuery(item.address);
    onChange({ address: item.address, lat: item.lat, lng: item.lng });
    setSuggestions([]);
    setOpen(false);
  };

  return (
    <div style={{ position: "relative" }} ref={wrapRef}>
      <label style={styles.label}>{label}</label>
      <div style={styles.inputWrap}>
        <span style={styles.icon}>{label.includes("Pickup") ? "📍" : "🏁"}</span>
        <input
          style={styles.input}
          value={query}
          onChange={handleChange}
          placeholder={placeholder || `Enter ${label}`}
          onFocus={() => suggestions.length > 0 && setOpen(true)}
        />
        {loading && <span style={styles.spinner}>⟳</span>}
      </div>
      {open && suggestions.length > 0 && (
        <div style={styles.dropdown}>
          {suggestions.map((s, i) => (
            <div key={i} style={styles.suggestionItem} onClick={() => select(s)}>
              <span style={styles.sugIcon}>📍</span>
              <span style={styles.sugText}>{s.address}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  label: { display: "block", fontSize: "12px", fontWeight: 600, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "8px" },
  inputWrap: { position: "relative", display: "flex", alignItems: "center" },
  icon: { position: "absolute", left: "14px", fontSize: "16px", zIndex: 1 },
  input: {
    width: "100%", background: "#334155", border: "1.5px solid rgba(255,255,255,0.08)",
    borderRadius: "12px", padding: "14px 16px 14px 44px",
    color: "#f1f5f9", fontFamily: "inherit", fontSize: "15px", outline: "none",
    transition: "border-color 0.2s",
  },
  spinner: { position: "absolute", right: "14px", color: "#94a3b8", animation: "spin 0.8s linear infinite" },
  dropdown: {
    position: "absolute", top: "calc(100% + 6px)", left: 0, right: 0, zIndex: 100,
    background: "#1e293b", border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: "12px", overflow: "hidden", boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
  },
  suggestionItem: {
    display: "flex", alignItems: "center", gap: "10px",
    padding: "12px 16px", cursor: "pointer", transition: "background 0.15s",
  },
  sugIcon: { fontSize: "14px", flexShrink: 0 },
  sugText: { fontSize: "14px", color: "#cbd5e1" },
};
