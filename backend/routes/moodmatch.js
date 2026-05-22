import { Router } from "express";
import Anthropic from "@anthropic-ai/sdk";
import prisma from "../config/db.js";
import { authenticate } from "../middleware/auth.js";

const router = Router();
const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

router.use(authenticate);

router.post("/", async (req, res) => {
  try {
    const { mood, occasion, groupSize, genres, avoidGenres } = req.body;
    if (!mood) {
      return res.status(400).json({ error: "Mood is required" });
    }

    const existingMovies = await prisma.movie.findMany({
      select: { title: true, year: true, genre: true, director: true, plot: true },
      take: 50,
      orderBy: { createdAt: "desc" },
    });

    const catalogContext = existingMovies.length > 0
      ? `\nHere are movies already in our catalog that you can reference:\n${existingMovies.map((m) => `- "${m.title}" (${m.year}) — ${m.genre} — ${m.director}`).join("\n")}`
      : "";

    const prompt = `You are a movie recommendation expert. A user wants movie suggestions based on:
- Mood: ${mood}
- Occasion: ${occasion || "casual viewing"}
- Group size: ${groupSize || 1} people
- Preferred genres: ${genres ? genres.join(", ") : "any"}
- Genres to avoid: ${avoidGenres ? avoidGenres.join(", ") : "none"}
${catalogContext}

Recommend exactly 5 movies. For each movie, provide:
1. title
2. year
3. genre (comma-separated)
4. director
5. A 2-sentence explanation of why it fits the mood/occasion
6. plotRadar scores (action, drama, comedy, romance, thriller, scifi) each 0-100
7. streamingOn — guess 1-3 likely streaming platforms

Return ONLY valid JSON in this exact format, no markdown:
[
  {
    "title": "...",
    "year": 2024,
    "genre": "...",
    "director": "...",
    "reason": "...",
    "plotRadar": { "action": 0, "drama": 0, "comedy": 0, "romance": 0, "thriller": 0, "scifi": 0 },
    "streamingOn": ["Netflix", "Hulu"]
  }
]`;

    const message = await anthropic.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 1500,
      messages: [{ role: "user", content: prompt }],
    });

    const text = message.content[0].text;
    let recommendations;
    try {
      recommendations = JSON.parse(text);
    } catch {
      const jsonMatch = text.match(/\[[\s\S]*\]/);
      if (jsonMatch) {
        recommendations = JSON.parse(jsonMatch[0]);
      } else {
        return res.status(500).json({ error: "Failed to parse AI response" });
      }
    }

    res.json({ mood, occasion, groupSize, recommendations });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;