import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Demo from "./components/Demo";

function App() {
  return (
    <div
      style={{
        background: "#020617",
        minHeight: "100vh",
      }}
    >
      <Navbar />
      <Hero />
      <Features />
      <Demo />
    </div>
  );
}

export default App;