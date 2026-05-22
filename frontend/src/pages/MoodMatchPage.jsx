import { useState } from "react";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";
import { fadeUp, staggerContainer } from "../lib/motion-presets";
import { getMoodMatch } from "../services/api";
import { useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar";
import Eyebrow from "../components/Eyebrow";
import DisplayHeading from "../components/DisplayHeading";
import SpotlightCard from "../components/SpotlightCard";
import Skeleton from "../components/Skeleton";

const moodOptions = ["Cozy", "Thrilled", "Thoughtful", "Silly", "Adventurous", "Romantic", "Melancholy", "Energized"];
const occasionOptions = ["Solo night in", "Date night", "Family movie night", "Friends hangout", "Background watching", "Deep focus"];

export default function MoodMatchPage() {
  const { user } = useAuth();
  const [mood, setMood] = useState("");
  const [occasion, setOccasion] = useState("");
  const [groupSize, setGroupSize] = useState(1);
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    if (!mood) return setError("Pick a mood first");
    setError("");
    setLoading(true);
    try {
      const data = await getMoodMatch({ mood, occasion, groupSize });
      setResults(data.recommendations);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen" style={{ background: "var(--surface)" }}>
      <Navbar />
      <div className="max-w-4xl mx-auto px-6 py-12">
        <motion.div variants={staggerContainer} initial="hidden" animate="visible">
          <motion.div variants={fadeUp}>
            <Eyebrow icon={<Icon icon="mynaui:sparkles-solid" className="w-4 h-4" />} accent>
              MOODMATCH
            </Eyebrow>
            <DisplayHeading level={1} accent="last">
              What are you in the mood for?
            </DisplayHeading>
            <p className="mt-2" style={{ color: "var(--text-2)" }}>
              Tell us how you're feeling, and our AI will find the right movies for you.
            </p>
          </motion.div>

          <motion.form variants={fadeUp} onSubmit={handleSubmit} className="mt-10 card p-8 rounded-3xl space-y-6">
            {/* Mood */}
            <div>
              <label className="block text-sm font-bold mb-3" style={{ color: "var(--text-1)" }}>Your mood</label>
              <div className="flex flex-wrap gap-2">
                {moodOptions.map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMood(m)}
                    className="pill px-4 py-2 text-sm font-semibold cursor-pointer"
                    style={{
                      background: mood === m ? "var(--brand)" : "var(--surface-2)",
                      color: mood === m ? "#fff" : "var(--text-1)",
                      transition: "all var(--dur-fast) var(--ease-hover)",
                    }}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            {/* Occasion */}
            <div>
              <label className="block text-sm font-bold mb-3" style={{ color: "var(--text-1)" }}>The occasion</label>
              <div className="flex flex-wrap gap-2">
                {occasionOptions.map((o) => (
                  <button
                    key={o}
                    type="button"
                    onClick={() => setOccasion(o)}
                    className="pill px-4 py-2 text-sm font-semibold cursor-pointer"
                    style={{
                      background: occasion === o ? "var(--accent)" : "var(--surface-2)",
                      color: occasion === o ? "#fff" : "var(--text-1)",
                      transition: "all var(--dur-fast) var(--ease-hover)",
                    }}
                  >
                    {o}
                  </button>
                ))}
              </div>
            </div>

            {/* Group Size */}
            <div>
              <label className="block text-sm font-bold mb-1.5" style={{ color: "var(--text-1)" }}>Group size</label>
              <input
                type="number"
                min={1}
                max={20}
                value={groupSize}
                onChange={(e) => setGroupSize(Number(e.target.value))}
                className="input w-32"
              />
            </div>

            {error && <p className="text-sm text-red-600">{error}</p>}

            <button type="submit" disabled={loading} className="btn-primary px-8 py-3 rounded-full font-bold text-white">
              {loading ? "Finding movies..." : "Find my match →"}
            </button>
          </motion.form>

          {/* Results */}
          {loading && (
            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
              {[1, 2, 3, 4].map((i) => <Skeleton key={i} variant="card" h={180} />)}
            </div>
          )}

          {results && !loading && (
            <motion.div
              className="mt-10 space-y-4"
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
            >
              <motion.h2 variants={fadeUp} className="text-xl font-bold" style={{ color: "var(--text-1)" }}>
                Your matches
              </motion.h2>
              {results.map((r, i) => (
                <motion.div key={i} variants={fadeUp}>
                  <SpotlightCard variant="lift" className="p-6 rounded-3xl">
                    <div className="flex items-start gap-4">
                      <div
                        className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
                        style={{ background: "var(--brand-soft)" }}
                      >
                        <Icon icon="mynaui:film-solid" className="w-6 h-6" style={{ color: "var(--brand)" }} />
                      </div>
                      <div>
                        <h3 className="font-bold" style={{ color: "var(--text-1)" }}>
                          {r.title} <span className="font-normal text-sm" style={{ color: "var(--text-2)" }}>({r.year})</span>
                        </h3>
                        <p className="text-xs mt-0.5" style={{ color: "var(--text-2)" }}>{r.director} · {r.genre}</p>
                        <p className="text-sm mt-2" style={{ color: "var(--text-2)" }}>{r.reason}</p>
                        {r.streamingOn && (
                          <div className="mt-2 flex gap-1.5">
                            {r.streamingOn.map((s) => (
                              <span key={s} className="pill text-xs px-2 py-0.5">{s}</span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.div>
              ))}
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
}