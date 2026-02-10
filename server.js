require("dotenv").config();

const express = require("express");
const cors = require("cors");

// Initialize the Express app and set up CORS and JSON parsing
const app = express();

// Log at very top
console.log("[SERVER] Starting...");

// Allow requests from other domains (CORS)
app.use(cors());

// Configure JSON parsing with explicit error handler
const jsonParser = express.json();
app.use((req, res, next) => {
  jsonParser(req, res, (err) => {
    if (err) {
      console.error("[JSON PARSE ERROR]:", err.message);
      return res.status(400).json({ is_success: false, message: "JSON parse error" });
    }
    next();
  });
});

// THIS MUST be first - log all requests
app.use((req, res, next) => {
  console.log(`[REQUEST] ${req.method} ${req.path} - body:`, typeof req.body, req.body);
  next();
});

// Import our main API router with all the math and AI endpoints
const bfhlRoute = require("./routes/bfhl");
console.log("[SERVER] Routes loaded");

// Mount the router - all requests will go to our API endpoints
app.use("/", bfhlRoute);

// Express error handling middleware (must be last)
app.use((err, req, res, next) => {
  console.error("[ERROR HANDLER] Caught error:", {
    message: err?.message,
    stack: err?.stack
  });
  res.status(500).json({
    is_success: false,
    message: err?.message || "Internal server error"
  });
});

// Set the port from environment variable or default to 3000
const PORT = process.env.PORT || 3000;

// Start the server and listen for incoming requests
app.listen(PORT, () => {
  console.log(`[SERVER] Running on port ${PORT}`);
});

// Catch unhandled promise rejections
process.on('unhandledRejection', (reason, promise) => {
  console.error('[UNHANDLED REJECTION]:', reason);
});
