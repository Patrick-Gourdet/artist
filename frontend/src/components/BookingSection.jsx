import { useState } from "react";
import { API_BASE } from "../config.js";
import { OrnamentalDivider, Rivet } from "./Decorations.jsx";

export const BookingSection = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    eventType: "Festival",
    message: "",
  });
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.message) {
      setStatus({ type: "error", text: "All fields are required." });
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/booking`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok) {
        setStatus({ type: "success", text: data.message });
        setForm({
          name: "",
          email: "",
          eventType: "Festival",
          message: "",
        });
      } else {
        setStatus({ type: "error", text: data.error });
      }
    } catch {
      setStatus({
        type: "error",
        text: "Transmission failed. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    width: "100%",
    background: "rgba(9,0,30,0.9)",
    border: "1px solid #311059",
    color: "#f5e9ff",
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
        maxWidth: "700px",
        margin: "0 auto",
      }}
    >
      <div style={{ textAlign: "center", marginBottom: "1rem" }}>
        <div
          style={{
            fontFamily: "'Cinzel', serif",
            color: "#b3a4ff",
            letterSpacing: "0.4em",
            fontSize: "0.65rem",
            marginBottom: "0.5rem",
          }}
        >
          — SEND A DISPATCH —
        </div>
        <h2
          style={{
            fontFamily: "'Cinzel Decorative', serif",
            color: "#ff4fd8",
            fontSize: "2.5rem",
            margin: 0,
          }}
        >
          BOOK KRONOS
        </h2>
      </div>
      <OrnamentalDivider />

        <div
          style={{
            background:
              "linear-gradient(135deg, rgba(8,0,40,0.95), rgba(3,0,20,0.98))",
            border: "1px solid #311059",
          padding: "2.5rem",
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

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "1.25rem",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "1rem",
            }}
          >
            <div>
              <label
                style={{
                  fontFamily: "'Cinzel', serif",
                  color: "#b3a4ff",
                  fontSize: "0.6rem",
                  letterSpacing: "0.2em",
                  display: "block",
                  marginBottom: "6px",
                }}
              >
                YOUR NAME
              </label>
              <input
                style={inputStyle}
                value={form.name}
                onChange={(e) =>
                  setForm((f) => ({ ...f, name: e.target.value }))
                }
                placeholder="Attendee name..."
              />
            </div>
            <div>
              <label
                style={{
                  fontFamily: "'Cinzel', serif",
                  color: "#b3a4ff",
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
                value={form.email}
                onChange={(e) =>
                  setForm((f) => ({ ...f, email: e.target.value }))
                }
                placeholder="your@email.com"
              />
            </div>
          </div>

          <div>
            <label
              style={{
                fontFamily: "'Cinzel', serif",
                color: "#b3a4ff",
                fontSize: "0.6rem",
                letterSpacing: "0.2em",
                display: "block",
                marginBottom: "6px",
              }}
            >
              EVENT TYPE
            </label>
            <select
              style={{ ...inputStyle, cursor: "pointer" }}
              value={form.eventType}
              onChange={(e) =>
                setForm((f) => ({ ...f, eventType: e.target.value }))
              }
            >
              {[
                "Festival",
                "Club Night",
                "Private Event",
                "Live Stream",
                "Residency",
                "Other",
              ].map((t) => (
                <option key={t} value={t} style={{ background: "#050014" }}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              style={{
                fontFamily: "'Cinzel', serif",
                color: "#b3a4ff",
                fontSize: "0.6rem",
                letterSpacing: "0.2em",
                display: "block",
                marginBottom: "6px",
              }}
            >
              YOUR MESSAGE
            </label>
            <textarea
              style={{
                ...inputStyle,
                height: "140px",
                resize: "vertical",
              }}
              value={form.message}
              onChange={(e) =>
                setForm((f) => ({ ...f, message: e.target.value }))
              }
              placeholder="Describe your event, date, location and any other details..."
            />
          </div>

          {status && (
            <div
              style={{
                padding: "12px 16px",
                border: `1px solid ${
                  status.type === "success" ? "#3cf4ff" : "#ff4fd8"
                }`,
                background:
                  status.type === "success"
                    ? "rgba(60,244,255,0.12)"
                    : "rgba(255,79,216,0.12)",
                fontFamily: "'Cinzel', serif",
                fontSize: "0.7rem",
                letterSpacing: "0.1em",
                color:
                  status.type === "success" ? "#3cf4ff" : "#ff9add",
              }}
            >
              {status.text}
            </div>
          )}

          <button
            onClick={handleSubmit}
            disabled={loading}
            style={{
              background: loading
                ? "#311059"
                : "linear-gradient(135deg, #7b2cff, #ff4fd8)",
              color: "#050014",
              border: "none",
              cursor: loading ? "not-allowed" : "pointer",
              fontFamily: "'Cinzel', serif",
              letterSpacing: "0.25em",
              fontSize: "0.75rem",
              padding: "16px",
              clipPath:
                "polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%)",
              fontWeight: "700",
              textTransform: "uppercase",
              transition: "all 0.2s",
            }}
          >
            {loading ? "TRANSMITTING..." : "SEND DISPATCH"}
          </button>
        </div>
      </div>
    </section>
  );
};

