import { Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ScrollProgressBar from "./components/ScrollProgressBar";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import DashboardPage from "./pages/DashboardPage";
import MoviesPage from "./pages/MoviesPage";
import MovieDetailPage from "./pages/MovieDetailPage";
import MoodMatchPage from "./pages/MoodMatchPage";
import WatchPartyPage from "./pages/WatchPartyPage";

export default function App() {
  return (
    <AuthProvider>
      <ScrollProgressBar />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/movies" element={<MoviesPage />} />
        <Route path="/movies/:id" element={<MovieDetailPage />} />
        <Route path="/moodmatch" element={<MoodMatchPage />} />
        <Route path="/watchparty/:id" element={<WatchPartyPage />} />
      </Routes>
    </AuthProvider>
  );
}