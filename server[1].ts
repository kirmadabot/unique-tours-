import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini client safely
  let ai: GoogleGenAI | null = null;
  if (process.env.GEMINI_API_KEY) {
    ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  } else {
    console.warn("GEMINI_API_KEY is not defined. AI Travel Planner will not be available.");
  }

  // Health check endpoint
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", aiConfigured: !!process.env.GEMINI_API_KEY });
  });

  // Trip planner API
  app.post("/api/gemini/plan-trip", async (req: express.Request, res: express.Response) => {
    try {
      if (!ai) {
        return res.status(500).json({
          error: "GEMINI_API_KEY is not configured in the environment variables. Please add it via the Settings > Secrets menu."
        });
      }

      const { destination, duration, budget, travelers, interests } = req.body;

      if (!destination) {
        return res.status(400).json({ error: "Destination is required." });
      }

      const prompt = `Generate a highly professional, engaging, and premium travel itinerary for a trip to "${destination}".
Trip Details:
- Duration: ${duration || 3} days
- Budget Level: ${budget || "Mid-range"}
- Travelers: ${travelers || "Family"}
- Interests: ${interests || "General sightseeing"}

Please output a JSON object representing the travel plan. The JSON must follow this exact structure:
{
  "title": "A premium title for the trip",
  "tagline": "An inspiring tagline summarizing the vibe of the trip",
  "overview": "A brief overview (2-3 sentences) introducing why this trip is amazing, focusing on experiences rather than sales talk.",
  "highlights": ["Highlight 1", "Highlight 2", "Highlight 3"],
  "days": [
    {
      "day": 1,
      "title": "Title for Day 1",
      "activities": [
        {
          "time": "Morning / Afternoon / Evening",
          "title": "Activity name",
          "description": "Engaging description of the activity and what they will experience."
        }
      ]
    }
  ],
  "localTips": ["Pro tip 1", "Pro tip 2", "Pro tip 3"]
}

Ensure the content is completely customized to ${destination}, showing authentic local knowledge of food, culture, and sights. Ensure the JSON is valid and fits the schema exactly. Do not output markdown code blocks in the JSON payload itself, return only the parsed JSON as specified.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              tagline: { type: Type.STRING },
              overview: { type: Type.STRING },
              highlights: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              days: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    day: { type: Type.INTEGER },
                    title: { type: Type.STRING },
                    activities: {
                      type: Type.ARRAY,
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          time: { type: Type.STRING },
                          title: { type: Type.STRING },
                          description: { type: Type.STRING }
                        },
                        required: ["time", "title", "description"]
                      }
                    }
                  },
                  required: ["day", "title", "activities"]
                }
              },
              localTips: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              }
            },
            required: ["title", "tagline", "overview", "highlights", "days", "localTips"]
          }
        }
      });

      const responseText = response.text;
      if (!responseText) {
        throw new Error("Empty response from Gemini API");
      }

      // Parse and send the JSON
      const travelPlan = JSON.parse(responseText.trim());
      res.json(travelPlan);

    } catch (error: any) {
      console.error("Error generating trip plan:", error);
      res.status(500).json({ error: error.message || "Failed to generate travel plan" });
    }
  });

  // Vite middleware for development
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
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
