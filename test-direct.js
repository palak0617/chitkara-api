require("dotenv").config();
const { askAI } = require("./utils/ai");

async function testDirect() {
  try {
    console.log("Testing askAI function directly...");
    const result = await askAI("What is the capital of France?");
    console.log("Result:", result);
  } catch (error) {
    console.error("Error:", error.message);
    if (error.response?.data) {
      console.error("Response Data:", error.response.data);
    }
  }
  process.exit(0);
}

testDirect();
