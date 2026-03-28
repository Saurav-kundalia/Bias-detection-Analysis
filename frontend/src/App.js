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
      setResult(" Anchoring Bias Detected!");
    } else {
      setResult(" Good Decision!");
      setScore(score + 1);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Behavioural Bias Detector 🎮</h1>

      <h2>Round: {round}</h2>
      <h3>Score: {score}</h3>

      <p>Initial Price: ₹{anchorPrice}</p>
      <p>Current Price: ₹{currentPrice}</p>

      <button onClick={() => handleChoice("buy")}>Buy</button>
      <button onClick={() => handleChoice("sell")}>Sell</button>

      <h3>{result}</h3>

      <button onClick={nextRound} style={{ marginTop: "10px" }}>
        Next Round
      </button>
    </div>
  );
}

export default App;