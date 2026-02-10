require("dotenv").config();
const axios = require("axios");

// Ask a question to the AI and get a concise answer
// This function communicates with Google's Gemini API
async function askAI(question) {
  try {
    // First, check if we have the API key
    if (!process.env.GEMINI_API_KEY) {
      throw new Error("Missing GEMINI_API_KEY in environment variables");
    }

    // Fetch the list of available models from the Gemini API
    // This ensures we use a model that actually supports generateContent
    const listRes = await axios.get(
      `https://generativelanguage.googleapis.com/v1/models?key=${process.env.GEMINI_API_KEY}`
    );

    const models = listRes.data?.models || [];
    let chosenModel = null;

    // Find a model that specifically supports the generateContent method
    // This prevents calling unsupported endpoints
    for (const model of models) {
      const supportedMethods = model.supportedMethods || [];
      if (supportedMethods.includes("generateContent")) {
        chosenModel = model.name;
        break;
      }
    }

    // If no model with generateContent support was found, fall back to the first available model
    if (!chosenModel && models.length > 0) {
      chosenModel = models[0].name;
    }

    // If we still don't have a model, something is seriously wrong
    if (!chosenModel) {
      throw new Error("No available models found from Gemini API");
    }

    // Send the question to Google's generative AI API with the dynamically chosen model
    // We ask for one-word answers to keep responses concise
    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1/${chosenModel}:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        contents: [
          {
            parts: [
              { text: question + " Answer in one word only." }
            ]
          }
        ]
      }
    );

    // Validate that we got the expected response structure
    if (!response.data?.candidates?.[0]?.content?.parts?.[0]?.text) {
      throw new Error("Unexpected API response structure");
    }

    // The API returns data in a specific structure, so we navigate through it
    // to extract just the text response from the first candidate answer
    return response.data.candidates[0].content.parts[0].text.trim();

  } catch (error) {
    // If something goes wrong with the API call, log the error for debugging
    // The API returns useful error info in the response data
    const errorMessage = error.response?.data?.error?.message || error.message;
    console.error("AI API Error:", errorMessage);
    throw new Error(`AI API error: ${errorMessage}`);
  }
}

module.exports = { askAI };
