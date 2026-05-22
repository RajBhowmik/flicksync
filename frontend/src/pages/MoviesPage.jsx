import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";
import { fadeUp, staggerContainer } from "../lib/motion-presets";
import { getMovies, createMovie } from "../services/api";
import { useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar";
import Reveal from "../components/Reveal";
import SpotlightCard from "../components/SpotlightCard";
import Eyebrow from "../components/Eyebrow";
import DisplayHeading from "../components/DisplayHeading";
import Skeleton from "../components/Skeleton";

const sampleMovies = [
  { title: "Inception", year: 2010, genre: "Sci-Fi, Thriller", director: "Christopher Nolan", plot: "A thief who steals corporate secrets through dream-sharing technology is given the task of planting an idea into the mind of a CEO.", runtime: 148, plotRadar: { action: 75, drama: 60, comedy: 10, romance: 20, thriller: 85, scifi: 90 }, streamingOn: ["Netflix", "HBO Max"] },
  { title: "The Grand Budapest Hotel", year: 2014, genre: "Comedy, Drama", director: "Wes Anderson", plot: "A writer encounters the owner of an aging high-class hotel, who tells him of his early years serving as a lobby boy.", runtime: 99, plotRadar: { action: 20, drama: 65, comedy: 90, romance: 30, thriller: 15, scifi: 0 }, streamingOn: ["Disney+", "Hulu"] },
  { title: "Parasite", year: 2019, genre: "Thriller, Drama", director: "Bong Joon-ho", plot: "Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.", runtime: 132, plotRadar: { action: 30, drama: 95, comedy: 40, romance: 10, thriller: 90, scifi: 0 }, streamingOn: ["Hulu", "Amazon Prime"] },
  { title: "Spirited Away", year: 2001, genre: "Animation, Fantasy", director: "Hayao Miyazaki", plot: "During her family's move to the suburbs, a sullen 10-year-old girl wanders into a world ruled by gods, witches, and spirits.", runtime: 125, plotRadar: { action: 30, drama: 70, comedy: 20, romance: 10, thriller: 25, scifi: 40 }, streamingOn: ["HBO Max", "Netflix"] },
  { title: "La La Land", year: 2016, genre: "Musical, Romance", director: "Damien Chazelle", plot: "While navigating their careers in Los Angeles, a pianist and an actress fall in love while attempting to reconcile their aspirations.", runtime: 128, plotRadar: { action: 5, drama: 75, comedy: 30, romance: 95, thriller: 5, scifi: 0 }, streamingOn: ["Netflix", "Amazon Prime"] },
  { title: "Mad Max: Fury Road", year: 2015, genre: "Action, Sci-Fi", director: "George Miller", plot: "In a post-apocalyptic wasteland, a woman rebels against a tyrannical ruler in search of her homeland with the aid of a group of prisoners.", runtime: 120, plotRadar: { action: 100, drama: 40, comedy: 5, romance: 15, thriller: 70, scifi: 80 }, streamingOn: ["HBO Max"] },
];

export default function MoviesPage() {
  const { user } = useAuth();
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [seeded, setSeeded] = useState(false);

  async function loadMovies(params = {}) {
    setLoading(true);
    try {
      const data = await getMovies(params);
      setMovies(data.movies);
    } catch {}
    setLoading(false);
  }

  async function seedMovies() {
    setSeeded(true);
    for (const m of sampleMovies) {
      try {
        await createMovie(m);
      } catch {}
    }
    loadMovies();
  }

  useEffect(() => {
    loadMovies();
  }, []);

  function handleSearch(e) {
    e.preventDefault();
    loadMovies(search ? { search } : {});
  }

  return (
    <div className="min-h-screen" style={{ background: "var(--surface)" }}>
      <Navbar />
      <div className="max-w-5xl mx-auto px-6 py-12">
        <Eyebrow accent>DISCOVER</Eyebrow>
        <DisplayHeading level={1} accent="last">Browse movies</DisplayHeading>

        <form onSubmit={handleSearch} className="mt-8 flex gap-3">
          <input
            className="input flex-1"
            placeholder="Search by title..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button type="submit" className="btn-primary px-6 py-2 rounded-full font-bold text-white">
            Search
          </button>
        </form>

        {loading ? (
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => <Skeleton key={i} variant="card" h={220} />)}
          </div>
        ) : movies.length === 0 ? (
          <div className="mt-12 card p-12 rounded-3xl text-center">
            <Icon icon="mynaui:film-solid" className="w-12 h-12 mx-auto mb-4" style={{ color: "var(--text-2)" }} />
            <p className="text-lg font-bold mb-2" style={{ color: "var(--text-1)" }}>No movies yet</p>
            <p className="text-sm mb-6" style={{ color: "var(--text-2)" }}>
              {user ? "Let's add some to get started." : "Sign in to add movies."}
            </p>
            {user && !seeded && (
              <button onClick={seedMovies} className="btn-primary px-6 py-2 rounded-full font-bold text-white">
                Add sample movies
              </button>
            )}
          </div>
        ) : (
          <motion.div
            className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            {movies.map((m, i) => (
              <motion.div key={m.id} variants={fadeUp} style={{ animationDelay: `${i * 0.06}s` }}>
                <Link to={`/movies/${m.id}`}>
                  <SpotlightCard variant="lift" className="p-6 rounded-3xl h-full">
                    <div className="flex items-start gap-4">
                      <div
                        className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0"
                        style={{ background: "var(--brand-soft)" }}
                      >
                        <Icon icon="mynaui:film-solid" className="w-7 h-7" style={{ color: "var(--brand)" }} />
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-bold truncate" style={{ color: "var(--text-1)" }}>{m.title}</h3>
                        <p className="text-xs mt-0.5" style={{ color: "var(--text-2)" }}>
                          {m.year} · {m.director}
                        </p>
                      </div>
                    </div>
                    <p className="mt-3 text-sm line-clamp-2" style={{ color: "var(--text-2)" }}>{m.plot}</p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {m.genre.split(",").map((g) => (
                        <span key={g} className="pill text-xs px-2 py-0.5">{g.trim()}</span>
                      ))}
                    </div>
                  </SpotlightCard>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}