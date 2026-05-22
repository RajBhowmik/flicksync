import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";
import { fadeUp, staggerContainer } from "../lib/motion-presets";
import { getWatchParty, joinWatchParty, voteInParty, selectPartyMovie, getMovies } from "../services/api";
import { useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar";
import Eyebrow from "../components/Eyebrow";
import DisplayHeading from "../components/DisplayHeading";
import SpotlightCard from "../components/SpotlightCard";
import Skeleton from "../components/Skeleton";

export default function WatchPartyPage() {
  const { id } = useParams();
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [party, setParty] = useState(null);
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    if (!authLoading && !user) navigate("/login");
  }, [authLoading, user, navigate]);

  useEffect(() => {
    if (!user) return;
    Promise.all([getWatchParty(id), getMovies()])
      .then(([p, m]) => {
        setParty(p);
        setMovies(m.movies);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [id, user]);

  async function handleJoin() {
    try {
      await joinWatchParty(id);
      const p = await getWatchParty(id);
      setParty(p);
      setMsg("You joined the party");
    } catch (err) {
      setMsg(err.message);
    }
  }

  async function handleVote(movieId) {
    try {
      await voteInParty(id, movieId);
      const p = await getWatchParty(id);
      setParty(p);
      setMsg("Vote recorded");
    } catch (err) {
      setMsg(err.message);
    }
  }

  async function handleSelect(movieId) {
    try {
      await selectPartyMovie(id, movieId);
      const p = await getWatchParty(id);
      setParty(p);
      setMsg("Movie selected");
    } catch (err) {
      setMsg(err.message);
    }
  }

  if (authLoading || !user) return null;

  if (loading) {
    return (
      <div className="min-h-screen" style={{ background: "var(--surface)" }}>
        <Navbar />
        <div className="max-w-4xl mx-auto px-6 py-12">
          <Skeleton variant="card" h={300} />
        </div>
      </div>
    );
  }

  if (!party) {
    return (
      <div className="min-h-screen" style={{ background: "var(--surface)" }}>
        <Navbar />
        <div className="max-w-4xl mx-auto px-6 py-24 text-center">
          <p style={{ color: "var(--text-2)" }}>Party not found.</p>
        </div>
      </div>
    );
  }

  const isMember = party.members?.some((m) => m.userId === user.id || m.user?.id === user.id);
  const isCreator = party.creatorId === user.id || party.creator?.id === user.id;

  // Tally votes
  const voteTally = {};
  if (party.votes) {
    for (const v of party.votes) {
      const mid = v.movieId || v.movie?.id;
      if (!voteTally[mid]) {
        voteTally[mid] = { movie: v.movie, count: 0 };
      }
      voteTally[mid].count++;
    }
  }
  const sortedVotes = Object.values(voteTally).sort((a, b) => b.count - a.count);

  return (
    <div className="min-h-screen" style={{ background: "var(--surface)" }}>
      <Navbar />
      <div className="max-w-4xl mx-auto px-6 py-12">
        <motion.div variants={staggerContainer} initial="hidden" animate="visible">
          <motion.div variants={fadeUp}>
            <Eyebrow accent>WATCHPARTY</Eyebrow>
            <DisplayHeading level={1}>{party.name}</DisplayHeading>
            <p className="mt-2 text-sm" style={{ color: "var(--text-2)" }}>
              Created by {party.creator?.name || "someone"} · Status: {party.status}
            </p>
          </motion.div>

          {msg && (
            <motion.div variants={fadeUp} className="mt-4 text-sm font-semibold" style={{ color: "var(--brand)" }}>
              {msg}
            </motion.div>
          )}

          {/* Members */}
          <motion.div variants={fadeUp} className="mt-8">
            <h2 className="text-lg font-bold mb-3" style={{ color: "var(--text-1)" }}>
              <Icon icon="mynaui:users-group-solid" className="w-5 h-5 inline mr-2" style={{ color: "var(--brand)" }} />
              Members ({party.members?.length || 0})
            </h2>
            <div className="flex flex-wrap gap-3">
              {party.members?.map((m) => (
                <div key={m.id} className="flex items-center gap-2 card px-3 py-2 rounded-full">
                  <img
                    src={`https://api.dicebear.com/7.x/fun-emoji/svg?seed=${m.user?.name || "anon"}`}
                    alt={m.user?.name}
                    className="w-7 h-7 rounded-full"
                  />
                  <span className="text-sm font-semibold" style={{ color: "var(--text-1)" }}>{m.user?.name}</span>
                </div>
              ))}
            </div>
            {!isMember && (
              <button onClick={handleJoin} className="mt-3 btn-primary px-6 py-2 rounded-full font-bold text-white">
                Join this party
              </button>
            )}
          </motion.div>

          {/* Selected Movie */}
          {party.selectedMovie && (
            <motion.div variants={fadeUp} className="mt-8">
              <h2 className="text-lg font-bold mb-3" style={{ color: "var(--text-1)" }}>
                <Icon icon="mynaui:check-circle-solid" className="w-5 h-5 inline mr-2" style={{ color: "var(--brand)" }} />
                Selected movie
              </h2>
              <SpotlightCard variant="lift" className="p-6 rounded-3xl">
                <h3 className="text-xl font-bold" style={{ color: "var(--text-1)" }}>{party.selectedMovie.title}</h3>
                <p className="text-sm mt-1" style={{ color: "var(--text-2)" }}>{party.selectedMovie.plot}</p>
              </SpotlightCard>
            </motion.div>
          )}

          {/* Vote Results */}
          {sortedVotes.length > 0 && (
            <motion.div variants={fadeUp} className="mt-8">
              <h2 className="text-lg font-bold mb-3" style={{ color: "var(--text-1)" }}>Vote results</h2>
              <div className="space-y-2">
                {sortedVotes.map((v) => (
                  <div key={v.movie?.id} className="card p-4 rounded-2xl flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "var(--brand-soft)" }}>
                        <Icon icon="mynaui:film-solid" className="w-5 h-5" style={{ color: "var(--brand)" }} />
                      </div>
                      <span className="font-bold text-sm" style={{ color: "var(--text-1)" }}>{v.movie?.title}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="pill text-xs px-2 py-0.5 font-bold">{v.count} vote{v.count !== 1 ? "s" : ""}</span>
                      {isCreator && party.status === "planning" && (
                        <button
                          onClick={() => handleSelect(v.movie?.id)}
                          className="btn-primary text-xs px-3 py-1 rounded-full text-white font-bold"
                        >
                          Pick this
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Vote for movies */}
          {isMember && party.status === "planning" && movies.length > 0 && (
            <motion.div variants={fadeUp} className="mt-8">
              <h2 className="text-lg font-bold mb-3" style={{ color: "var(--text-1)" }}>
                <Icon icon="mynaui:heart-solid" className="w-5 h-5 inline mr-2" style={{ color: "var(--accent)" }} />
                Vote for a movie
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {movies.map((m) => (
                  <button
                    key={m.id}
                    onClick={() => handleVote(m.id)}
                    className="card p-4 rounded-2xl flex items-center gap-3 text-left hover:scale-[1.01]"
                    style={{ transition: "transform var(--dur-fast) var(--ease-hover)" }}
                  >
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: "var(--accent-soft)" }}>
                      <Icon icon="mynaui:film-solid" className="w-5 h-5" style={{ color: "var(--accent)" }} />
                    </div>
                    <div>
                      <p className="font-bold text-sm" style={{ color: "var(--text-1)" }}>{m.title}</p>
                      <p className="text-xs" style={{ color: "var(--text-2)" }}>{m.year} · {m.genre}</p>
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
}