import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import path from "path";
import { fileURLToPath } from "url";
import prisma from "./config/db.js";

import authRoutes from "./routes/auth.js";
import movieRoutes from "./routes/movies.js";
import ratingRoutes from "./routes/ratings.js";
import bookmarkRoutes from "./routes/bookmarks.js";
import watchpartyRoutes from "./routes/watchparty.js";
import tasteprintRoutes from "./routes/tasteprint.js";
import moodmatchRoutes from "./routes/moodmatch.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Security
app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors({ origin: process.env.CORS_ORIGIN || "http://localhost:3000", credentials: true }));
app.use(express.json({ limit: "2mb" }));

// Rate limiting
const authLimiter = rateLimit({ windowMs: 60_000, max: 10, message: { error: "Too many attempts, try again later" } });
const apiLimiter = rateLimit({ windowMs: 60_000, max: 100, message: { error: "Rate limit exceeded" } });

app.use("/api/auth", authLimiter);
app.use("/api", apiLimiter);

// Health
app.get("/api/health", async (req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    res.json({ status: "ok", db: "ok" });
  } catch {
    res.status(503).json({ status: "down", db: "fail" });
  }
});

// API routes
app.use("/api/auth", authRoutes);
app.use("/api/movies", movieRoutes);
app.use("/api/ratings", ratingRoutes);
app.use("/api/bookmarks", bookmarkRoutes);
app.use("/api/watchparty", watchpartyRoutes);
app.use("/api/tasteprint", tasteprintRoutes);
app.use("/api/moodmatch", moodmatchRoutes);

// SPA static serving
app.use(express.static(path.join(__dirname, "../frontend/dist")));
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/dist/index.html"));
});

// Error sanitization
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({
    error: process.env.NODE_ENV === "production" ? "Internal server error" : err.message,
  });
});

// Start server
const server = app.listen(PORT, "0.0.0.0", () => {
  console.log(`Flicksync API running on port ${PORT}`);
});

// Graceful shutdown
process.on("SIGTERM", () => {
  server.close(() => prisma.$disconnect());
});
process.on("SIGINT", () => {
  server.close(() => prisma.$disconnect());
});