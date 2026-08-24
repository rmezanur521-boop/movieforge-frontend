import { useInfiniteScroll } from "../../hooks/useInfiniteScroll";

export default function GalleryView({ movies, onLoadMore, loading }) {
  const sentinelRef = useInfiniteScroll(onLoadMore, !loading);

  return (
    <div className="gallery-view">
      <div className="gallery-grid">
        {movies.map((movie) => (
          <div className="movie-card" key={movie.index}>
            <h3>{movie.title}</h3>
            <p>{movie.year} • {movie.genre}</p>
            <p>{movie.actors.join(", ")}</p>
          </div>
        ))}
      </div>

      <div ref={sentinelRef} className="scroll-sentinel" />
      {loading && <p>Loading...</p>}
    </div>
  );
}