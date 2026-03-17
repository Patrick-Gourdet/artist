import { useNavigate } from "react-router-dom";
import { Gear, Rivet } from "./Decorations.jsx";

export const Hero = () => {
  const navigate = useNavigate();

  return (
    <section
      style={{
        minHeight: "100vh",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: `
      radial-gradient(ellipse at 20% 80%, rgba(123,44,255,0.4) 0%, transparent 55%),
      radial-gradient(ellipse at 80% 20%, rgba(60,244,255,0.35) 0%, transparent 55%),
      linear-gradient(160deg, #050014 0%, #090020 40%, #020008 100%)
    `,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%237b2cff' fill-opacity='0.15'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          opacity: 0.4,
        }}
      />

      <div
        style={{
          position: "absolute",
          top: "80px",
          left: "40px",
          opacity: 0.4,
        }}
      >
        <Gear size={120} speed={15} />
      </div>
      <div
        style={{
          position: "absolute",
          top: "80px",
          right: "40px",
          opacity: 0.3,
        }}
      >
        <Gear size={80} speed={-20} />
      </div>
      <div
        style={{
          position: "absolute",
          bottom: "80px",
          right: "60px",
          opacity: 0.35,
        }}
      >
        <Gear size={140} speed={25} />
      </div>
      <div
        style={{
          position: "absolute",
          bottom: "60px",
          left: "30px",
          opacity: 0.25,
        }}
      >
        <Gear size={60} speed={10} />
      </div>

      <div
        style={{
          position: "relative",
          zIndex: 10,
          textAlign: "center",
          maxWidth: "800px",
          padding: "0 2rem",
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.5rem",
            border: "1px solid #7b2cff",
            borderRadius: "2px",
            padding: "4px 16px",
            marginBottom: "2rem",
            background: "rgba(123,44,255,0.12)",
            fontFamily: "'Cinzel', serif",
            color: "#b3a4ff",
            fontSize: "0.65rem",
            letterSpacing: "0.3em",
          }}
        >
          <Rivet size={6} /> ARTIST PROFILE <Rivet size={6} />
        </div>

        <h1
          style={{
            fontFamily: "'Cinzel Decorative', serif",
            fontSize: "clamp(3rem, 10vw, 7rem)",
            lineHeight: 0.95,
            margin: "0 0 0.5rem",
            background:
              "linear-gradient(135deg, #ff4fd8 0%, #ffd6ff 35%, #3cf4ff 70%, #ff4fd8 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            filter: "drop-shadow(0 0 30px rgba(207,181,59,0.4))",
          }}
        >
          KRONOS
        </h1>

        <div
          style={{
            fontFamily: "'Cinzel', serif",
            color: "#b3a4ff",
            letterSpacing: "0.5em",
            fontSize: "0.8rem",
            marginBottom: "1.5rem",
          }}
        >
          ◆ TECH HOUSE · MINIMAL · DEEP UNDERGROUND ◆
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "2rem",
            marginBottom: "3rem",
            flexWrap: "wrap",
          }}
        >
          {[
            ["15+", "Years"],
            ["200+", "Events"],
            ["4M+", "Plays"],
          ].map(([num, label]) => (
            <div
              key={label}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              borderLeft: "2px solid #7b2cff",
                paddingLeft: "1rem",
              }}
            >
              <span
                style={{
                  fontFamily: "'Cinzel Decorative', serif",
                color: "#ff4fd8",
                  fontSize: "1.8rem",
                }}
              >
                {num}
              </span>
              <span
                style={{
                  fontFamily: "'Cinzel', serif",
                color: "#3cf4ff",
                  fontSize: "0.6rem",
                  letterSpacing: "0.2em",
                }}
              >
                {label}
              </span>
            </div>
          ))}
        </div>

        <div
          style={{
            display: "flex",
            gap: "1rem",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <button
            onClick={() => navigate("/events")}
            style={{
              background: "linear-gradient(135deg, #7b2cff, #3cf4ff)",
              color: "#050014",
              border: "none",
              cursor: "pointer",
              fontFamily: "'Cinzel', serif",
              letterSpacing: "0.2em",
              fontSize: "0.75rem",
              padding: "14px 32px",
              clipPath:
                "polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%)",
              fontWeight: "700",
              textTransform: "uppercase",
            }}
          >
            UPCOMING EVENTS
          </button>
          <button
            onClick={() => navigate("/book")}
            style={{
              background: "transparent",
              color: "#ff4fd8",
              border: "1px solid #7b2cff",
              cursor: "pointer",
              fontFamily: "'Cinzel', serif",
              letterSpacing: "0.2em",
              fontSize: "0.75rem",
              padding: "14px 32px",
              clipPath:
                "polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%)",
              textTransform: "uppercase",
            }}
          >
            BOOK NOW
          </button>
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "200px",
          background: "linear-gradient(to bottom, transparent, #050014)",
        }}
      />
    </section>
  );
}

