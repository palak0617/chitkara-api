require("dotenv").config();

const express = require("express");
const cors = require("cors");

// Initialize the Express app
const app = express();

// Middleware setup
app.use(cors());
app.use(express.json());

// import routes BEFORE creating route handlers
const bfhlRoute = require("./routes/bfhl");

// Mount the router
app.use("/", bfhlRoute);

// Express error handling middleware (must be LAST)
app.use((err, req, res, next) => {
  console.error("[ERROR HANDLER] Error:", err.message);
  res.status(500).json({
    is_success: false,
    message: err?.message || "Internal server error"
  });
});

// Set the port
const PORT = process.env.PORT || 3000;

// Start the server
app.listen(PORT, () => {
  console.log(`[SERVER] Running on port ${PORT}`);
});

// Catch unhandled promise rejections
process.on('unhandledRejection', (reason, promise) => {
  console.error('[UNHANDLED REJECTION]:', reason);
});
