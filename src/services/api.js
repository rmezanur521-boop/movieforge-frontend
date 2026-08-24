const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

export async function fetchMovies({
  seed,
  locale,
  page,
  pageSize,
  avgLikes,
  avgReviews,
}) {
  const params = new URLSearchParams({
    seed,
    locale,
    page,
    pageSize,
    avgLikes,
    avgReviews,
  });

  const response = await fetch(`${API_BASE}/api/movies?${params.toString()}`);

  if (!response.ok) {
    throw new Error("Failed to fetch movies");
  }

  return response.json();
}
