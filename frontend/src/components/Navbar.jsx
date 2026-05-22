import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Icon } from "@iconify/react";
import ShimmerButton from "./effects/ShimmerButton";

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="glass-nav sticky top-0 z-50 flex items-center justify-between px-6 py-3">
      <Link to="/" className="flex items-center gap-2 type-shift">
        <Icon icon="mynaui:sparkles-solid" className="w-7 h-7" style={{ color: "var(--brand)" }} />
        <span className="text-xl font-extrabold" style={{ color: "var(--text-1)" }}>Flicksync</span>
      </Link>

      <div className="flex items-center gap-4">
        {user ? (
          <>
            <Link to="/movies" className="text-sm font-medium type-shift" style={{ color: "var(--text-2)" }}>
              Movies
            </Link>
            <Link to="/moodmatch" className="text-sm font-medium type-shift" style={{ color: "var(--text-2)" }}>
              MoodMatch
            </Link>
            <Link to="/dashboard" className="text-sm font-medium type-shift" style={{ color: "var(--text-2)" }}>
              Dashboard
            </Link>
            <button onClick={logout} className="btn-secondary text-sm px-4 py-1.5 rounded-full">
              Log out
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="text-sm font-medium type-shift" style={{ color: "var(--text-2)" }}>
              Log in
            </Link>
            <ShimmerButton
              background="var(--brand)"
              shimmerColor="#fff"
              className="text-sm px-5 py-1.5"
              borderRadius="9999px"
            >
              <Link to="/register" className="text-white font-semibold">
                Get started
              </Link>
            </ShimmerButton>
          </>
        )}
      </div>
    </nav>
  );
}