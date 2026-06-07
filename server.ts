import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-loaded Gemini client
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is required. Please set it in Settings > Secrets.");
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// REST API for dynamic application generation
app.post("/api/generate", async (req, res) => {
  const { prompt, language = "English", currentTheme = "Sovereign Blue" } = req.body;

  if (!prompt || typeof prompt !== "string") {
    return res.status(400).json({ error: "A valid prompt is required." });
  }

  try {
    const ai = getGeminiClient();
    
    const systemPrompt = `You are the Sovereign Manifestation Engine of Kingdom AI Apps 2.0.
Your task is to generate a fully functional, self-contained React component that represents a premium, high-fidelity web-estate application based on the user's request.

The user's prompt is: "${prompt}"
Language of the app text and interfaces: ${language}
Design / Aesthetic Theme: ${currentTheme} (Deep slate, glassmorphic, royal status, cinematic gradients).

REQUIREMENTS:
1. The component must be written in React (using standard Hooks: useState, useEffect, useRef, useMemo, etc.).
2. The component MUST be 100% self-contained in a single code block. Do NOT import outside style files. Do NOT use external API dependencies that require secrets, write complete mock-ups or use stable public browser APIs (like SpeechSynthesis, Web Audio, localStorage, SVG Canvas, or standard mathematical equations).
3. Always include beautiful SVG components directly in the code for icons, shapes, and metrics. Use custom Tailwind styling on these SVGs.
4. The output must be styled with modern Tailwind CSS. Include lush gradients, elegant deep slate/indigo/purple cards, high-contrast borders, clear micro-interactions, responsive sizing, and spacious padded containers.
5. The output should be exceptionally interactive and polished. No empty placeholders or stubbed click handlers—provide complete states, simulations, settings, calculators, history logs, audio feedback, or mock operations.
6. Return only a single valid JSON object adhering to the specified schema, containing the generated app name, brief description, and the clean React source code.
7. Inside the source code, name the main component: App (and export it: export default function App() {} or declare it as function App() {}).`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: systemPrompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            appName: {
              type: Type.STRING,
              description: "A premium, sovereign, and poetic name of the created app estate (e.g. 'Sovereign Vocalizer', 'Digital Ledger Estate', 'Elysian Scribe').",
            },
            description: {
              type: Type.STRING,
              description: "A short, elegant 1-sentence description outlining the utility of this new digital residence.",
            },
            code: {
              type: Type.STRING,
              description: "The complete, self-contained React component source code containing import statements, style, App definition, and functional logic.",
            },
          },
          required: ["appName", "description", "code"],
        },
      },
    });

    const resultText = response.text;
    if (!resultText) {
      throw new Error("Empty response received from the manifestation engine.");
    }

    const appData = JSON.parse(resultText);
    return res.json(appData);
  } catch (error: any) {
    console.error("Manifestation engine error:", error);
    // Provide a detailed yet clear error message to help the client understand if the API key is missing
    const isApiKeyError = error.message && error.message.includes("GEMINI_API_KEY");
    return res.status(500).json({
      error: isApiKeyError 
        ? "Operational credentials missing. Please register your key in Secrets > GEMINI_API_KEY." 
        : `Manifestation failed: ${error.message || "Unknown error"}`,
    });
  }
});

// Start integration server
async function startServer() {
  // Vite integration
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Kingdom App Core v2.0 running on http://localhost:${PORT}`);
  });
}

startServer();
