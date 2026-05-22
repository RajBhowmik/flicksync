import { Router } from "express";
import prisma from "../config/db.js";
import { authenticate } from "../middleware/auth.js";

const router = Router();

router.use(authenticate);

router.get("/", async (req, res) => {
  try {
    const parties = await prisma.watchParty.findMany({
      where: {
        OR: [
          { creatorId: req.user.id },
          { members: { some: { userId: req.user.id } } },
        ],
      },
      include: {
        creator: { select: { id: true, name: true, avatarSeed: true } },
        members: { include: { user: { select: { id: true, name: true, avatarSeed: true } } } },
        selectedMovie: { select: { id: true, title: true, posterUrl: true } },
        _count: { select: { votes: true } },
      },
      orderBy: { createdAt: "desc" },
    });
    res.json(parties);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const { name, scheduledAt } = req.body;
    if (!name) return res.status(400).json({ error: "Party name is required" });
    const party = await prisma.watchParty.create({
      data: {
        name,
        scheduledAt: scheduledAt ? new Date(scheduledAt) : null,
        creatorId: req.user.id,
        members: { create: { userId: req.user.id } },
      },
      include: {
        creator: { select: { id: true, name: true } },
        members: { include: { user: { select: { id: true, name: true } } } },
      },
    });
    res.status(201).json(party);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const party = await prisma.watchParty.findFirst({
      where: {
        id: req.params.id,
        OR: [
          { creatorId: req.user.id },
          { members: { some: { userId: req.user.id } } },
        ],
      },
      include: {
        creator: { select: { id: true, name: true, avatarSeed: true } },
        members: { include: { user: { select: { id: true, name: true, avatarSeed: true } } } },
        votes: {
          include: {
            user: { select: { id: true, name: true } },
            movie: { select: { id: true, title: true, posterUrl: true } },
          },
        },
        selectedMovie: true,
      },
    });
    if (!party) return res.status(404).json({ error: "Watch party not found" });
    res.json(party);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/:id/join", async (req, res) => {
  try {
    const party = await prisma.watchParty.findFirst({ where: { id: req.params.id, userId: req.user.id } });
    if (!party) return res.status(404).json({ error: "Watch party not found" });
    const member = await prisma.partyMember.upsert({
      where: { userId_watchPartyId: { userId: req.user.id, watchPartyId: req.params.id } },
      update: {},
      create: { userId: req.user.id, watchPartyId: req.params.id },
    });
    res.status(201).json(member);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/:id/vote", async (req, res) => {
  try {
    const { movieId } = req.body;
    if (!movieId) return res.status(400).json({ error: "movieId is required" });
    const isMember = await prisma.partyMember.findFirst({
      where: { userId: req.user.id, watchPartyId: req.params.id },
    });
    if (!isMember) return res.status(403).json({ error: "Join the party first" });
    const vote = await prisma.partyVote.upsert({
      where: {
        userId_watchPartyId_movieId: {
          userId: req.user.id,
          watchPartyId: req.params.id,
          movieId,
        },
      },
      update: {},
      create: { userId: req.user.id, watchPartyId: req.params.id, movieId },
    });
    res.status(201).json(vote);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put("/:id/select", async (req, res) => {
  try {
    const party = await prisma.watchParty.findFirst({
      where: { id: req.params.id, creatorId: req.user.id, userId: req.user.id },
    });
    if (!party) return res.status(404).json({ error: "Party not found or not the creator" });
    const { movieId } = req.body;
    if (!movieId) return res.status(400).json({ error: "movieId is required" });
    const updated = await prisma.watchParty.update({
      where: { id: req.params.id, userId: req.user.id },
      data: { selectedMovieId: movieId, status: "selected" },
      include: { selectedMovie: true },
    });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;