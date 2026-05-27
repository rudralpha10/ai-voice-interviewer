import { Mic, BookOpen, MessageSquare, Heart, Shield } from "lucide-react";

function Features() {
  const features = [
    {
      icon: <Mic size={30} />,
      title: "Real-time AI Voice Interaction",
      desc: "Seamless voice conversations that mimic real professional interviews perfectly.",
      color: "#00d9ff",
    },
    {
      icon: <BookOpen size={30} />,
      title: "Beginner-friendly ML Questions",
      desc: "Curated question sets focused on fundamentals to help freshers excel.",
      color: "#3b82f6",
    },
    {
      icon: <MessageSquare size={30} />,
      title: "Instant Conversational Responses",
      desc: "No lag, zero latency interactions powered by cutting-edge voice models.",
      color: "#8b5cf6",
    },
    {
      icon: <Heart size={30} />,
      title: "Motivational Feedback",
      desc: "Receive encouraging tips and constructive criticism after every answer.",
      color: "#ff4fa3",
    },
    {
      icon: <Shield size={30} />,
      title: "Professional Simulation",
      desc: "Experience the pressure and etiquette of a real corporate ML interview.",
      color: "#00ffae",
    },
  ];

  return (
    <section
      id="features"
      style={{
        padding: "100px 10%",
        background: "#020617",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))",
          gap: "30px",
        }}
      >
        {features.map((item, index) => (
          <div
            key={index}
            style={{
              background: "#071028",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: "24px",
              padding: "35px",
              minHeight: "260px",
              transition: "0.3s",
              boxShadow: "0 0 20px rgba(0,0,0,0.3)",
            }}
          >
            <div
              style={{
                width: "70px",
                height: "70px",
                borderRadius: "20px",
                background: "#111c3b",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: item.color,
                marginBottom: "25px",
              }}
            >
              {item.icon}
            </div>

            <h2
              style={{
                color: "white",
                fontSize: "28px",
                marginBottom: "20px",
                lineHeight: "1.3",
              }}
            >
              {item.title}
            </h2>

            <p
              style={{
                color: "#94a3b8",
                fontSize: "18px",
                lineHeight: "1.8",
              }}
            >
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Features;