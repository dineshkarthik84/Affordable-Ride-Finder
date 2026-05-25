import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    toast.success("Logged out successfully");
    navigate("/");
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav style={styles.nav}>
      <div style={styles.inner}>
        <Link to="/" style={styles.logo}>
          🚖 <span style={styles.logoText}>RideFinder</span>
        </Link>

        <div style={styles.links}>
          <Link to="/" style={{ ...styles.link, ...(isActive("/") ? styles.activeLink : {}) }}>Home</Link>
          <Link to="/compare" style={{ ...styles.link, ...(isActive("/compare") ? styles.activeLink : {}) }}>Compare</Link>
          {user && (
            <>
              <Link to="/dashboard" style={{ ...styles.link, ...(isActive("/dashboard") ? styles.activeLink : {}) }}>Dashboard</Link>
              <Link to="/history" style={{ ...styles.link, ...(isActive("/history") ? styles.activeLink : {}) }}>History</Link>
            </>
          )}
        </div>

        <div style={styles.actions}>
          {user ? (
            <>
              <Link to="/profile" style={styles.avatar}>{user.name?.charAt(0).toUpperCase()}</Link>
              <button onClick={handleLogout} style={styles.logoutBtn}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" style={styles.loginBtn}>Login</Link>
              <Link to="/register" style={styles.registerBtn}>Sign Up</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
    background: "rgba(15, 23, 42, 0.9)", backdropFilter: "blur(20px)",
    borderBottom: "1px solid rgba(255,255,255,0.08)", height: "72px",
  },
  inner: {
    maxWidth: "1200px", margin: "0 auto", padding: "0 24px",
    height: "100%", display: "flex", alignItems: "center", justifyContent: "space-between",
  },
  logo: { display: "flex", alignItems: "center", gap: "8px", textDecoration: "none", fontSize: "20px" },
  logoText: { fontFamily: "'Syne', sans-serif", fontWeight: 700, color: "#f1f5f9" },
  links: { display: "flex", gap: "8px" },
  link: {
    color: "#94a3b8", textDecoration: "none", padding: "8px 14px",
    borderRadius: "8px", fontSize: "14px", fontWeight: 500, transition: "color 0.2s",
  },
  activeLink: { color: "#818cf8", background: "rgba(99,102,241,0.1)" },
  actions: { display: "flex", alignItems: "center", gap: "10px" },
  avatar: {
    width: "36px", height: "36px", borderRadius: "50%",
    background: "linear-gradient(135deg, #6366f1, #818cf8)",
    display: "flex", alignItems: "center", justifyContent: "center",
    color: "#fff", fontWeight: 700, fontSize: "15px", textDecoration: "none",
    cursor: "pointer",
  },
  logoutBtn: {
    background: "transparent", border: "1.5px solid rgba(255,255,255,0.1)",
    color: "#94a3b8", padding: "8px 16px", borderRadius: "8px",
    cursor: "pointer", fontSize: "13px", fontWeight: 500,
  },
  loginBtn: {
    color: "#94a3b8", textDecoration: "none", padding: "8px 16px",
    fontSize: "14px", fontWeight: 500,
  },
  registerBtn: {
    background: "#6366f1", color: "#fff", textDecoration: "none",
    padding: "9px 20px", borderRadius: "10px", fontSize: "14px", fontWeight: 600,
    boxShadow: "0 0 16px rgba(99,102,241,0.3)",
  },
};
