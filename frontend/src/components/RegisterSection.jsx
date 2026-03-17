import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { OrnamentalDivider, Rivet } from "./Decorations.jsx";

export const RegisterSection = ({ onRegister }) => {
  const navigate = useNavigate();
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [status, setStatus] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!displayName || !email || !password || !confirmPassword) {
      setStatus({ type: "error", text: "All fields are required." });
      return;
    }
    if (password !== confirmPassword) {
      setStatus({ type: "error", text: "Passwords do not match." });
      return;
    }
    onRegister({ displayName, email, password, setStatus, navigate });
  };

  const inputStyle = {
    width: "100%",
    background: "rgba(28,10,0,0.8)",
    border: "1px solid #3D2B0A",
    color: "#CFB53B",
    fontFamily: "'IM Fell English', serif",
    fontSize: "0.9rem",
    padding: "12px 16px",
    outline: "none",
    boxSizing: "border-box",
    transition: "border-color 0.2s",
  };

  return (
    <section
      style={{
        padding: "5rem 2rem",
        maxWidth: "520px",
        margin: "0 auto",
      }}
    >
      <div style={{ textAlign: "center", marginBottom: "1rem" }}>
        <div
          style={{
            fontFamily: "'Cinzel', serif",
            color: "#9C7A3A",
            letterSpacing: "0.4em",
            fontSize: "0.65rem",
            marginBottom: "0.5rem",
          }}
        >
          — CREATE ACCESS BADGE —
        </div>
        <h2
          style={{
            fontFamily: "'Cinzel Decorative', serif",
            color: "#CFB53B",
            fontSize: "2.2rem",
            margin: 0,
          }}
        >
          REGISTER
        </h2>
      </div>
      <OrnamentalDivider />

      <div
        style={{
          background:
            "linear-gradient(135deg, rgba(28,10,0,0.9), rgba(12,4,0,0.95))",
          border: "1px solid #3D2B0A",
          padding: "2rem",
          position: "relative",
        }}
      >
        {[
          [8, 8],
          [0, 8],
          [8, 0],
          [0, 0],
        ].map(([b, r], i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              bottom: b || undefined,
              top: !b ? 10 : undefined,
              right: r || undefined,
              left: !r ? 10 : undefined,
            }}
          >
            <Rivet size={10} />
          </div>
        ))}

        <form
          onSubmit={handleSubmit}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "1.25rem",
          }}
        >
          <div>
            <label
              style={{
                fontFamily: "'Cinzel', serif",
                color: "#9C7A3A",
                fontSize: "0.6rem",
                letterSpacing: "0.2em",
                display: "block",
                marginBottom: "6px",
              }}
            >
              ARTIST NAME
            </label>
            <input
              style={inputStyle}
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder="Kronos"
            />
          </div>

          <div>
            <label
              style={{
                fontFamily: "'Cinzel', serif",
                color: "#9C7A3A",
                fontSize: "0.6rem",
                letterSpacing: "0.2em",
                display: "block",
                marginBottom: "6px",
              }}
            >
              TELEGRAPH ADDRESS
            </label>
            <input
              style={inputStyle}
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
            />
          </div>

          <div>
            <label
              style={{
                fontFamily: "'Cinzel', serif",
                color: "#9C7A3A",
                fontSize: "0.6rem",
                letterSpacing: "0.2em",
                display: "block",
                marginBottom: "6px",
              }}
            >
              ACCESS PHRASE
            </label>
            <input
              style={inputStyle}
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
          </div>

          <div>
            <label
              style={{
                fontFamily: "'Cinzel', serif",
                color: "#9C7A3A",
                fontSize: "0.6rem",
                letterSpacing: "0.2em",
                display: "block",
                marginBottom: "6px",
              }}
            >
              CONFIRM ACCESS PHRASE
            </label>
            <input
              style={inputStyle}
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="••••••••"
            />
          </div>

          {status && (
            <div
              style={{
                padding: "12px 16px",
                border: `1px solid ${
                  status.type === "success" ? "#4A8A3A" : "#8A3A3A"
                }`,
                background:
                  status.type === "success"
                    ? "rgba(74,138,58,0.1)"
                    : "rgba(138,58,58,0.1)",
                fontFamily: "'Cinzel', serif",
                fontSize: "0.7rem",
                letterSpacing: "0.1em",
                color:
                  status.type === "success" ? "#7AC96A" : "#C96A6A",
              }}
            >
              {status.text}
            </div>
          )}

          <button
            type="submit"
            style={{
              marginTop: "0.5rem",
              background: "linear-gradient(135deg, #8B6914, #CFB53B)",
              color: "#0A0300",
              border: "none",
              cursor: "pointer",
              fontFamily: "'Cinzel', serif",
              letterSpacing: "0.25em",
              fontSize: "0.75rem",
              padding: "14px",
              clipPath:
                "polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%)",
              fontWeight: "700",
              textTransform: "uppercase",
              transition: "all 0.2s",
            }}
          >
            CREATE PROFILE
          </button>
        </form>
      </div>
    </section>
  );
}

