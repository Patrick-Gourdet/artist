import { useEffect, useState } from "react";
import { API_BASE } from "../config.js";
import { OrnamentalDivider, Rivet } from "./Decorations.jsx";

export const EventsSection = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_BASE}/api/events`)
      .then((r) => r.json())
      .then((data) => {
        setEvents(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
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
          — TRANSMISSION LOG —
        </div>
        <h2
          style={{
            fontFamily: "'Cinzel Decorative', serif",
            color: "#CFB53B",
            fontSize: "2.5rem",
            margin: 0,
          }}
        >
          TOUR DATES
        </h2>
      </div>
      <OrnamentalDivider />

      {loading ? (
        <div
          style={{
            textAlign: "center",
            color: "#9C7A3A",
            padding: "3rem",
            fontFamily: "'Cinzel', serif",
          }}
        >
          Consulting the oracle...
        </div>
      ) : (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
          }}
        >
          {events.map((event) => (
            <div
              key={event.id}
              style={{
                display: "grid",
                gridTemplateColumns: "100px 1fr auto",
                gap: "1.5rem",
                alignItems: "center",
                background:
                  "linear-gradient(135deg, rgba(28,10,0,0.8), rgba(18,4,0,0.9))",
                border: "1px solid #3D2B0A",
                padding: "1.5rem",
                position: "relative",
                clipPath:
                  "polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px))",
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
                  bottom: "8px",
                  right: "8px",
                }}
              >
                <Rivet size={8} />
              </div>

              <div
                style={{
                  textAlign: "center",
                  borderRight: "1px solid #3D2B0A",
                  paddingRight: "1.5rem",
                }}
              >
                <div
                  style={{
                    fontFamily: "'Cinzel Decorative', serif",
                    color: "#CFB53B",
                    fontSize: "1.8rem",
                    lineHeight: 1,
                  }}
                >
                  {new Date(event.eventDate).getDate()}
                </div>
                <div
                  style={{
                    fontFamily: "'Cinzel', serif",
                    color: "#9C7A3A",
                    fontSize: "0.6rem",
                    letterSpacing: "0.2em",
                  }}
                >
                  {new Date(event.eventDate)
                    .toLocaleString("en", { month: "short" })
                    .toUpperCase()}
                </div>
                <div
                  style={{
                    fontFamily: "'Cinzel', serif",
                    color: "#6B5020",
                    fontSize: "0.55rem",
                  }}
                >
                  {new Date(event.eventDate).getFullYear()}
                </div>
              </div>

              <div>
                <div
                  style={{
                    fontFamily: "'Cinzel Decorative', serif",
                    color: "#E8C84A",
                    fontSize: "1rem",
                    marginBottom: "0.25rem",
                  }}
                >
                  {event.title}
                </div>
                <div
                  style={{
                    fontFamily: "'Cinzel', serif",
                    color: "#9C7A3A",
                    fontSize: "0.75rem",
                  }}
                >
                  {event.venue} · {event.city}, {event.country}
                </div>
                {event.description && (
                  <div
                    style={{
                      color: "#6B5020",
                      fontSize: "0.7rem",
                      marginTop: "0.25rem",
                      fontStyle: "italic",
                    }}
                  >
                    {event.description}
                  </div>
                )}
              </div>

              <div>
                {event.isSoldOut ? (
                  <span
                    style={{
                      fontFamily: "'Cinzel', serif",
                      fontSize: "0.65rem",
                      letterSpacing: "0.15em",
                      color: "#6B5020",
                      border: "1px solid #3D2B0A",
                      padding: "6px 12px",
                    }}
                  >
                    SOLD OUT
                  </span>
                ) : (
                  <a
                    href={event.ticketUrl}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      fontFamily: "'Cinzel', serif",
                      fontSize: "0.65rem",
                      letterSpacing: "0.15em",
                      color: "#0A0300",
                      background:
                        "linear-gradient(135deg, #8B6914, #CFB53B)",
                      padding: "8px 16px",
                      textDecoration: "none",
                      display: "inline-block",
                      clipPath:
                        "polygon(4px 0, 100% 0, calc(100% - 4px) 100%, 0 100%)",
                    }}
                  >
                    TICKETS
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

