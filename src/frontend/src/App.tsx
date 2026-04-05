import AnalogClock from "./components/AnalogClock";

export default function App() {
  return (
    <div
      className="min-h-screen flex items-center justify-center"
      style={{ backgroundColor: "#0a0f1e" }}
    >
      <AnalogClock size={320} />
    </div>
  );
}
