import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';
dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function listModels() {
  try {
    // Note: getGenerativeModel doesn't list, but here is the list models approach if using the fetch API, 
    // but the SDK has a way if you use the right client.
    // However, I'll just try 'gemini-1.5-flash-latest' and 'gemini-2.0-flash-exp'.
    
    const models = ['gemini-1.5-flash', 'gemini-1.5-pro', 'gemini-1.0-pro', 'gemini-2.0-flash-exp'];
    for (const m of models) {
        try {
            const model = genAI.getGenerativeModel({ model: m });
            const result = await model.generateContent("test");
            console.log(`Model ${m} works!`);
            return;
        } catch (err) {
            console.log(`Model ${m} failed: ${err.message}`);
        }
    }
  } catch (error) {
    console.error("Test Error:", error.message);
  }
}

listModels();
