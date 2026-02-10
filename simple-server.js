require("dotenv").config();
const express = require("express");

console.log("[SIMPLE SERVER] Starting...");
const app = express();

app.use(express.json());

app.post("/test", (req, res) => {
  console.log("[SIMPLE SERVER] POST /test called!");
  res.json({ success: true, body: req.body });
});

app.listen(3001, () => {
  console.log("[SIMPLE SERVER] Running on port 3001");
});
