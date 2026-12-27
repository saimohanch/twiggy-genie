import { GoogleGenAI } from "@google/genai";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config(); 
console.log(
  "Gemini API key loaded:",
  Boolean(process.env.GEMINI_API_KEY)
);
const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

// Welcome route
app.get("/", (req, res) => {
    res.json({
        message: "Twiggy Genie API is running!"
    });
});

// Health check
app.get("/health", (req, res) => {
    res.json({
        status: "OK",
        service: "Twiggy Genie"
    });
});
// Gemini AI Chat Route
app.post("/chat", async (req, res) => {
    try {
        const message = req.body.message;

        if (!message) {
            return res.status(400).json({
                error: "Please enter a message"
            });
        }

        const response = await ai.models.generateContent({
            model: "gemini-3.5-flash-lite",
            contents: message
        });

        res.json({
            reply: response.text
        });

    } catch (error) {
        console.error("Gemini error:", error);

        res.status(500).json({
            error: "Gemini could not generate a response."
        });
    }
});
app.listen(PORT, () => {
    console.log(`Twiggy Genie server running on port ${PORT}`);
});
