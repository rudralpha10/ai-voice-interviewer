function Hero() {
  return (
    <section
      style={{
        minHeight: "100vh",
        background:
          "radial-gradient(circle at center, rgba(0,150,255,0.18), #020617 55%)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        padding: "120px 10%",
      }}
    >
      <p
        style={{
          color: "#cbd5e1",
          fontSize: "20px",
          marginBottom: "20px",
          letterSpacing: "1px",
        }}
      >
        ✨ Revolutionizing ML Interviews for Freshers
      </p>

      <h1
        style={{
          fontSize: "110px",
          lineHeight: "1",
          fontWeight: "900",
          color: "white",
          marginBottom: "40px",
        }}
      >
        Practice Machine
        <br />
        Learning
        <br />
        <span
          style={{
            background: "linear-gradient(90deg,#00d9ff,#3b82f6)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Interviews with AI
        </span>
      </h1>

      <p
        style={{
          color: "#94a3b8",
          fontSize: "26px",
          maxWidth: "950px",
          lineHeight: "1.8",
          marginBottom: "50px",
        }}
      >
        Master your technical rounds with our futuristic voice-enabled AI
        interviewer. Tailored specifically for freshers to build confidence and
        ML expertise.
      </p>

      <div
        style={{
          display: "flex",
          gap: "25px",
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        <a href="#demo">
  <button
    style={{
      padding: "22px 45px",
      fontSize: "22px",
      borderRadius: "18px",
      border: "none",
      cursor: "pointer",
      color: "white",
      fontWeight: "bold",
      background: "linear-gradient(90deg,#2563eb,#7c3aed)",
      boxShadow: "0 0 30px rgba(59,130,246,0.5)",
    }}
  >
    ▶ Start Mock Interview
  </button>
</a>

        <button
          style={{
            padding: "22px 45px",
            fontSize: "22px",
            borderRadius: "18px",
            border: "1px solid rgba(255,255,255,0.1)",
            cursor: "pointer",
            color: "white",
            background: "#0f172a",
          }}
        >
          Explore Features
        </button>
      </div>
    </section>
  );
}

export default Hero;