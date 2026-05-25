import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "", phone: "" });
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password) return toast.error("Name, email and password are required");
    if (form.password.length < 6) return toast.error("Password must be at least 6 characters");
    setLoading(true);
    try {
      await register(form);
      toast.success("Account created! Welcome aboard 🎉");
      navigate("/dashboard");
    } catch (err) {
      toast.error(err.response?.data?.message || "Registration failed");
    }
    setLoading(false);
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.logoArea}>
          <div style={styles.logoIcon}>🚀</div>
          <h1 style={styles.title}>Create Account</h1>
          <p style={styles.sub}>Start saving on every ride today</p>
        </div>

        <form onSubmit={submit} style={styles.form}>
          {[
            { name: "name", label: "Full Name", type: "text", placeholder: "Your Name" },
            { name: "email", label: "Email", type: "email", placeholder: "you@email.com" },
            { name: "phone", label: "Phone (optional)", type: "tel", placeholder: "+91 98765 43210" },
            { name: "password", label: "Password", type: "password", placeholder: "Min 6 characters" },
          ].map((f) => (
            <div key={f.name} style={styles.field}>
              <label style={styles.label}>{f.label}</label>
              <input name={f.name} type={f.type} value={form[f.name]} onChange={handle}
                placeholder={f.placeholder} style={styles.input} />
            </div>
          ))}
          <button type="submit" style={styles.btn} disabled={loading}>
            {loading ? "Creating Account..." : "Create Account →"}
          </button>
        </form>

        <p style={styles.switch}>
          Already have an account? <Link to="/login" style={styles.link}>Login</Link>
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
