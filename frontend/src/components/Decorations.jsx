export const Gear = ({ size = 60, className = "", speed = 8 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    className={className}
    style={{ animation: `spin ${speed}s linear infinite` }}
  >
    <defs>
      <radialGradient id="gearGrad" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#ff4fd8" />
        <stop offset="100%" stopColor="#3cf4ff" />
      </radialGradient>
    </defs>
    <path
      d="M50 15 L55 5 L45 5 Z M50 85 L55 95 L45 95 Z M15 50 L5 55 L5 45 Z M85 50 L95 55 L95 45 Z
             M25 25 L18 15 L12 22 Z M75 25 L82 15 L88 22 Z M25 75 L18 85 L12 78 Z M75 75 L82 85 L88 78 Z"
      fill="url(#gearGrad)"
    />
    <circle cx="50" cy="50" r="32" fill="url(#gearGrad)" />
    <circle cx="50" cy="50" r="20" fill="#1C0A00" />
    <circle cx="50" cy="50" r="8" fill="url(#gearGrad)" />
    {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, i) => (
      <rect
        key={i}
        x="47"
        y="18"
        width="6"
        height="16"
        rx="2"
        fill="url(#gearGrad)"
        transform={`rotate(${deg} 50 50)`}
      />
    ))}
  </svg>
);

export const SteamPipe = ({ horizontal = false }) => (
  <div
    style={{
      position: "relative",
      width: horizontal ? "100%" : "24px",
      height: horizontal ? "24px" : "100%",
      background: "linear-gradient(to bottom, #7b2cff, #ff4fd8, #3cf4ff)",
      borderRadius: "12px",
      boxShadow:
        "inset 0 2px 4px rgba(0,0,0,0.5), 0 0 8px rgba(207,181,59,0.3)",
    }}
  />
);

export const Rivet = ({ size = 12 }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: "50%",
      background: "radial-gradient(circle at 35% 35%, #ff4fd8, #3cf4ff)",
      boxShadow:
        "1px 1px 3px rgba(0,0,0,0.7), inset -1px -1px 2px rgba(0,0,0,0.4)",
      display: "inline-block",
    }}
  />
);

export const OrnamentalDivider = () => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      gap: "1rem",
      margin: "2rem 0",
    }}
  >
    <div
      style={{
        flex: 1,
        height: "1px",
        background: "linear-gradient(to right, transparent, #ff4fd8)",
      }}
    />
    <Gear size={28} speed={12} />
    <div style={{ width: "60px", height: "2px", background: "#3cf4ff" }} />
    <Gear size={20} speed={8} />
    <div
      style={{
        flex: 1,
        height: "1px",
        background: "linear-gradient(to left, transparent, #ff4fd8)",
      }}
    />
  </div>
);

export const SteamParticle = ({ style }) => (
  <div
    style={{
      position: "absolute",
      width: "4px",
      height: "4px",
      borderRadius: "50%",
      background: "rgba(207,181,59,0.6)",
      animation: `steamFloat ${2 + Math.random() * 3}s ease-out infinite`,
      animationDelay: `${Math.random() * 2}s`,
      ...style,
    }}
  />
);

