import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";
import { fadeUp, staggerContainer } from "../lib/motion-presets";
import { getMovie, createRating, createBookmark } from "../services/api";
import { useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar";
import Reveal from "../components/Reveal";
import Eyebrow from "../components/Eyebrow";
import DisplayHeading from "../components/DisplayHeading";
import Skeleton from "../components/Skeleton";

const radarLabels = { action: "Action", drama: "Drama", comedy: "Comedy", romance: "Romance", thriller: "Thriller", scifi: "Sci-Fi" };

export default function MovieDetailPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [score, setScore] = useState(4);
  const [mood, setMood] = useState("");
  const [review, setReview] = useState("");
  const [ratingMsg, setRatingMsg] = useState("");
  const [bmTimestamp, setBmTimestamp] = useState("");
  const [bmNote, setBmNote] = useState("");
  const [bmMsg, setBmMsg] = useState("");

  useEffect(() => {
    getMovie(id)
      .then(setMovie)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [id]);

  async function handleRate(e) {
    e.preventDefault();
    try {
      await createRating({ movieId: id, score, mood: mood || undefined, review: review || undefined });
      setRatingMsg("Rating saved");
      const updated = await getMovie(id);
      setMovie(updated);
    } catch (err) {
      setRatingMsg(err.message);
    }
  }

  async function handleBookmark(e) {
    e.preventDefault();
    try {
      await createBookmark({ movieId: id, timestamp: bmTimestamp, note: bmNote });
      setBmMsg("Bookmark saved");
      setBmTimestamp("");
      setBmNote("");
      const updated = await getMovie(id);
      setMovie(updated);
    } catch (err) {
      setBmMsg(err.message);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen" style={{ background: "var(--surface)" }}>
        <Navbar />
        <div className="max-w-4xl mx-auto px-6 py-12">
          <Skeleton variant="rect" w="100%" h={300} />
        </div>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="min-h-screen" style={{ background: "var(--surface)" }}>
        <Navbar />
        <div className="max-w-4xl mx-auto px-6 py-24 text-center">
          <p className="text-lg" style={{ color: "var(--text-2)" }}>Movie not found.</p>
        </div>
      </div>
    );
  }

  const radar = movie.plotRadar && typeof movie.plotRadar === "object" ? movie.plotRadar : {};

  return (
    <div className="min-h-screen" style={{ background: "var(--surface)" }}>
      <Navbar />
      <div className="max-w-4xl mx-auto px-6 py-12">
        <motion.div variants={staggerContainer} initial="hidden" animate="visible">
          <motion.div variants={fadeUp}>
            <Eyebrow accent>{movie.genre}</Eyebrow>
            <DisplayHeading level={1}>{movie.title}</DisplayHeading>
            <p className="mt-2 text-sm" style={{ color: "var(--text-2)" }}>
              {movie.year} · {movie.director} · {movie.runtime} min
            </p>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-8 card p-6 rounded-3xl">
            <p style={{ color: "var(--text-1)" }}>{movie.plot}</p>
          </motion.div>

          {/* Streaming */}
          {Array.isArray(movie.streamingOn) && movie.streamingOn.length > 0 && (
            <motion.div variants={fadeUp} className="mt-6 flex flex-wrap gap-2">
              {movie.streamingOn.map((s) => (
                <span key={s} className="pill text-sm px-3 py-1 font-semibold">
                  <Icon icon="mynaui:play-solid" className="w-3.5 h-3.5 inline mr-1" />
                  {s}
                </span>
              ))}
            </motion.div>
          )}

          {/* Plot Radar */}
          <motion.div variants={fadeUp}>
            <Reveal className="mt-8 scroll-fade-in">
              <h2 className="text-xl font-bold mb-4" style={{ color: "var(--text-1)" }}>
                <Icon icon="mynaui:chart-bar-solid" className="w-5 h-5 inline mr-2" style={{ color: "var(--brand)" }} />
                Plot Radar
              </h2>
              <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
                {Object.entries(radarLabels).map(([key, label]) => (
                  <div key={key} className="text-center">
                    <div className="relative w-16 h-16 mx-auto">
                      <div
                        className="absolute bottom-0 left-1/2 -translate-x-1/2 rounded-xl"
                        style={{
                          width: "100%",
                          height: `${Math.max(radar[key] || 0, 8)}%`,
                          background: `color-mix(in oklch, var(--brand) ${radar[key] || 0}%, var(--surface-2))`,
                          transition: "height var(--dur-slow) var(--ease-entrance)",
                        }}
                      />
                    </div>
                    <p className="text-xs mt-1 font-semibold" style={{ color: "var(--text-2)" }}>{label}</p>
                    <p className="text-xs font-bold" style={{ color: "var(--text-1)" }}>{radar[key] || 0}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </motion.div>

          {/* Rating Form */}
          {user && (
            <motion.div variants={fadeUp}>
              <Reveal className="mt-8 scroll-fade-in">
                <h2 className="text-xl font-bold mb-4" style={{ color: "var(--text-1)" }}>Rate this movie</h2>
                <form onSubmit={handleRate} className="card p-6 rounded-3xl space-y-4">
                  <div>
                    <label className="block text-sm font-semibold mb-1.5" style={{ color: "var(--text-1)" }}>Score</label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setScore(s)}
                          className="w-10 h-10 rounded-xl font-bold text-sm"
                          style={{
                            background: score >= s ? "var(--brand)" : "var(--surface-2)",
                            color: score >= s ? "#fff" : "var(--text-2)",
                            transition: "all var(--dur-fast) var(--ease-hover)",
                          }}
                        >
                          {s}★
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-1.5" style={{ color: "var(--text-1)" }}>Mood (optional)</label>
                    <input className="input w-full" placeholder="How were you feeling?" value={mood} onChange={(e) => setMood(e.target.value)} />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-1.5" style={{ color: "var(--text-1)" }}>Review (optional)</label>
                    <textarea className="input w-full" rows={3} placeholder="Quick thoughts..." value={review} onChange={(e) => setReview(e.target.value)} />
                  </div>
                  <button type="submit" className="btn-primary px-6 py-2 rounded-full font-bold text-white">Save rating</button>
                  {ratingMsg && <p className="text-sm" style={{ color: "var(--brand)" }}>{ratingMsg}</p>}
                </form>
              </Reveal>
            </motion.div>
          )}

          {/* Scene Bookmark Form */}
          {user && (
            <motion.div variants={fadeUp}>
              <Reveal className="mt-8 scroll-fade-in">
                <h2 className="text-xl font-bold mb-4" style={{ color: "var(--text-1)" }}>
                  <Icon icon="mynaui:bookmark-solid" className="w-5 h-5 inline mr-2" style={{ color: "var(--accent)" }} />
                  Scene Bookmarks
                </h2>
                <form onSubmit={handleBookmark} className="card p-6 rounded-3xl space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold mb-1.5" style={{ color: "var(--text-1)" }}>Timestamp</label>
                      <input className="input w-full" placeholder="01:23:45" value={bmTimestamp} onChange={(e) => setBmTimestamp(e.target.value)} />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-1.5" style={{ color: "var(--text-1)" }}>Note</label>
                      <input className="input w-full" placeholder="What happens here?" value={bmNote} onChange={(e) => setBmNote(e.target.value)} />
                    </div>
                  </div>
                  <button type="submit" className="btn-primary px-6 py-2 rounded-full font-bold text-white">Add bookmark</button>
                  {bmMsg && <p className="text-sm" style={{ color: "var(--brand)" }}>{bmMsg}</p>}
                </form>

                {movie.bookmarks && movie.bookmarks.length > 0 && (
                  <div className="mt-4 space-y-2">
                    {movie.bookmarks.map((b) => (
                      <div key={b.id} className="card p-3 rounded-2xl flex items-center gap-3">
                        <span className="pill text-xs px-2 py-0.5 font-mono">{b.timestamp}</span>
                        <span className="text-sm" style={{ color: "var(--text-1)" }}>{b.note}</span>
                      </div>
                    ))}
                  </div>
                )}
              </Reveal>
            </motion.div>
          )}

          {/* Ratings from others */}
          {movie.ratings && movie.ratings.length > 0 && (
            <motion.div variants={fadeUp}>
              <Reveal className="mt-8 scroll-fade-in">
                <h2 className="text-xl font-bold mb-4" style={{ color: "var(--text-1)" }}>Community ratings</h2>
                <div className="space-y-3">
                  {movie.ratings.map((r) => (
                    <div key={r.id} className="card p-4 rounded-2xl flex items-start gap-3">
                      <img
                        src={`https://api.dicebear.com/7.x/fun-emoji/svg?seed=${r.user?.name || "anon"}`}
                        alt={r.user?.name}
                        className="w-10 h-10 rounded-full shrink-0"
                      />
                      <div>
                        <p className="font-bold text-sm" style={{ color: "var(--text-1)" }}>
                          {r.user?.name} — {r.score}★
                          {r.mood && <span className="font-normal ml-2" style={{ color: "var(--text-2)" }}>({r.mood})</span>}
                        </p>
                        {r.review && <p className="text-sm mt-1" style={{ color: "var(--text-2)" }}>{r.review}</p>}
                      </div>
                    </div>
                  ))}
                </div>
              </Reveal>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
}