const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let results = [];

// Save result
app.post("/save", (req, res) => {
  const data = req.body;
  results.push(data);
  res.send("Result saved");
});

// Get all results
app.get("/results", (req, res) => {
  res.json(results);
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});