export default function Header() {
  const bar = {
    background: "#e9e9e9",
    borderRadius: 6,
    padding: 8,
    display: "grid",
    gridTemplateColumns: "auto 1fr auto",
    gap: 12,
    alignItems: "center",
    marginBottom: 12,
  };

  const searchWrap = {
    position: "relative",
    display: "flex",
    alignItems: "center",
  };

  const icon = {
    position: "absolute",
    left: 10,
    pointerEvents: "none",
    fontSize: 14,
    opacity: 0.6,
  };

  const input = {
    width: "100%",
    padding: "8px 10px 8px 28px", 
    borderRadius: 8,
    border: "1px solid #ccc",
    outline: "none",
  };

  const actions = { display: "flex", gap: 8 };

  return (
    <header style={bar}>
      {/* LOGO */}
      <img src="/images/logo.jpg" alt="DEV@Deakin" style={{ height: 22 }} />

      {/* SEARCH bar */}
      <div style={searchWrap}>
        <span style={icon} aria-hidden="true">🔍</span>
        <input style={input} placeholder="Search.." aria-label="Search" />
      </div>

      {/* ACTION BUTTONS */}
      <div style={actions}>
        <button>Post</button>
        <button>Login</button>
      </div>
    </header>
  );
}

