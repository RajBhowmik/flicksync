import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";
import { fadeUp, staggerContainer } from "../lib/motion-presets";
import { useAuth } from "../context/AuthContext";
import { getTastePrint, getRatings, getWatchParties, getBookmarks, createWatchParty } from "../services/api";
import Navbar from "../components/Navbar";
import Reveal from "../components/Reveal";
import SpotlightCard from "../components/SpotlightCard";
import StatCounter from "../components/StatCounter";
import Eyebrow from "../components/Eyebrow";
import DisplayHeading from "../components/DisplayHeading";
import Skeleton from "../components/Skeleton";

export default function DashboardPage() {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [taste, setTaste] = useState(null);
  const [ratings, setRatings] = useState([]);
  const [parties, setParties] = useState([]);
  const [bookmarks, setBookmarks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [partyName, setPartyName] = useState("");

  useEffect(() => {
    if (!authLoading && !user) navigate("/login");
  }, [authLoading, user, navigate]);

  useEffect(() => {
    if (!user) return;
    Promise.all([getTastePrint(), getRatings(), getWatchParties(), getBookmarks()])
      .then(([t, r, p, b]) => {
        setTaste(t);
        setRatings(r);
        setParties(p);
        setBookmarks(b);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [user]);

  async function handleCreateParty(e) {
    e.preventDefault();
    if (!partyName.trim()) return;
    try {
      const party = await createWatchParty({ name: partyName });
      setParties((prev) => [party, ...prev]);
      setPartyName("");
    } catch {}
  }

  if (authLoading || !user) return null;

  const radarKeys = ["action", "drama", "comedy", "romance", "thriller", "scifi"];

  return (
    <div className="min-h-screen" style={{ background: "var(--surface)" }}>
      <Navbar />
      <div className="max-w-5xl mx-auto px-6 py-12">
        <motion.div variants={staggerContainer} initial="hidden" animate="visible">
          <motion.div variants={fadeUp}>
            <Eyebrow accent>DASHBOARD</Eyebrow>
            <DisplayHeading level={1}>Hey, {user.name}</DisplayHeading>
            <p className="mt-2" style={{ color: "var(--text-2)" }}>Here's your movie world at a glance.</p>
          </motion.div>
        </motion.div>

        {loading ? (
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} variant="card" h={200} />
            ))}
          </div>
        ) : (
          <>
            {/* TastePrint Overview */}
            <Reveal className="mt-12 scroll-fade-in">
              <h2 className="text-2xl font-bold mb-6" style={{ color: "var(--text-1)" }}>
                <Icon icon="mynaui:chart-bar-solid" className="w-6 h-6 inline mr-2" style={{ color: "var(--brand)" }} />
                Your TastePrint
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <SpotlightCard variant="lift" className="p-6 rounded-3xl text-center">
                  <StatCounter value={taste?.totalRated || 0} className="text-3xl font-extrabold text-gradient" />
                  <p className="text-sm mt-1" style={{ color: "var(--text-2)" }}>Movies rated</p>
                </SpotlightCard>
                <SpotlightCard variant="lift" className="p-6 rounded-3xl text-center">
                  <StatCounter value={taste?.avgScore || 0} decimalPlaces={1} className="text-3xl font-extrabold text-gradient" />
                  <p className="text-sm mt-1" style={{ color: "var(--text-2)" }}>Avg score</p>
                </SpotlightCard>
                <SpotlightCard variant="lift" className="p-6 rounded-3xl text-center">
                  <StatCounter value={bookmarks.length} className="text-3xl font-extrabold text-gradient" />
                  <p className="text-sm mt-1" style={{ color: "var(--text-2)" }}>Bookmarks</p>
                </SpotlightCard>
                <SpotlightCard variant="lift" className="p-6 rounded-3xl text-center">
                  <StatCounter value={parties.length} className="text-3xl font-extrabold text-gradient" />
                  <p className="text-sm mt-1" style={{ color: "var(--text-2)" }}>Watch parties</p>
                </SpotlightCard>
              </div>

              {taste && taste.totalRated > 0 && (
                <div className="mt-8 card p-6 rounded-3xl">
                  <h3 className="font-bold mb-4" style={{ color: "var(--text-1)" }}>Plot Radar Average</h3>
                  <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
                    {radarKeys.map((key) => (
                      <div key={key} className="text-center">
                        <div
                          className="w-14 h-14 mx-auto rounded-2xl flex items-center justify-center font-bold text-lg"
                          style={{
                            background: `color-mix(in oklch, var(--brand) ${taste.radarAverage[key]}%, var(--surface-2))`,
                            color: taste.radarAverage[key] > 50 ? "#fff" : "var(--text-1)",
                          }}
                        >
                          {taste.radarAverage[key]}
                        </div>
                        <p className="text-xs mt-1 capitalize" style={{ color: "var(--text-2)" }}>{key}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </Reveal>

            {/* Recent Ratings */}
            <Reveal className="mt-12 scroll-fade-in">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold" style={{ color: "var(--text-1)" }}>
                  <Icon icon="mynaui:heart-solid" className="w-6 h-6 inline mr-2" style={{ color: "var(--accent)" }} />
                  Recent ratings
                </h2>
                <Link to="/movies" className="btn-secondary text-sm px-4 py-1.5 rounded-full">Browse movies</Link>
              </div>
              {ratings.length === 0 ? (
                <div className="card p-8 rounded-3xl text-center" style={{ color: "var(--text-2)" }}>
                  Nothing here yet — head to <Link to="/movies" className="font-semibold" style={{ color: "var(--brand)" }}>Movies</Link> to rate your first film.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {ratings.slice(0, 6).map((r) => (
                    <Link key={r.id} to={`/movies/${r.movieId}`} className="card p-4 rounded-2xl flex items-center gap-4 hover:scale-[1.01]" style={{ transition: "transform var(--dur-fast) var(--ease-hover)" }}>
                      <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0" style={{ background: "var(--brand-soft)" }}>
                        <Icon icon="mynaui:film-solid" className="w-6 h-6" style={{ color: "var(--brand)" }} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-sm truncate" style={{ color: "var(--text-1)" }}>{r.movie?.title || "Movie"}</p>
                        <p className="text-xs" style={{ color: "var(--text-2)" }}>{r.mood && `${r.mood} · `}{r.score}★</p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </Reveal>

            {/* Watch Parties */}
            <Reveal className="mt-12 scroll-fade-in">
              <h2 className="text-2xl font-bold mb-6" style={{ color: "var(--text-1)" }}>
                <Icon icon="mynaui:users-group-solid" className="w-6 h-6 inline mr-2" style={{ color: "var(--brand)" }} />
                Watch Parties
              </h2>
              <form onSubmit={handleCreateParty} className="flex gap-3 mb-6">
                <input
                  className="input flex-1"
                  placeholder="Name your watch party..."
                  value={partyName}
                  onChange={(e) => setPartyName(e.target.value)}
                />
                <button type="submit" className="btn-primary px-6 py-2 rounded-full font-bold text-white">Create</button>
              </form>
              {parties.length === 0 ? (
                <div className="card p-8 rounded-3xl text-center" style={{ color: "var(--text-2)" }}>
                  No parties yet. Create one above and invite friends.
                </div>
              ) : (
                <div className="space-y-3">
                  {parties.map((p) => (
                    <Link key={p.id} to={`/watchparty/${p.id}`} className="card p-4 rounded-2xl flex items-center justify-between hover:scale-[1.01]" style={{ transition: "transform var(--dur-fast) var(--ease-hover)" }}>
                      <div>
                        <p className="font-bold" style={{ color: "var(--text-1)" }}>{p.name}</p>
                        <p className="text-xs" style={{ color: "var(--text-2)" }}>
                          {p.members?.length || 1} member{(p.members?.length || 1) !== 1 ? "s" : ""} · {p.status}
                        </p>
                      </div>
                      <span className="pill text-xs px-3 py-1">{p.status}</span>
                    </Link>
                  ))}
                </div>
              )}
            </Reveal>
          </>
        )}
      </div>
    </div>
  );
}