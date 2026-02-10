require("dotenv").config();
const express = require("express");
const axios = require("axios");

// Simplified server setup for testing
const app = express();
app.use(express.json());

// Request logger
app.use((req, res, next) => {
  console.log(`RECEIVED: ${req.method} ${req.path}`, req.body);
  next();
});

// Routes
app.get("/health", (req, res) => {
  res.json({ is_success: true });
});

app.post("/bfhl", async (req, res) => {
  try {
    console.log("POST handler called");
    const body = req.body;
    console.log("Body:", body);

    if (body.AI) {
      console.log("AI query:", body.AI);
      const { askAI } = require("./utils/ai");
      const result = await askAI(body.AI);
      console.log("AI result:", result);
      res.json({ is_success: true, data: result });
    } else {
      res.json({ is_success: false, message: "No AI query" });
    }
  } catch (err) {
    console.error("ERROR IN POST /bfhl:", err.message, err.stack);
    res.status(500).json({ is_success: false, message: err.message });
  }
});

// Start server
const server = app.listen(4000, async () => {
  console.log("Test server started on port 4000");
  
  try {
    console.log("Making test request...");
    const response = await axios.post("http://localhost:4000/bfhl", {
      AI: "What is 2+2?"
    });
    console.log("Response:", response.data);
  } catch (err) {
    console.error("Request error:", err.response?.data || err.message);
  } finally {
    server.close();
    process.exit(0);
  }
});
