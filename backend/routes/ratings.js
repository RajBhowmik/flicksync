import { Router } from "express";
import prisma from "../config/db.js";
import { authenticate } from "../middleware/auth.js";

const router = Router();

router.use(authenticate);

router.get("/", async (req, res) => {
  try {
    const ratings = await prisma.rating.findMany({
      where: { userId: req.user.id },
      include: { movie: { select: { id: true, title: true, posterUrl: true, genre: true } } },
      orderBy: { createdAt: "desc" },
    });
    res.json(ratings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const { movieId, score, mood, review } = req.body;
    if (!movieId || !score) {
      return res.status(400).json({ error: "movieId and score are required" });
    }
    const rating = await prisma.rating.upsert({
      where: { userId_movieId: { userId: req.user.id, movieId } },
      update: { score: Number(score), mood: mood || null, review: review || null },
      create: {
        userId: req.user.id,
        movieId,
        score: Number(score),
        mood: mood || null,
        review: review || null,
      },
    });
    res.status(201).json(rating);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const { score, mood, review } = req.body;
    const rating = await prisma.rating.findFirst({
      where: { id: req.params.id, userId: req.user.id },
    });
    if (!rating) return res.status(404).json({ error: "Rating not found" });
    const updated = await prisma.rating.update({
      where: { id: req.params.id },
      data: {
        ...(score !== undefined && { score: Number(score) }),
        ...(mood !== undefined && { mood }),
        ...(review !== undefined && { review }),
      },
    });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const rating = await prisma.rating.findFirst({
      where: { id: req.params.id, userId: req.user.id },
    });
    if (!rating) return res.status(404).json({ error: "Rating not found" });
    await prisma.rating.delete({ where: { id: req.params.id, userId: req.user.id } });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;