import { Gear } from "./Decorations.jsx";

export const Footer = () => (
  <footer
    style={{
      borderTop: "1px solid #311059",
      padding: "2rem",
      textAlign: "center",
      background: "#050014",
    }}
  >
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        gap: "1rem",
        marginBottom: "1rem",
      }}
    >
      <Gear size={20} speed={12} />
      <Gear size={14} speed={-8} />
      <Gear size={20} speed={15} />
    </div>
    <div
      style={{
        fontFamily: "'Cinzel', serif",
        color: "#6e5bff",
        fontSize: "0.6rem",
        letterSpacing: "0.3em",
      }}
    >
      © KRONOS AETHERIC RECORDINGS · ALL RIGHTS RESERVED · MMXXVI
    </div>
    <div
      style={{
        fontFamily: "'IM Fell English', serif",
        color: "#4b2f80",
        fontSize: "0.65rem",
        marginTop: "0.5rem",
        fontStyle: "italic",
      }}
    >
      "The gears of time turn for no mortal — but the music plays eternal."
    </div>
  </footer>
);

