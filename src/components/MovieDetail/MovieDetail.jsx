export default function MovieDetail({ movie }) {
  return (
    <div className="movie-detail">
      <div className="trailer-frame">
        <span className="trailer-title">{movie.title}</span>
        <button className="play-button" disabled>▶</button>
      </div>

      <div className="likes">Likes: {movie.likes}</div>

      <div className="reviews">
        {movie.reviews.length === 0 ? (
          <p>No reviews yet.</p>
        ) : (
          <ul>
            {movie.reviews.map((review, i) => (
              <li key={i}>{review}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}