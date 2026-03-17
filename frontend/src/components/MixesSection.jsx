import { useEffect, useState } from "react";
import { API_BASE } from "../config.js";
import { OrnamentalDivider, Rivet } from "./Decorations.jsx";

export const MixesSection = () => {
  const [mixes, setMixes] = useState([]);

  useEffect(() => {
    fetch(`${API_BASE}/api/mixes`)
      .then((r) => r.json())
      .then(setMixes)
      .catch(() => {});
  }, []);

  return (
    <section
      style={{
        padding: "5rem 2rem",
        maxWidth: "900px",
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
          — PHONOGRAPHIC ARCHIVES —
        </div>
        <h2
          style={{
            fontFamily: "'Cinzel Decorative', serif",
            color: "#CFB53B",
            fontSize: "2.5rem",
            margin: 0,
          }}
        >
          MIXES & SETS
        </h2>
      </div>
      <OrnamentalDivider />
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(380px, 1fr))",
          gap: "1.5rem",
        }}
      >
        {mixes.map((mix) => (
          <div
            key={mix.id}
            style={{
              background:
                "linear-gradient(135deg, rgba(28,10,0,0.9), rgba(12,4,0,0.95))",
              border: "1px solid #3D2B0A",
              padding: "1.5rem",
              position: "relative",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: "8px",
                left: "8px",
              }}
            >
              <Rivet size={8} />
            </div>
            <div
              style={{
                position: "absolute",
                top: "8px",
                right: "8px",
              }}
            >
              <Rivet size={8} />
            </div>

            <div
              style={{
                display: "flex",
                gap: "1rem",
                alignItems: "center",
              }}
            >
              <div
                style={{
                  width: "64px",
                  height: "64px",
                  borderRadius: "50%",
                  flexShrink: 0,
                  background:
                    "conic-gradient(from 0deg, #0A0300, #2C1810, #0A0300, #1C0A00, #0A0300)",
                  border: "3px solid #3D2B0A",
                  boxShadow: "0 0 12px rgba(207,181,59,0.3)",
                  position: "relative",
                  animation: "spin 4s linear infinite",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    inset: "22px",
                    borderRadius: "50%",
                    background: "radial-gradient(#CFB53B, #8B6914)",
                  }}
                />
              </div>
              <div>
                <div
                  style={{
                    fontFamily: "'Cinzel Decorative', serif",
                    color: "#E8C84A",
                    fontSize: "0.9rem",
                    marginBottom: "0.25rem",
                  }}
                >
                  {mix.title}
                </div>
                <div
                  style={{
                    display: "flex",
                    gap: "0.5rem",
                    alignItems: "center",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "'Cinzel', serif",
                      fontSize: "0.55rem",
                      letterSpacing: "0.2em",
                      color: "#0A0300",
                      background:
                        "linear-gradient(to right, #8B6914, #CFB53B)",
                      padding: "2px 8px",
                    }}
                  >
                    {mix.genre}
                  </span>
                  <span style={{ color: "#6B5020", fontSize: "0.7rem" }}>
                    {mix.duration}
                  </span>
                  <span style={{ color: "#6B5020", fontSize: "0.7rem" }}>
                    {mix.year}
                  </span>
                </div>
              </div>
            </div>
            <a
              href={mix.soundcloudUrl}
              target="_blank"
              rel="noreferrer"
              style={{
                display: "block",
                marginTop: "1rem",
                textAlign: "center",
                padding: "8px",
                border: "1px solid #3D2B0A",
                fontFamily: "'Cinzel', serif",
                fontSize: "0.65rem",
                letterSpacing: "0.2em",
                color: "#9C7A3A",
                textDecoration: "none",
                transition: "all 0.2s",
              }}
            >
              ▶ LISTEN ON SOUNDCLOUD
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

