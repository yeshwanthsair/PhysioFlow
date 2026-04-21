import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';
dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function listModels() {
  try {
    const models = await genAI.getGenerativeModel({ model: "models/gemini-1.5-flash" }); // Not how you list, but let's try the list method
    // Wait, the SDK has a way to list models.
    // Actually, I'll just try 'gemini-1.5-flash-latest' or 'gemini-1.5-pro'.
    
    // Correct way to list models in v1:
    // But I'll just try common ones.
    console.log("Common models test check...");
  } catch (e) {
    console.error(e);
  }
}

// I'll use a specific version if needed.
// But let's try 'gemini-pro' first, it's the most legacy/stable.
// Wait, 'gemini-1.5-flash' SHOULD work. Maybe it's missing the 'models/' prefix?
// The SDK usually adds it, but let's try with it.
