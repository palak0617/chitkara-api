require("dotenv").config();
const axios = require("axios");

async function testAPI() {
  try {
    console.log("Testing AI endpoint...");
    const response = await axios.post("http://localhost:3000/bfhl", {
      AI: "What is the capital of France?"
    }, {
      validateStatus: () => true  // Don't throw on any status
    });
    console.log("Response Status:", response.status);
    console.log("Response Data:", JSON.stringify(response.data, null, 2));
  } catch (error) {
    console.error("Error:", error);
  }
  process.exit(0);
}

testAPI();
