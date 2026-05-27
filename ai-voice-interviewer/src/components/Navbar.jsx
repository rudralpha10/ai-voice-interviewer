function Navbar() {
  return (
    <nav
      style={{
        width: "90%",
        margin: "20px auto",
        padding: "18px 30px",
        borderRadius: "20px",
        background: "#07122b",
        border: "1px solid #1e293b",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        color: "white",
      }}
    >
      <h1
        style={{
          fontSize: "34px",
          fontWeight: "bold",
        }}
      >
        🤖 MLVoiceAI
      </h1>

      <div
        style={{
          display: "flex",
          gap: "40px",
          fontSize: "20px",
        }}
      >
        <a href="#" style={linkStyle}>Features</a>
        <a href="#" style={linkStyle}>About</a>
        <a href="#" style={linkStyle}>Tech</a>
        <a href="#demo" style={linkStyle}>Demo</a>
      </div>

      <div
        style={{
          display: "flex",
          gap: "15px",
        }}
      >
        <button style={iconButton}>👤</button>
        <button style={iconButton}>💼</button>
      </div>
    </nav>
  );
}

const linkStyle = {
  color: "white",
  textDecoration: "none",
};

const iconButton = {
  width: "50px",
  height: "50px",
  borderRadius: "15px",
  border: "1px solid #334155",
  background: "#0f172a",
  color: "white",
  cursor: "pointer",
};

export default Navbar;