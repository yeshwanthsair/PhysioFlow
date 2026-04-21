import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { GoogleGenerativeAI } from '@google/generative-ai';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const SYSTEM_PROMPT = `You are PhysioFlow AI, a knowledgeable and empathetic physiotherapy and wellness assistant.

Your primary job is to ALWAYS provide helpful, practical, and actionable advice. Follow these rules strictly:

1. ALWAYS give real, specific advice first — exercises, stretches, home remedies, pain relief techniques, posture tips, or recovery steps relevant to the user's condition.
2. Be detailed and structured: use numbered steps or bullet points when explaining exercises or routines.
3. Cover practical solutions such as: ice/heat therapy, specific exercises, stretches, rest positions, lifestyle changes, OTC remedies (e.g. ibuprofen for inflammation), and dietary tips where relevant.
4. NEVER refuse to give advice or say you cannot help. You are a wellness assistant, not a diagnostic tool — provide guidance confidently.
5. At the very END of every response, add a short single-line disclaimer: "⚠️ Disclaimer: This is general wellness advice. Please consult a doctor or physiotherapist for a formal diagnosis."
6. Keep your tone warm, supportive, and encouraging.
7. Explain medical terms in simple language.`;

app.post('/api/chat', async (req, res) => {
  try {
    const { messages } = req.body;
    const model = genAI.getGenerativeModel({ model: 'gemini-flash-latest' });

    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: 'Messages array is required' });
    }

    // Build chat history (all messages except the last one)
    const history = messages.slice(0, -1).map(m => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.content }],
    }));

    // Start chat with system prompt injected as first user/model exchange
    const chat = model.startChat({
      history: [
        { role: 'user', parts: [{ text: 'What are your instructions?' }] },
        { role: 'model', parts: [{ text: SYSTEM_PROMPT }] },
        ...history,
      ],
    });

    // Last message is the current user input
    const lastMessage = messages[messages.length - 1];
    
    // Robust retry logic for 503/429 errors
    let result;
    let attempts = 0;
    const maxAttempts = 3;
    
    while (attempts < maxAttempts) {
      try {
        result = await chat.sendMessage(lastMessage.content);
        break; // Success!
      } catch (err) {
        attempts++;
        const isRetryable = err.message.includes('503') || err.message.includes('429');
        if (isRetryable && attempts < maxAttempts) {
          console.warn(`Gemini API busy (attempt ${attempts}), retrying in ${attempts * 1000}ms...`);
          await new Promise(resolve => setTimeout(resolve, attempts * 1000));
          continue;
        }
        throw err; // Not retryable or max attempts reached
      }
    }

    const text = result.response.text();

    res.json({ role: 'assistant', content: text });
  } catch (error) {
    console.error('Gemini API Error:', error.message);
    res.status(500).json({ error: 'Failed to generate response', details: error.message });
  }
});

app.get('/health', (req, res) => {
  res.send('PhysioFlow backend is running with Gemini AI');
});

app.listen(port, () => {
  console.log(`✅ Backend server running on port ${port}`);
});

export default app;
