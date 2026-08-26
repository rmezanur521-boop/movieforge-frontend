import { useState } from "react";
import { ThumbsUp, MessageCircle, ChevronDown, ChevronUp } from "lucide-react";
import { useInfiniteScroll } from "../../hooks/useInfiniteScroll";
import VideoModal from "../VideoModal/VideoModal";

export default function GalleryView({ movies, onLoadMore, loading }) {
  const sentinelRef = useInfiniteScroll(onLoadMore, !loading);
  const [activeIndex, setActiveIndex] = useState(null);
  const [expandedCards, setExpandedCards] = useState(() => new Set());

  function toggleCardStats(e, movieIndex) {
    e.stopPropagation();
    setExpandedCards((prev) => {
      const next = new Set(prev);
      next.has(movieIndex) ? next.delete(movieIndex) : next.add(movieIndex);
      return next;
    });
  }

  return (
    <div className="gallery-view">
      <div className="gallery-grid">
        {movies.map((movie, i) => {
          const isExpanded = expandedCards.has(movie.index);
          return (
            <div className="movie-card" key={movie.index} onClick={() => setActiveIndex(i)}>
              <div
                className="card-poster"
                style={{
                  background: `linear-gradient(135deg, ${movie.trailer.primaryColor}, ${movie.trailer.secondaryColor})`
                }}
              >
                <span>{movie.title}</span>
              </div>
              <div className="card-body">
                <h3>{movie.title}</h3>
                <div className="card-meta">
                  {movie.year} • {movie.genre}
                </div>

                <button
                  className="card-stats-toggle"
                  onClick={(e) => toggleCardStats(e, movie.index)}
                >
                  Likes & Reviews {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                </button>

                {isExpanded && (
                  <div className="card-stats">
                    <span>
                      <ThumbsUp size={14} />
                      {movie.likes} Likes
                    </span>
                    <span>
                      <MessageCircle size={14} />
                      {movie.reviews.length} Reviews
                    </span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div ref={sentinelRef} className="scroll-sentinel" />
      {loading && <p>Loading...</p>}

      {activeIndex !== null && (
        <VideoModal
          movie={movies[activeIndex]}
          onClose={() => setActiveIndex(null)}
          onPrev={activeIndex > 0 ? () => setActiveIndex(activeIndex - 1) : null}
          onNext={activeIndex < movies.length - 1 ? () => setActiveIndex(activeIndex + 1) : null}
        />
      )}
    </div>
  );
}