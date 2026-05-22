import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";
import { fadeUp, staggerContainer } from "../lib/motion-presets";
import { useAuth } from "../context/AuthContext";
import { register } from "../services/api";
import Navbar from "../components/Navbar";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { loginUser } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const data = await register(email, name, password);
      loginUser(data.token, data.user);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen" style={{ background: "var(--surface)" }}>
      <Navbar />
      <motion.div
        className="max-w-md mx-auto px-6 py-24"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={fadeUp} className="text-center mb-8">
          <Icon icon="mynaui:sparkles-solid" className="w-10 h-10 mx-auto mb-4" style={{ color: "var(--brand)" }} />
          <h1 className="text-3xl font-extrabold" style={{ color: "var(--text-1)" }}>Create your account</h1>
          <p className="mt-2 text-sm" style={{ color: "var(--text-2)" }}>Join Flicksync and start discovering</p>
        </motion.div>

        <motion.form variants={fadeUp} onSubmit={handleSubmit} className="card p-8 rounded-3xl space-y-5">
          {error && (
            <div className="text-sm text-red-600 bg-red-50 p-3 rounded-2xl">{error}</div>
          )}
          <div>
            <label className="block text-sm font-semibold mb-1.5" style={{ color: "var(--text-1)" }}>Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="input w-full"
              placeholder="Your name"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1.5" style={{ color: "var(--text-1)" }}>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input w-full"
              placeholder="you@example.com"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1.5" style={{ color: "var(--text-1)" }}>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input w-full"
              placeholder="At least 8 characters"
              minLength={8}
              required
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full py-3 rounded-full font-bold text-white"
          >
            {loading ? "Creating account..." : "Get started →"}
          </button>
          <p className="text-center text-sm" style={{ color: "var(--text-2)" }}>
            Already have an account?{" "}
            <Link to="/login" className="font-semibold" style={{ color: "var(--brand)" }}>
              Sign in
            </Link>
          </p>
        </motion.form>
      </motion.div>
    </div>
  );
}