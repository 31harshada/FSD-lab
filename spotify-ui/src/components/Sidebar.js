function Sidebar({
  playlists,
  activePlaylist,
  onSelectPlaylist,
  view,
  onSetView,
}) {
  const navItem = (label, icon, targetView) => {
    const active = view === targetView;
    return (
      <button
        onClick={() => onSetView(targetView)}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          width: "100%",
          padding: "10px 14px",
          background: active ? "rgba(255,255,255,0.1)" : "transparent",
          border: "none",
          borderRadius: "6px",
          color: active ? "#fff" : "#b3b3b3",
          fontSize: "14px",
          fontWeight: active ? 700 : 500,
          cursor: "pointer",
          textAlign: "left",
          transition: "all 0.15s",
        }}
        onMouseEnter={(e) => {
          if (!active) e.currentTarget.style.color = "#fff";
        }}
        onMouseLeave={(e) => {
          if (!active) e.currentTarget.style.color = "#b3b3b3";
        }}
      >
        <span style={{ fontSize: "20px" }}>{icon}</span>
        {label}
      </button>
    );
  };

  return (
    <aside
      style={{
        width: "240px",
        background: "#000",
        display: "flex",
        flexDirection: "column",
        padding: "0",
        overflowY: "auto",
        flexShrink: 0,
      }}
    >
      {/* Logo */}
      <div style={{ padding: "24px 20px 12px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <span style={{ fontSize: "26px" }}>🎧</span>
          <span
            style={{
              color: "#1db954",
              fontWeight: 800,
              fontSize: "20px",
              letterSpacing: "-0.5px",
            }}
          >
            Melodify
          </span>
        </div>
      </div>

      {/* Main Nav */}
      <nav style={{ padding: "8px 12px" }}>
        {navItem("Home", "🏠", "home")}
        {navItem("Library Manager", "📚", "manage")}
      </nav>

      <div
        style={{ height: "1px", background: "#282828", margin: "8px 20px" }}
      />

      {/* Playlists */}
      <div style={{ padding: "8px 12px" }}>
        <p
          style={{
            color: "#aaa",
            fontSize: "11px",
            textTransform: "uppercase",
            letterSpacing: "0.1em",
            fontWeight: 700,
            padding: "8px 14px 4px",
            margin: 0,
          }}
        >
          Playlists
        </p>
        {playlists.map((pl, i) => (
          <button
            key={i}
            onClick={() => {
              onSelectPlaylist(i);
              onSetView("home");
            }}
            style={{
              display: "block",
              width: "100%",
              padding: "8px 14px",
              background: "transparent",
              border: "none",
              color:
                activePlaylist === i && view === "home" ? "#fff" : "#b3b3b3",
              fontSize: "14px",
              fontWeight: activePlaylist === i && view === "home" ? 600 : 400,
              cursor: "pointer",
              textAlign: "left",
              borderRadius: "4px",
              transition: "color 0.15s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
            onMouseLeave={(e) => {
              e.currentTarget.style.color =
                activePlaylist === i && view === "home" ? "#fff" : "#b3b3b3";
            }}
          >
            {pl.name}
          </button>
        ))}
      </div>
    </aside>
  );
}

export default Sidebar;
