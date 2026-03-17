export const AdminSection = () => {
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
          — ADMIN CONTROL ROOM —
        </div>
        <h2
          style={{
            fontFamily: "'Cinzel Decorative', serif",
            color: "#CFB53B",
            fontSize: "2.3rem",
            margin: 0,
          }}
        >
          ADMIN DASHBOARD
        </h2>
      </div>
      <p
        style={{
          fontFamily: "'IM Fell English', serif",
          color: "#C4A43A",
          lineHeight: 1.8,
          marginTop: "2rem",
        }}
      >
        This is a placeholder admin area. From here you can later add tools to
        manage events, mixes, and booking inquiries with full steampunk
        authority.
      </p>
    </section>
  );
}

