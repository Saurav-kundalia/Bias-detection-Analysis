import { useState } from "react";

function App() {
  const [anchorPrice, setAnchorPrice] = useState(100);
  const [currentPrice, setCurrentPrice] = useState(120);
  const [result, setResult] = useState("");
  const [score, setScore] = useState(0);
  const [round, setRound] = useState(1);

  const nextRound = () => {
    const newAnchor = Math.floor(Math.random() * 200) + 50;
    const newCurrent = newAnchor + Math.floor(Math.random() * 50 - 25);

    setAnchorPrice(newAnchor);
    setCurrentPrice(newCurrent);
    setResult("");
    setRound(round + 1);
  };

  const handleChoice = (choice) => {
    if (choice === "buy" && currentPrice > anchorPrice) {
      setResult("⚠️ Anchoring Bias Detected!");
    } else {
      setResult("✅ Good Decision!");
      setScore(score + 1);
    }
  };

  return (
    <div style={{ textAlign: "center", padding: "30px", fontFamily: "Arial" }}>
      <h1 style={{ color: "#2c3e50" }}>Behavioural Bias Detector 🎮</h1>

      <div style={{
        background: "#f4f4f4",
        padding: "20px",
        borderRadius: "10px",
        display: "inline-block"
      }}>
        <h2>Round: {round}</h2>
        <h3>Score: {score}</h3>

        <p><b>Initial Price:</b> ₹{anchorPrice}</p>
        <p><b>Current Price:</b> ₹{currentPrice}</p>

        <button
          onClick={() => handleChoice("buy")}
          style={{
            margin: "10px",
            padding: "10px 20px",
            backgroundColor: "green",
            color: "white",
            border: "none",
            borderRadius: "5px"
          }}
        >
          Buy
        </button>

        <button
          onClick={() => handleChoice("sell")}
          style={{
            margin: "10px",
            padding: "10px 20px",
            backgroundColor: "red",
            color: "white",
            border: "none",
            borderRadius: "5px"
          }}
        >
          Sell
        </button>

        <h3>{result}</h3>

        <button
          onClick={nextRound}
          style={{
            marginTop: "15px",
            padding: "10px 20px",
            backgroundColor: "#7958ff",
            color: "white",
            border: "none",
            borderRadius: "5px"
          }}
        >
          Next Round
        </button>
      </div>
    </div>
  );
}

export default App;