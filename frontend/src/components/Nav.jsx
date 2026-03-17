import { NavLink, useNavigate } from "react-router-dom";
import { Gear, Rivet } from "./Decorations.jsx";

export const Nav = ({ isLoggedIn, isAdmin }) => {
  const navigate = useNavigate();
  const links = [
    { label: "Home", to: "/" },
    { label: "Events", to: "/events" },
    { label: "Mixes", to: "/mixes" },
    { label: "About", to: "/about" },
    { label: "Book", to: "/book" },
  ];

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        background: "rgba(5,0,20,0.9)",
        borderBottom: "2px solid #7b2cff",
        backdropFilter: "blur(12px)",
        padding: "0 2rem",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        height: "64px",
        boxShadow: "0 4px 24px rgba(123,44,255,0.45)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
        <Gear size={32} speed={10} />
        <span
          style={{
            fontFamily: "'Cinzel Decorative', serif",
            color: "#ff4fd8",
            fontSize: "1.1rem",
            letterSpacing: "0.2em",
          }}
        >
          KRONOS
        </span>
      </div>
      <div style={{ display: "flex", gap: "2rem", alignItems: "center" }}>
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            style={({ isActive }) => ({
              background: "none",
              border: "none",
              cursor: "pointer",
              fontFamily: "'Cinzel', serif",
              letterSpacing: "0.15em",
              fontSize: "0.75rem",
              textTransform: "uppercase",
              color: isActive ? "#3cf4ff" : "#b3a4ff",
              borderBottom: isActive
                ? "1px solid #3cf4ff"
                : "1px solid transparent",
              padding: "4px 0",
              transition: "all 0.2s",
              textDecoration: "none",
            })}
          >
            {link.label}
          </NavLink>
        ))}
        {isAdmin && (
          <NavLink
            to="/admin"
            style={({ isActive }) => ({
              background: "none",
              border: "1px solid #7b2cff",
              padding: "6px 14px",
              fontFamily: "'Cinzel', serif",
              letterSpacing: "0.18em",
              fontSize: "0.65rem",
              textTransform: "uppercase",
              cursor: "pointer",
              color: isActive ? "#050014" : "#f5e9ff",
              backgroundColor: isActive ? "#7b2cff" : "transparent",
              textDecoration: "none",
            })}
          >
            Admin
          </NavLink>
        )}
        <button
          onClick={() => navigate(isLoggedIn ? "/profile" : "/login")}
          style={{
            background: "none",
            border: "1px solid #7b2cff",
            padding: "6px 14px",
            fontFamily: "'Cinzel', serif",
            letterSpacing: "0.18em",
            fontSize: "0.65rem",
            textTransform: "uppercase",
            cursor: "pointer",
            color: "#f5e9ff",
          }}
        >
          {isLoggedIn ? "Profile" : "Login"}
        </button>
      </div>
      <div style={{ display: "flex", gap: "6px" }}>
        <Rivet />
        <Rivet />
        <Rivet />
      </div>
    </nav>
  );
};

