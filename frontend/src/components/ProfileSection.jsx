import { useState } from "react";
import { OrnamentalDivider } from "./Decorations.jsx";

export const ProfileSection = ({ user, onUpdate, onLogout }) => {
  const [profile, setProfile] = useState({
    name: user?.name ?? "",
    tagline:
      "Tech house, minimal & deep underground journeys engineered in brass and steam.",
    location: "Berlin, Germany",
    agencyEmail: user?.email ?? "",
  });

  const handleChange = (field, value) => {
    const next = { ...profile, [field]: value };
    setProfile(next);
    onUpdate(next);
  };

  return (
    <section
      style={{
        padding: "5rem 2rem",
        maxWidth: "800px",
        margin: "0 auto",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          gap: "1.5rem",
          alignItems: "center",
          marginBottom: "1rem",
        }}
      >
        <div>
          <div
            style={{
              fontFamily: "'Cinzel', serif",
              color: "#9C7A3A",
              letterSpacing: "0.4em",
              fontSize: "0.65rem",
              marginBottom: "0.5rem",
            }}
          >
            — ARTIST CONSOLE —
          </div>
          <h2
            style={{
              fontFamily: "'Cinzel Decorative', serif",
              color: "#CFB53B",
              fontSize: "2.3rem",
              margin: 0,
            }}
          >
            PROFILE
          </h2>
        </div>
        <button
          onClick={onLogout}
          style={{
            background: "transparent",
            color: "#C96A6A",
            border: "1px solid #8A3A3A",
            cursor: "pointer",
            fontFamily: "'Cinzel', serif",
            letterSpacing: "0.18em",
            fontSize: "0.65rem",
            padding: "10px 18px",
            textTransform: "uppercase",
          }}
        >
          Log out
        </button>
      </div>

      <OrnamentalDivider />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.2fr 1fr",
          gap: "2rem",
        }}
      >
        <div
          style={{
            background:
              "linear-gradient(135deg, rgba(28,10,0,0.95), rgba(5,1,0,1))",
            border: "1px solid #3D2B0A",
            padding: "2rem",
          }}
        >
          <Field
            label="Artist name"
            value={profile.name}
            onChange={(v) => handleChange("name", v)}
          />
          <Field
            label="Tagline"
            value={profile.tagline}
            onChange={(v) => handleChange("tagline", v)}
            multiline
          />
          <Field
            label="Home base"
            value={profile.location}
            onChange={(v) => handleChange("location", v)}
          />
          <Field
            label="Agency contact"
            value={profile.agencyEmail}
            onChange={(v) => handleChange("agencyEmail", v)}
          />
        </div>

        <div
          style={{
            background:
              "radial-gradient(circle at 0 0, rgba(207,181,59,0.15), transparent 55%), #0A0300",
            border: "1px solid #3D2B0A",
            padding: "1.75rem",
            fontFamily: "'IM Fell English', serif",
            color: "#C4A43A",
            fontSize: "0.95rem",
            lineHeight: 1.7,
          }}
        >
          <p
            style={{
              marginBottom: "0.8rem",
              fontSize: "1rem",
              color: "#E8C84A",
            }}
          >
            Public facing summary
          </p>
          <p style={{ marginBottom: "0.8rem" }}>
            <strong>{profile.name || "Kronos"}</strong> — {profile.tagline}
          </p>
          <p style={{ marginBottom: "0.8rem" }}>
            Operating primarily out of <strong>{profile.location}</strong>.
          </p>
          <p>
            For bookings and inquiries, dispatch telegrams to{" "}
            <strong>{profile.agencyEmail || user?.email}</strong>.
          </p>
        </div>
      </div>
    </section>
  );
};

const Field = ({ label, value, onChange, multiline = false }) => {
  const baseStyle = {
    width: "100%",
    background: "rgba(15,3,0,0.9)",
    border: "1px solid #3D2B0A",
    color: "#CFB53B",
    fontFamily: "'IM Fell English', serif",
    fontSize: "0.9rem",
    padding: "10px 14px",
    outline: "none",
    boxSizing: "border-box",
    marginBottom: "1.1rem",
  };

  return (
    <div>
      <label
        style={{
          fontFamily: "'Cinzel', serif",
          color: "#9C7A3A",
          fontSize: "0.6rem",
          letterSpacing: "0.2em",
          display: "block",
          marginBottom: "4px",
          textTransform: "uppercase",
        }}
      >
        {label}
      </label>
      {multiline ? (
        <textarea
          style={{ ...baseStyle, height: "96px", resize: "vertical" }}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      ) : (
        <input
          style={baseStyle}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
    </div>
  );
};

