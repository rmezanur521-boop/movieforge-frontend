import { useState } from "react";
import { Film, ChevronDown, ChevronUp, ChevronLeft, ChevronRight } from "lucide-react";
import MovieDetail from "../MovieDetail/MovieDetail";

export default function TableView({ movies, page, onPageChange, loading }) {
  const [expandedIndex, setExpandedIndex] = useState(null);

  function toggleExpand(index) {
    setExpandedIndex((prev) => (prev === index ? null : index));
  }

  return (
    <div className="table-view">
      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>Movie Title</th>
            <th>Actors</th>
            <th>Year</th>
            <th>Genre</th>
            <th>Trailer</th>
            <th>Reviews & Likes</th>
          </tr>
        </thead>
        <tbody>
          {movies.map((movie) => (
            <>
              <tr key={movie.index} onClick={() => toggleExpand(movie.index)} className="clickable-row">
                <td>{movie.index}</td>
                <td>{movie.title}</td>
                <td>{movie.actors.join(", ")}</td>
                <td>{movie.year}</td>
                <td>{movie.genre}</td>
                <td className="icon-cell">
                  <Film size={18} />
                </td>
                <td className="icon-cell">
                  {expandedIndex === movie.index ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </td>
              </tr>
              {expandedIndex === movie.index && (
                <tr key={`${movie.index}-detail`}>
                  <td colSpan={7}>
                    <MovieDetail movie={movie} />
                  </td>
                </tr>
              )}
            </>
          ))}
        </tbody>
      </table>

      <div className="pagination">
        <button disabled={page === 0} onClick={() => onPageChange(page - 1)}>
          <ChevronLeft size={16} />
        </button>
        <span>Page {page + 1}</span>
        <button onClick={() => onPageChange(page + 1)}>
          <ChevronRight size={16} />
        </button>
      </div>

      {loading && <p>Loading...</p>}
    </div>
  );
}