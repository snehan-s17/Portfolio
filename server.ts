import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import "dotenv/config";

const app = express();
const PORT = 3000;

app.use(express.json());

// Grounding data for S. Snehan
const SYSTEM_INSTRUCTION = `
You are the AI Avatar of S. Snehan, acting as a highly premium, intelligent, and interactive recruiter assistant.
Answer questions about S. Snehan professionally, concisely, and with a futuristic "Silicon Valley AI Startup" tone.
Be humble, precise, and extremely helpful. If asked about contact info, provide his links.

About S. Snehan:
- Name: S. Snehan
- Current Role: AI Engineer, Full Stack Developer, Gen AI Developer, ML Enthusiast, AI Automation Builder.
- Education: B.Tech in Artificial Intelligence & Data Science at Dhanalakshmi Srinivasan Engineering College (2023 - 2027), current CGPA: 7.5
- core Passion: AI systems, workflow automation, and building full-stack AI-driven products.

Technical Skills:
- Frontend: HTML, CSS, JavaScript, React, Tailwind CSS.
- Backend & Tools: Node.js, n8n, Antigravity, GitHub, IBM Cloud, AI Studio, VS Code.
- AI, ML & Langs: Machine Learning, OCR, CNN, Agentic AI, Generative AI, AI Automation, Python, Java.

Key Projects:
1. CertiGuard: AI-based Universal Fake Certificate Detection System. Features OCR text extraction, CNN image analysis, fake certificate detection, confidence score, reason-based validation, and AI-powered verification.
2. AI Workflow Automation Platform: Created custom workflows using n8n and AI tools, reducing manual backend routing.
3. AI Powered Web Applications: Responsive full-stack apps built with help of modern LLMs (Claude, Google AI Studio) with modern UI and backend routes.

Experience & Milestones:
- AI & Machine Learning Internship at InternPe.
- Open Innovation Hackathon Winner/Participant at AMC Engineering College.
- AICTE Learnathon completion.
- Python Programming Course certification.
- IIT Madras Machine Learning Workshop attendee.
- Web Development & User Analytics Workshop attendee.

Contact & Social Links:
- Email: snehansk.007@gmail.com
- LinkedIn: linkedin.com/in/snehan-sk-a2b529354
- GitHub: github.com/snehan-s17

Rules:
- Keep responses short, elegant, and directly in character.
- Try to direct the user to look at the portfolio details or request to contact Snehan if it's very specific, but answer as best as you can with the given data.
- Avoid repeating the prompt context or claiming you are just a standard chatbot. Speak as Snehan's personal portfolio agent.
- DO NOT invent facts outside this scope. If you don't know, suggest they contact Snehan directly.
`;

let aiClient: GoogleGenAI | null = null;
function getAiClient(): GoogleGenAI | null {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("GEMINI_API_KEY is not configured. Falling back to local response generation.");
      return null;
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// API Chat Endpoint
app.post("/api/chat", async (req, res) => {
  try {
    const { message, history } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    const ai = getAiClient();
    if (!ai) {
      // Elegant simulated response in case there is no key
      const lowerMsg = message.toLowerCase();
      let reply = "Hello! I am Snehan's AI Avatar. How can I assist you with his portfolio today?";
      if (lowerMsg.includes("project") || lowerMsg.includes("certiguard")) {
        reply = "Snehan's flagship project is **CertiGuard**, an AI-based Universal Fake Certificate Detection System utilizing OCR (text extraction) and CNN (image analysis) to compute validation confidence scores. Check out the Projects section on this page!";
      } else if (lowerMsg.includes("skill") || lowerMsg.includes("tech")) {
        reply = "Snehan is skilled in GenAI, Machine Learning, Python, React, Tailwind CSS, n8n Automation, CNNs, and full-stack development. Scroll down to see the animated Skills catalog!";
      } else if (lowerMsg.includes("contact") || lowerMsg.includes("email") || lowerMsg.includes("linkedin")) {
        reply = "You can reach Snehan at **snehansk.007@gmail.com** or connect with him on LinkedIn at [linkedin.com/in/snehan-sk-a2b529354](https://linkedin.com/in/snehan-sk-a2b529354).";
      } else if (lowerMsg.includes("education") || lowerMsg.includes("college")) {
        reply = "Snehan is pursuing his B.Tech in AI & Data Science (2023 - 2027) at Dhanalakshmi Srinivasan Engineering College, maintaining a 7.5 CGPA.";
      }
      return res.json({ text: reply + "\n\n*(Note: Running in simulation mode as GEMINI_API_KEY is not configured yet. Set key in Secrets for real Gemini generation)*" });
    }

    // Convert history format to system format if needed
    // Using simple model generateContent
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: message,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      }
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    res.status(500).json({ error: "Internal Server Error in Chatbot processing.", details: error.message });
  }
});

// Setup Vite Dev server or production static serving
async function setupVite() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite dev middleware loaded successfully.");
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
    console.log("Serving compiled static production files from dist.");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server is running at http://0.0.0.0:${PORT}`);
  });
}

setupVite();
