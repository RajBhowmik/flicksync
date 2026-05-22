const BASE = "/api";

function getHeaders() {
  const headers = { "Content-Type": "application/json" };
  const token = localStorage.getItem("flicksync_token");
  if (token) headers.Authorization = `Bearer ${token}`;
  return headers;
}

async function request(path, options = {}) {
  const res = await fetch(`${BASE}${path}`, {
    headers: getHeaders(),
    ...options,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Request failed");
  return data;
}

// Auth
export const register = (email, name, password) =>
  request("/auth/register", { method: "POST", body: JSON.stringify({ email, name, password }) });

export const login = (email, password) =>
  request("/auth/login", { method: "POST", body: JSON.stringify({ email, password }) });

export const getMe = () => request("/auth/me");

// Movies
export const getMovies = (params = {}) => {
  const qs = new URLSearchParams(params).toString();
  return request(`/movies${qs ? `?${qs}` : ""}`);
};

export const getMovie = (id) => request(`/movies/${id}`);

export const createMovie = (data) =>
  request("/movies", { method: "POST", body: JSON.stringify(data) });

// MoodMatch
export const getMoodMatch = (data) =>
  request("/moodmatch", { method: "POST", body: JSON.stringify(data) });

// Ratings
export const getRatings = () => request("/ratings");

export const createRating = (data) =>
  request("/ratings", { method: "POST", body: JSON.stringify(data) });

export const updateRating = (id, data) =>
  request(`/ratings/${id}`, { method: "PUT", body: JSON.stringify(data) });

export const deleteRating = (id) =>
  request(`/ratings/${id}`, { method: "DELETE" });

// TastePrint
export const getTastePrint = () => request("/tasteprint");

// Bookmarks
export const getBookmarks = () => request("/bookmarks");

export const createBookmark = (data) =>
  request("/bookmarks", { method: "POST", body: JSON.stringify(data) });

export const deleteBookmark = (id) =>
  request(`/bookmarks/${id}`, { method: "DELETE" });

// WatchParty
export const getWatchParties = () => request("/watchparty");

export const createWatchParty = (data) =>
  request("/watchparty", { method: "POST", body: JSON.stringify(data) });

export const getWatchParty = (id) => request(`/watchparty/${id}`);

export const joinWatchParty = (id) =>
  request(`/watchparty/${id}/join`, { method: "POST" });

export const voteInParty = (id, movieId) =>
  request(`/watchparty/${id}/vote`, { method: "POST", body: JSON.stringify({ movieId }) });

export const selectPartyMovie = (id, movieId) =>
  request(`/watchparty/${id}/select`, { method: "PUT", body: JSON.stringify({ movieId }) });