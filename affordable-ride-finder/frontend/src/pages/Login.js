import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) return toast.error("Please fill in all fields");
    setLoading(true);
    try {
      await login(form.email, form.password);
      toast.success("Welcome back!");
      navigate("/dashboard");
    } catch (err) {
      toast.error(err.response?.data?.message || "Login failed");
    }
    setLoading(false);
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.logoArea}>
          <div style={styles.logoIcon}>🚖</div>
          <h1 style={styles.title}>Welcome Back</h1>
          <p style={styles.sub}>Login to track your savings and history</p>
        </div>

        <form onSubmit={submit} style={styles.form}>
          <div style={styles.field}>
            <label style={styles.label}>Email</label>
            <input name="email" type="email" value={form.email} onChange={handle}
              placeholder="you@email.com" style={styles.input} />
          </div>
          <div style={styles.field}>
            <label style={styles.label}>Password</label>
            <input name="password" type="password" value={form.password} onChange={handle}
              placeholder="••••••••" style={styles.input} />
          </div>
          <button type="submit" style={styles.btn} disabled={loading}>
            {loading ? "Logging in..." : "Login →"}
          </button>
        </form>

        <p style={styles.switch}>
          Don't have an account? <Link to="/register" style={styles.link}>Create one</Link>
        </p>
      </div>
    </div>
  );
}

const styles = {
  page: { display: "flex", alignItems: "center", justifyContent: "center", minHeight: "calc(100vh - 72px)", padding: "24px" },
  card: { width: "100%", maxWidth: "420px", background: "#1e293b", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "20px", padding: "40px" },
  logoArea: { textAlign: "center", marginBottom: "32px" },
  logoIcon: { fontSize: "40px", marginBottom: "12px" },
  title: { fontFamily: "'Syne', sans-serif", fontSize: "26px", fontWeight: 700, color: "#f1f5f9", marginBottom: "8px" },
  sub: { color: "#64748b", fontSize: "14px" },
  form: { display: "flex", flexDirection: "column", gap: "18px" },
  field: { display: "flex", flexDirection: "column", gap: "7px" },
  label: { fontSize: "12px", fontWeight: 600, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.05em" },
  input: {
    background: "#334155", border: "1.5px solid rgba(255,255,255,0.08)", borderRadius: "12px",
    padding: "14px 16px", color: "#f1f5f9", fontFamily: "inherit", fontSize: "15px", outline: "none",
  },
  btn: {
    marginTop: "8px", padding: "16px", background: "#6366f1", color: "#fff", border: "none",
    borderRadius: "14px", fontSize: "16px", fontWeight: 700, cursor: "pointer",
    boxShadow: "0 0 24px rgba(99,102,241,0.3)",
  },
  switch: { textAlign: "center", marginTop: "24px", color: "#64748b", fontSize: "14px" },
  link: { color: "#818cf8", textDecoration: "none", fontWeight: 600 },
};
