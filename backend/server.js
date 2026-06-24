import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();

if (!process.env.GEMINI_API_KEY) {
  console.error("Missing GEMINI_API_KEY in .env. Please add it and restart the server.");
  process.exit(1);
}

const app = express();
app.use(cors());
app.use(express.json());

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const frontendPath = path.resolve(__dirname, '../frontend');
app.use(express.static(frontendPath));

app.get('/', (req, res) => {
  res.sendFile(path.join(frontendPath, 'index.html'));
});

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

app.post("/generate", async (req, res) => {
  const { idea } = req.body;

  try {
    // Using gemini-2.5-flash for fast, reliable responses
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const prompt = `
    You are a Senior Technical Architect and Product Manager. Generate a comprehensive product specification for: "${idea}"
    
    Return ONLY a raw JSON object (no markdown code blocks, no extra text before or after).
    
    Use this EXACT structure:
    {
      "prd": "A 2-3 sentence executive summary describing what this product is and its core value proposition.",
      "features": [
        "Feature 1: Detailed description",
        "Feature 2: Detailed description",
        "Feature 3: Detailed description",
        "Feature 4: Detailed description",
        "Feature 5: Detailed description"
      ],
      "roadmap": [
        "Phase 1 - Foundation: Build core infrastructure, basic authentication, and database structure (Weeks 1-4)",
        "Phase 2 - MVP: Implement primary features, user interface, and testing (Weeks 5-8)",
        "Phase 3 - Launch: Deploy to production, marketing, and user acquisition (Weeks 9-12)"
      ],
      "architecture": "Describe the high-level system architecture. Include frontend client layer, API gateway, microservices/business logic layer, data layer, and any external integrations. Explain how components communicate.",
      "database": "Provide SQL-style schema with table definitions or NoSQL document structure. Include all necessary fields, data types, and relationships.",
      "techstack": {
        "frontend": "React 18 / Next.js 14 with TypeScript",
        "backend": "Node.js with Express / NestJS",
        "database": "PostgreSQL with Redis caching",
        "cloud": "AWS with Docker + Kubernetes"
      }
    }
    
    Ensure the response is valid JSON that can be parsed directly.`;

    const result = await model.generateContent(prompt);
    let text = result.response.text();

    // Remove markdown code blocks if present
    const cleanedText = text
      .replace(/```json\n?/g, "")
      .replace(/```\n?/g, "")
      .trim();
    
    // Parse JSON
    const data = JSON.parse(cleanedText);
    
    // Validate required fields
    if (!data.prd || !data.features || !data.roadmap || !data.architecture || !data.database || !data.techstack) {
      throw new Error("Incomplete spec generated");
    }
    
    res.json(data);

  } catch (err) {
    console.error("AI Error:", err.message);
    res.status(500).json({ 
      error: "The AI engine is currently unavailable. Please check your GEMINI_API_KEY and try again.",
      details: err.message
    });
  }
});

app.listen(5000, () => console.log("🚀 SpecForge Online: http://localhost:5000"));