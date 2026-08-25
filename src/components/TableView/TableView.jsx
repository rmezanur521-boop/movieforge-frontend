import { useState } from "react";
import { Film, ChevronRight, Download } from "lucide-react";
import VideoModal from "../VideoModal/VideoModal";
import Pagination from "../Pagination/Pagination";
import { exportTrailersAsZip } from "../../utils/exportTrailers";

export default function TableView({ movies, page, onPageChange, loading }) {
  const [activeIndex, setActiveIndex] = useState(null);
  const [exporting, setExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(null);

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
        <Pagination page={page} onPageChange={onPageChange} />
        <button className="export-btn" onClick={handleExport} disabled={exporting || movies.length === 0}>
          <Download size={16} />
          {exporting ? `Exporting ${exportProgress?.done}/${exportProgress?.total}...` : "Export Page as ZIP"}
        </button>
      </div>
      <div className="table-scroll">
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
            {movies.map((movie, i) => (
              <tr key={movie.index} onClick={() => setActiveIndex(i)} className="clickable-row">
                <td>{movie.index}</td>
                <td>{movie.title}</td>
                <td>{movie.actors.join(", ")}</td>
                <td>{movie.year}</td>
                <td>{movie.genre}</td>
                <td className="trailer-cell">
                  <Film size={18} />
                </td>
                <td className="reviews-cell">
                  <ChevronRight size={18} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Pagination page={page} onPageChange={onPageChange} />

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