import { Router } from "express";
import prisma from "../config/db.js";
import { authenticate } from "../middleware/auth.js";

const router = Router();

router.use(authenticate);

router.get("/", async (req, res) => {
  try {
    const ratings = await prisma.rating.findMany({
      where: { userId: req.user.id },
      include: { movie: { select: { genre: true, plotRadar: true } } },
    });

    if (ratings.length === 0) {
      return res.json({
        totalRated: 0,
        avgScore: 0,
        genreBreakdown: {},
        moodBreakdown: {},
        radarAverage: { action: 0, drama: 0, comedy: 0, romance: 0, thriller: 0, scifi: 0 },
      });
    }

    const totalRated = ratings.length;
    const avgScore = ratings.reduce((sum, r) => sum + r.score, 0) / totalRated;

    const genreBreakdown = {};
    const moodBreakdown = {};
    const radarAccum = { action: 0, drama: 0, comedy: 0, romance: 0, thriller: 0, scifi: 0 };
    let radarCount = 0;

    for (const r of ratings) {
      const genres = r.movie.genre.split(",").map((g) => g.trim());
      for (const g of genres) {
        genreBreakdown[g] = (genreBreakdown[g] || 0) + 1;
      }
      if (r.mood) {
        moodBreakdown[r.mood] = (moodBreakdown[r.mood] || 0) + 1;
      }
      const radar = r.movie.plotRadar;
      if (radar && typeof radar === "object") {
        for (const key of Object.keys(radarAccum)) {
          if (radar[key]) {
            radarAccum[key] += Number(radar[key]);
          }
        }
        radarCount++;
      }
    }

    const radarAverage = {};
    for (const key of Object.keys(radarAccum)) {
      radarAverage[key] = radarCount > 0 ? Math.round(radarAccum[key] / radarCount) : 0;
    }

    res.json({
      totalRated,
      avgScore: Math.round(avgScore * 10) / 10,
      genreBreakdown,
      moodBreakdown,
      radarAverage,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;