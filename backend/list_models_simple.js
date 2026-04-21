import dotenv from 'dotenv';
dotenv.config();

const API_KEY = process.env.GEMINI_API_KEY;

async function listModels() {
  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${API_KEY}`);
    const data = await response.json();
    if (data.models) {
        console.log(data.models.map(m => m.name).join('\n'));
    } else {
        console.log(JSON.stringify(data));
    }
  } catch (error) {
    console.error("List Models Error:", error.message);
  }
}

listModels();
