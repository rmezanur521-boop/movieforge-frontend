import { useState } from "react";
import { ThumbsUp, MessageCircle } from "lucide-react";
import { useInfiniteScroll } from "../../hooks/useInfiniteScroll";
import MovieDetail from "../MovieDetail/MovieDetail";

export default function GalleryView({ movies, onLoadMore, loading }) {
  const sentinelRef = useInfiniteScroll(onLoadMore, !loading);
  const [expandedIndex, setExpandedIndex] = useState(null);

  function toggleExpand(index) {
    setExpandedIndex((prev) => (prev === index ? null : index));
  }

  return (
    <div className="gallery-view">
      <div className="gallery-grid">
        {movies.map((movie) => (
          <div className="movie-card" key={movie.index} onClick={() => toggleExpand(movie.index)}>
            <h3>{movie.title}</h3>
            <div className="card-meta">
              {movie.year} • {movie.genre}
            </div>
            <div className="card-stats">
              <span>
                <ThumbsUp size={14} />
                {movie.likes}
              </span>
              <span>
                <MessageCircle size={14} />
                {movie.reviews.length}
              </span>
            </div>

            {expandedIndex === movie.index && <MovieDetail movie={movie} />}
          </div>
        ))}
      </div>

      <div ref={sentinelRef} className="scroll-sentinel" />
      {loading && <p>Loading...</p>}
    </div>
  );
}