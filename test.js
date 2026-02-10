require("dotenv").config();
const axios = require("axios");

async function testAI() {
  if (!process.env.GEMINI_API_KEY) {
    console.error("Missing GEMINI_API_KEY in environment");
    process.exit(1);
  }

  try {
    // First, let's fetch all available AI models from Google's API
    // This helps us pick one that actually supports content generation
    const listRes = await axios.get(
      `https://generativelanguage.googleapis.com/v1/models?key=${process.env.GEMINI_API_KEY}`
    );

    const models = listRes.data?.models || [];
    let chosenModel = null;

    for (const m of models) {
      const methods = m.supportedMethods || [];
      if (methods.includes('generateContent')) {
        chosenModel = m.name;
        break;
      }
    }

    if (!chosenModel && models.length > 0) {
      // Fallback strategy: if no model explicitly supports generateContent,
      // just use the first one available and hope for the best
      chosenModel = models[0].name;
    }

    if (!chosenModel) {
      console.error('No available models returned by ListModels:', listRes.data);
      return;
    }

    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1/${chosenModel}:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        contents: [{ parts: [{ text: "Capital of India? Answer in one word." }] }]
      }
    );

    if (!response.data || !response.data.candidates || !response.data.candidates[0]) {
      console.error("Unexpected API response:", response.data);
      return;
    }

    console.log(response.data.candidates[0].content.parts[0].text);
  } catch (err) {
    console.error(err.response?.data || err.message);
    process.exit(1);
  }
}

testAI();
