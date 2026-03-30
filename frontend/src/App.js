import { useState } from "react";

function App() {
  const [step, setStep] = useState(1);
  const [score, setScore] = useState(0);
  const [result, setResult] = useState("");
  const [data, setData] = useState([]);

  // Button styles
  const btnGreen = {
    margin: "10px",
    padding: "10px 20px",
    backgroundColor: "green",
    color: "white",
    border: "none",
    borderRadius: "5px"
  };

  const btnRed = {
    margin: "10px",
    padding: "10px 20px",
    backgroundColor: "red",
    color: "white",
    border: "none",
    borderRadius: "5px"
  };

  const btnBlue = {
    marginTop: "20px",
    padding: "10px 20px",
    backgroundColor: "#3498db",
    color: "white",
    border: "none",
    borderRadius: "5px"
  };

  // Logic
  const handleAnchoring = (choice) => {
    if (choice === "buy") {
      setResult("⚠️ Anchoring Bias Detected!");
    } else {
      setScore(score + 1);
      setResult("✅ Good Decision!");
    }
  };

  const handleConfirmation = (choice) => {
    if (choice === "trust") {
      setResult("⚠️ Confirmation Bias Detected!");
    } else {
      setScore(score + 1);
      setResult("✅ Independent Thinking!");
    }
  };

  const handleLoss = (choice) => {
    if (choice === "avoidLoss") {
      setResult("⚠️ Loss Aversion Detected!");
    } else {
      setScore(score + 1);
      setResult("✅ Balanced Decision!");
    }
  };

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

  // Save result to backend
  const saveResult = async () => {
    await fetch("http://localhost:5000/save", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        score: score,
        bias: (4 - score) * 25
      })
    });

    alert("Result Saved ✅");
  };

  // Fetch saved results
  const getResults = async () => {
    const res = await fetch("http://localhost:5000/results");
    const result = await res.json();
    setData(result);
  };

  return (
    <div style={{
      textAlign: "center",
      padding: "30px",
      fontFamily: "Arial",
      backgroundColor: "#f0f2f5",
      minHeight: "100vh"
    }}>
      <h1 style={{ color: "#2c3e50" }}>
        Behavioural Bias Detector 🎮
      </h1>

      <div style={{
        background: "white",
        padding: "25px",
        borderRadius: "12px",
        display: "inline-block",
        boxShadow: "0 0 10px rgba(0,0,0,0.1)"
      }}>
        <h2>Score: {score}</h2>

        {/* Step 1 */}
        {step === 1 && (
          <>
            <h3>Anchoring Bias</h3>
            <p>Initial Price: ₹100</p>
            <p>Current Price: ₹120</p>
            <p>Will you buy or sell?</p>

            <button style={btnGreen} onClick={() => handleAnchoring("buy")}>Buy</button>
            <button style={btnRed} onClick={() => handleAnchoring("sell")}>Sell</button>
          </>
        )}

        {/* Step 2 */}
        {step === 2 && (
          <>
            <h3>Confirmation Bias</h3>
            <p>News: "Stock will rise 📈"</p>
            <p>Do you trust or ignore?</p>

            <button style={btnGreen} onClick={() => handleConfirmation("trust")}>Trust</button>
            <button style={btnRed} onClick={() => handleConfirmation("ignore")}>Ignore</button>
          </>
        )}

        {/* Step 3 */}
        {step === 3 && (
          <>
            <h3>Loss Aversion</h3>
            <p>Would you avoid a sure loss or take a risky chance?</p>

            <button style={btnRed} onClick={() => handleLoss("avoidLoss")}>Avoid Loss</button>
            <button style={btnGreen} onClick={() => handleLoss("takeRisk")}>Take Risk</button>
          </>
        )}

        {/* Step 4 */}
        {step === 4 && (
          <>
            <h3>Herd Behaviour</h3>
            <p>80% of people are buying this stock</p>
            <p>Will you follow or decide independently?</p>

            <button style={btnRed} onClick={() => handleHerd("follow")}>Follow Crowd</button>
            <button style={btnGreen} onClick={() => handleHerd("independent")}>Decide Yourself</button>
          </>
        )}

        {/* Final Step */}
        {step === 5 && (
          <>
            <h2>Final Result</h2>
            <p>Your Score: {score}/4</p>
            <p>Bias Level: {(4 - score) * 25}%</p>

            {(4 - score) >= 3 && (
              <p style={{ color: "red" }}>
                ⚠️ High Bias Detected
              </p>
            )}

            {(4 - score) === 2 && (
              <p style={{ color: "orange" }}>
                ⚠️ Moderate Bias
              </p>
            )}

            {(4 - score) <= 1 && (
              <p style={{ color: "green" }}>
                ✅ Rational Decision Making
              </p>
            )}

            <button style={btnBlue} onClick={saveResult}>
              Save Result
            </button>

            <button style={btnBlue} onClick={getResults}>
              Show Saved Results
            </button>

            {/* Dashboard */}
            {data.map((item, index) => (
              <p key={index}>
                Score: {item.score} | Bias: {item.bias}%
              </p>
            ))}
          </>
        )}

        <h3>{result}</h3>

        {step < 5 && (
          <button style={btnBlue} onClick={nextStep}>
            Next
          </button>
        )}
      </div>
    </div>
  );
}

export default App;