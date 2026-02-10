const express = require("express");
const router = express.Router();
const fs = require("fs");
const path = require("path");

const { fibonacciSeries } = require("../utils/fibonacci");
const { getPrimes } = require("../utils/prime");
const { calculateLCM } = require("../utils/lcm");
const { calculateHCF } = require("../utils/hcf");
const { askAI } = require("../utils/ai");

const EMAIL = "palak0593.be23@chitkara.edu.in";

// Helper to log to file and console
function logError(msg) {
  const logMsg = `[${new Date().toISOString()}] ${msg}\n`;
  fs.appendFileSync(path.join(__dirname, "../error.log"), logMsg);
  console.error(msg);
}

// Health check endpoint - tells us if the server is alive and ready
router.get("/health", (req, res) => {
  res.status(200).json({
    is_success: true,
    official_email: EMAIL
  });
});


// Main endpoint that handles all math and AI operations
router.post("/bfhl", (req, res) => {
  // Wrap entire handler in Promise to ensure we catch all errors
  Promise.resolve().then(async () => {
    const body = req.body;
    console.log("Processing POST /bfhl with body:", body);

    // Make sure we got something in the request
    if (!body || Object.keys(body).length === 0) {
      return res.status(400).json({
        is_success: false,
        message: "Request body is empty"
      });
    }

    if (Object.keys(body).length !== 1) {
      return res.status(400).json({
        is_success: false,
        message: "Send exactly one key among fibonacci, prime, lcm, hcf, AI"
      });
    }

    let data;

    // Handle fibonacci sequence generation
    if (body.fibonacci !== undefined) {
      if (typeof body.fibonacci !== "number" || body.fibonacci < 0) {
        return res.status(400).json({
          is_success: false,
          message: "Fibonacci input must be a positive number"
        });
      }

      data = fibonacciSeries(body.fibonacci);
    }

    // Filter prime numbers from an array
    else if (body.prime !== undefined) {
      if (!Array.isArray(body.prime)) {
        return res.status(400).json({
          is_success: false,
          message: "Prime input must be an array"
        });
      }

      data = getPrimes(body.prime);
    }

    // Calculate the least common multiple
    else if (body.lcm !== undefined) {
      if (!Array.isArray(body.lcm) || body.lcm.length === 0) {
        return res.status(400).json({
          is_success: false,
          message: "LCM input must be a non-empty array"
        });
      }

      data = calculateLCM(body.lcm);
    }

    // Calculate the highest common factor (greatest common divisor)
    else if (body.hcf !== undefined) {
      if (!Array.isArray(body.hcf) || body.hcf.length === 0) {
        return res.status(400).json({
          is_success: false,
          message: "HCF input must be a non-empty array"
        });
      }

      data = calculateHCF(body.hcf);
    }

    // Get AI-powered answer using Gemini API
    else if (body.AI !== undefined) {
      console.log("Handleing AI request...");
      if (typeof body.AI !== "string" || body.AI.trim() === "") {
        return res.status(400).json({
          is_success: false,
          message: "AI input must be a valid string"
        });
      }

      console.log("Calling askAI with query:", body.AI);
      data = await askAI(body.AI);
      console.log("Got AI response:", data);
    }

    // If none of the expected operations matched, something went wrong
    else {
      return res.status(400).json({
        is_success: false,
        message: "Invalid key provided"
      });
    }

    // Return the computed data back to the client
    console.log("Sending success response");
    return res.status(200).json({
      is_success: true,
      official_email: EMAIL,
      data: data
    });

  }).catch(error => {
    // This catch will handle ALL errors including async ones
    const errorMsg = error.message || String(error) || "Unknown error";
    logError(`Error in /bfhl: ${errorMsg}`);
    console.error("Route error caught:", error);

    // Only send response if not already sent
    if (!res.headersSent) {
      res.status(500).json({
        is_success: false,
        message: errorMsg
      });
    }
  });
});

module.exports = router;
