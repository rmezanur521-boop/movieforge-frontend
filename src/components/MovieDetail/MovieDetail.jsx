import TrailerCanvas from "./TrailerCanvas";

export default function MovieDetail({ movie }) {
  return (
    <div className="movie-detail">
      <TrailerCanvas title={movie.title} trailer={movie.trailer} />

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