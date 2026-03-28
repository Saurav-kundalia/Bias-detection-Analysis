import { useState } from "react";

function App() {
  const [result, setResult] = useState("");

  const anchorPrice = 100;
  const currentPrice = 120;

  const handleChoice = (choice) => {
    if (choice === "buy" && currentPrice > anchorPrice) {
      setResult("⚠️ Anchoring Bias Detected!");
    } else {
      setResult("✅ Good Decision!");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Behavioural Bias Detector 🎮</h1>

      <h2>Anchoring Bias Game</h2>

      <p>Initial Price: ₹{anchorPrice}</p>
      <p>Current Price: ₹{currentPrice}</p>

      <button onClick={() => handleChoice("buy")}>Buy</button>
      <button onClick={() => handleChoice("sell")}>Sell</button>

      <h3>{result}</h3>
    </div>
  );
}

export default App;