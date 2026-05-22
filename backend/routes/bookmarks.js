import { Router } from "express";
import prisma from "../config/db.js";
import { authenticate } from "../middleware/auth.js";

const router = Router();

router.use(authenticate);

router.get("/", async (req, res) => {
  try {
    const bookmarks = await prisma.sceneBookmark.findMany({
      where: { userId: req.user.id },
      include: { movie: { select: { id: true, title: true, posterUrl: true } } },
      orderBy: { createdAt: "desc" },
    });
    res.json(bookmarks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const { movieId, timestamp, note, tags } = req.body;
    if (!movieId || !timestamp || !note) {
      return res.status(400).json({ error: "movieId, timestamp, and note are required" });
    }
    const bookmark = await prisma.sceneBookmark.create({
      data: {
        userId: req.user.id,
        movieId,
        timestamp,
        note,
        tags: tags || [],
      },
    });
    res.status(201).json(bookmark);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const bookmark = await prisma.sceneBookmark.findFirst({
      where: { id: req.params.id, userId: req.user.id },
    });
    if (!bookmark) return res.status(404).json({ error: "Bookmark not found" });
    await prisma.sceneBookmark.delete({ where: { id: req.params.id, userId: req.user.id } });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;