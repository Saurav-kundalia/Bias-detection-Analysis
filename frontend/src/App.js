import { useState } from "react";

function App() {
  const [step, setStep] = useState(1);
  const [score, setScore] = useState(0);
  const [result, setResult] = useState("");

  // Anchoring
  const anchorPrice = 100;
  const currentPrice = 120;

  const handleAnchoring = (choice) => {
    if (choice === "buy" && currentPrice > anchorPrice) {
      setResult("⚠️ Anchoring Bias Detected!");
    } else {
      setScore(score + 1);
      setResult("✅ Good Decision!");
    }
  };

  // Confirmation Bias
  const handleConfirmation = (choice) => {
    if (choice === "trust") {
      setResult("⚠️ Confirmation Bias Detected!");
    } else {
      setScore(score + 1);
      setResult("✅ Independent Thinking!");
    }
  };

  // Loss Aversion
  const handleLoss = (choice) => {
    if (choice === "avoidLoss") {
      setResult("⚠️ Loss Aversion Detected!");
    } else {
      setScore(score + 1);
      setResult("✅ Balanced Decision!");
    }
  };

  // Herd Behaviour
  const handleHerd = (choice) => {
    if (choice === "follow") {
      setResult("⚠️ Herd Behaviour Detected!");
    } else {
      setScore(score + 1);
      setResult("✅ Independent Decision!");
    }
  };

  const nextStep = () => {
    setStep(step + 1);
    setResult("");
  };

  return (
    <div style={{ textAlign: "center", padding: "30px" }}>
      <h1>Behavioural Bias Detector 🎮</h1>
      <h2>Score: {score}</h2>

      {/* STEP 1: Anchoring */}
      {step === 1 && (
        <>
          <h3>Anchoring Bias</h3>
          <p>Initial Price: ₹{anchorPrice}</p>
          <p>Current Price: ₹{currentPrice}</p>

          <button onClick={() => handleAnchoring("buy")}>Buy</button>
          <button onClick={() => handleAnchoring("sell")}>Sell</button>
        </>
      )}

      {/* STEP 2: Confirmation */}
      {step === 2 && (
        <>
          <h3>Confirmation Bias</h3>
          <p>News: "Stock will rise 📈"</p>

          <button onClick={() => handleConfirmation("trust")}>
            Trust News
          </button>
          <button onClick={() => handleConfirmation("ignore")}>
            Ignore News
          </button>
        </>
      )}

      {/* STEP 3: Loss Aversion */}
      {step === 3 && (
        <>
          <h3>Loss Aversion</h3>
          <p>Choose:</p>

          <button onClick={() => handleLoss("avoidLoss")}>
            Avoid Loss ₹50
          </button>
          <button onClick={() => handleLoss("takeRisk")}>
            Take Risk for Gain ₹50
          </button>
        </>
      )}

      {/* STEP 4: Herd Behaviour */}
      {step === 4 && (
        <>
          <h3>Herd Behaviour</h3>
          <p>80% people are buying this stock</p>

          <button onClick={() => handleHerd("follow")}>
            Follow Crowd
          </button>
          <button onClick={() => handleHerd("independent")}>
            Decide Yourself
          </button>
        </>
      )}

      {/* FINAL RESULT */}
      {step === 5 && (
        <>
          <h2>Final Result</h2>
          <p>Your Score: {score}/4</p>

          {score <= 2 && <p>⚠️ High Bias Detected</p>}
          {score > 2 && <p>✅ Good Decision Making</p>}
        </>
      )}

      <h3>{result}</h3>

      {step < 5 && (
        <button onClick={nextStep} style={{ marginTop: "20px" }}>
          Next
        </button>
      )}
    </div>
  );
}

export default App;