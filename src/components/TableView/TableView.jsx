import { useState } from "react";
import { Film, ChevronDown, ChevronUp, ChevronLeft, ChevronRight, Download } from "lucide-react";
import MovieDetail from "../MovieDetail/MovieDetail";
import { exportTrailersAsZip } from "../../utils/exportTrailers";

export default function TableView({ movies, page, onPageChange, loading }) {
  const [expandedIndex, setExpandedIndex] = useState(null);
  const [exporting, setExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(null);

  function toggleExpand(index) {
    setExpandedIndex((prev) => (prev === index ? null : index));
  }

  async function handleExport() {
    setExporting(true);
    setExportProgress({ done: 0, total: movies.length });

    await exportTrailersAsZip(movies, (done, total) => {
      setExportProgress({ done, total });
    });

    setExporting(false);
    setExportProgress(null);
  }

  return (
    <div className="table-view">
      <div className="table-toolbar">
        <button className="export-btn" onClick={handleExport} disabled={exporting || movies.length === 0}>
          <Download size={16} />
          {exporting ? `Exporting ${exportProgress?.done}/${exportProgress?.total}...` : "Export Page as ZIP"}
        </button>
      </div>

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