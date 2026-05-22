import { Router } from "express";
import prisma from "../config/db.js";
import { authenticate } from "../middleware/auth.js";

const router = Router();

router.get("/", async (req, res) => {
  try {
    const { search, genre, page = 1 } = req.query;
    const take = 20;
    const skip = (Number(page) - 1) * take;
    const where = {};
    if (search) {
      where.title = { contains: search, mode: "insensitive" };
    }
    if (genre) {
      where.genre = { contains: genre, mode: "insensitive" };
    }
    const [movies, total] = await Promise.all([
      prisma.movie.findMany({ where, take, skip, orderBy: { createdAt: "desc" } }),
      prisma.movie.count({ where }),
    ]);
    res.json({ movies, total, page: Number(page), pages: Math.ceil(total / take) });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const movie = await prisma.movie.findFirst({
      where: { id: req.params.id, userId: req.user.id },
      include: {
        ratings: {
          include: { user: { select: { id: true, name: true, avatarSeed: true } } },
          orderBy: { createdAt: "desc" },
          take: 20,
        },
        bookmarks: {
          orderBy: { timestamp: "asc" },
          take: 50,
        },
      },
    });
    if (!movie) return res.status(404).json({ error: "Movie not found" });
    res.json(movie);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/", authenticate, async (req, res) => {
  try {
    const { title, year, genre, director, plot, posterUrl, runtime, plotRadar, streamingOn } = req.body;
    if (!title || !year || !genre || !director || !plot) {
      return res.status(400).json({ error: "Title, year, genre, director, and plot are required" });
    }
    const movie = await prisma.movie.create({
      data: {
        title,
        year: Number(year),
        genre,
        director,
        plot,
        posterUrl: posterUrl || "",
        runtime: runtime ? Number(runtime) : 0,
        plotRadar: plotRadar || {},
        streamingOn: streamingOn || [],
      },
    });
    res.status(201).json(movie);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;