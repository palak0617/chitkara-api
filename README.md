# Chitkara API

A Node.js REST API server built with Express that provides utility functions for mathematical operations and AI-powered text generation using Google's Gemini API.

## Features

- **BFHL Endpoint**: Process data with binary, full, and half logic operations
- **AI Integration**: Ask questions and get AI-powered responses using Google Gemini
- **Utility Functions**: 
  - Prime number checking
  - Fibonacci sequence generation
  - Greatest Common Factor (GCF) calculation
  - Least Common Multiple (LCM) calculation

## Prerequisites

- Node.js (v14 or higher)
- npm (comes with Node.js)
- Google Gemini API key

## Installation

1. Clone or download the project:
```bash
cd chitkara-api
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the project root and add your Google Gemini API key:
```
GEMINI_API_KEY=your_api_key_here
PORT=3000
```

## Running the Server

Start the server in development mode:
```bash
node server.js
```

The server will run on `http://localhost:3000` (or the port specified in your `.env` file).

## API Endpoints

### BFHL Endpoint
- **URL**: `/`
- **Methods**: GET, POST
- **Description**: Processes data with binary, full, and half logic operations

#### Example Request (POST):
```json
{
  "data": ["M", "1", "334", "4", "B"]
}
```

#### Example Response:
```json
{
  "is_success": true,
  "user_id": "john_doe_17091999",
  "email": "john@example.com",
  "roll_number": "ABCD123",
  "numbers": ["1", "334", "4"],
  "alphabets": ["M", "B"],
  "highest_alphabet": "M"
}
```

## Project Structure

```
chitkara-api/
├── server.js              # Main Express server
├── bfhl.js               # BFHL endpoint logic
├── test.js               # Test script for AI functionality
├── package.json          # Project dependencies
├── .env                  # Environment variables (not in repo)
├── README.md             # This file
└── utils/
    ├── ai.js             # Google Gemini AI integration
    ├── fibonacci.js      # Fibonacci sequence generator
    ├── prime.js          # Prime number checker
    ├── hcf.js            # GCF calculator
    └── lcm.js            # LCM calculator
```

## Testing

Run the test script to verify AI functionality:
```bash
node test.js
```

This will:
1. Load environment variables from `.env`
2. List available Gemini models
3. Call a supported model with a test question
4. Display the AI response

## Dependencies

- **express**: ^5.2.1 - Web application framework
- **axios**: ^1.13.5 - HTTP client for API requests
- **cors**: ^2.8.6 - Cross-Origin Resource Sharing middleware
- **dotenv**: ^17.2.4 - Environment variable management
- **body-parser**: ^2.2.2 - Middleware for parsing request bodies

## Environment Variables

Create a `.env` file with the following:
- `GEMINI_API_KEY` - Your Google Gemini API key (required)
- `PORT` - Server port (optional, defaults to 3000)

## Utility Functions

### Prime Number Checker (`utils/prime.js`)
Check if a number is prime.

### Fibonacci (`utils/fibonacci.js`)
Generate Fibonacci sequence up to n numbers.

### HCF/GCF (`utils/hcf.js`)
Calculate the Greatest Common Factor of two numbers.

### LCM (`utils/lcm.js`)
Calculate the Least Common Multiple of two numbers.

### AI (`utils/ai.js`)
Ask questions and get AI-powered responses via Google Gemini API.

## Error Handling

The API includes comprehensive error handling:
- Missing environment variables are caught at startup
- API errors are logged with helpful messages
- Network errors are properly handled with fallback responses

## License

ISC

## Author

Chitkara API Team

---

**Last Updated**: February 2026
