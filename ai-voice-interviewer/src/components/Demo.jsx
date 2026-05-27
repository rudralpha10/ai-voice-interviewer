import { useEffect } from "react";

function Demo() {

  useEffect(() => {

    const script = document.createElement("script");

    script.src =
      "https://omnidim.io/web_widget.js?secret_key=0c90489f2d7d59484c5c127d7982d640";

    script.async = true;

    script.id = "omnidimension-web-widget";

    document.body.appendChild(script);

  }, []);

  return (
    <div
      id="demo"
      style={{
        padding: "100px 0",
        background: "#020617",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <div
        id="omni-widget-component"
        style={{
          width: "70%",
          height: "500px",
          borderRadius: "30px",
          overflow: "hidden",
          background:
            "linear-gradient(135deg,#052e2b,#021c29)",
          border: "1px solid #134e4a",
          boxShadow:
            "0 0 40px rgba(0,255,200,0.1)",
        }}
      ></div>
    </div>
  );
}

export default Demo;