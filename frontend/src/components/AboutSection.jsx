import { OrnamentalDivider, Gear, Rivet } from "./Decorations.jsx";

export const AboutSection = () => (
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
          color: "#b3a4ff",
          letterSpacing: "0.4em",
          fontSize: "0.65rem",
          marginBottom: "0.5rem",
        }}
      >
      <img src="../assets/DJ_Profile_Pic.png" alt="Kronos Logo" style={{ width: "60px", height: "60px" }} />
      </div>
      <h2
        style={{
          fontFamily: "'Cinzel Decorative', serif",
          color: "#ff4fd8",
          fontSize: "2.5rem",
          margin: 0,
        }}
      >
        ABOUT
      </h2>
    </div>
    <OrnamentalDivider />
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "3rem",
        alignItems: "start",
      }}
    >
      <div style={{ position: "relative" }}>
        <div
          style={{
            width: "100%",
            paddingBottom: "120%",
            background: "linear-gradient(160deg, #12003b, #050014)",
            border: "2px solid #311059",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              color: "#3D2B0A",
            }}
          >
            <Gear size={120} speed={20} />
            <div
              style={{
                fontFamily: "'Cinzel', serif",
                fontSize: "0.65rem",
                color: "#6e5bff",
                letterSpacing: "0.2em",
                marginTop: "1rem",
              }}
            >
              ARTIST PHOTO
            </div>
          </div>
          {[
            "8px 8px",
            "calc(100% - 20px) 8px",
            "8px calc(100% - 20px)",
            "calc(100% - 20px) calc(100% - 20px)",
          ].map((pos, i) => (
            <div
              key={i}
              style={{
                position: "absolute",
                left: pos.split(" ")[0],
                top: pos.split(" ")[1],
              }}
            >
              <Rivet size={10} />
            </div>
          ))}
        </div>
      </div>
      <div>
        {[
          "Born from the machinery of underground culture, KRONOS has spent over 15 years engineering sonic experiences that blur the line between the mechanical and the mystical.",
          "His sets are architectural constructions — carefully layered, rhythmically precise, built with the patience of a clockmaker and the instinct of a born storyteller.",
          "From Tresor's legendary basement to sun-drenched Balearic terraces, KRONOS navigates across the full spectrum of electronic music, always guided by an unwavering dedication to the dancefloor.",
          "His productions appear on labels including Innervisions, Desolat, and his own imprint, the Aetheric Recordings collective.",
        ].map((text, i) => (
          <p
            key={i}
            style={{
              color: i === 0 ? "#ff9add" : "#a884ff",
              fontFamily: "'IM Fell English', serif",
              lineHeight: 1.8,
              marginBottom: "1.2rem",
              fontSize: i === 0 ? "1rem" : "0.9rem",
              fontStyle: i === 3 ? "italic" : "normal",
            }}
          >
            {text}
          </p>
        ))}
        <div
          style={{
            display: "flex",
            gap: "1.5rem",
            marginTop: "2rem",
          }}
        >
          {["Soundcloud", "Instagram", "Resident Advisor"].map((platform) => (
            <a
              key={platform}
              href="#"
              style={{
                fontFamily: "'Cinzel', serif",
                fontSize: "0.6rem",
                letterSpacing: "0.15em",
                color: "#3cf4ff",
                textDecoration: "none",
                borderBottom: "1px solid #7b2cff",
                paddingBottom: "2px",
              }}
            >
              {platform}
            </a>
          ))}
        </div>
      </div>
    </div>
  </section>
);

