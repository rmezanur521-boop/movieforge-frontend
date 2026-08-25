import { useEffect, useState, useCallback } from "react";
import Toolbar from "./components/Toolbar/Toolbar";
import TableView from "./components/TableView/TableView";
import GalleryView from "./components/GalleryView/GalleryView";
import { fetchMovies } from "./services/api";

const PAGE_SIZE = 10;

export default function App() {
  const [seed, setSeed] = useState(12345);
  const [locale, setLocale] = useState("en-US");
  const [avgLikes, setAvgLikes] = useState(2);
  const [avgReviews, setAvgReviews] = useState(2);
  const [viewMode, setViewMode] = useState("table");

  const [tablePage, setTablePage] = useState(0);
  const [tableMovies, setTableMovies] = useState([]);
  const [tableLoading, setTableLoading] = useState(false);

  const [galleryPage, setGalleryPage] = useState(0);
  const [galleryMovies, setGalleryMovies] = useState([]);
  const [galleryLoading, setGalleryLoading] = useState(false);

  const params = { seed, locale, avgLikes, avgReviews };

  useEffect(() => {
    if (viewMode !== "table") return;
    let ignore = false;
    setTableLoading(true);

    fetchMovies({ ...params, page: tablePage, pageSize: PAGE_SIZE })
      .then((data) => {
        if (!ignore) setTableMovies(data);
      })
      .finally(() => {
        if (!ignore) setTableLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [viewMode, seed, locale, avgLikes, avgReviews, tablePage]);

  useEffect(() => {
    if (viewMode !== "gallery") return;
    setGalleryMovies([]);
    setGalleryPage(0);
  }, [viewMode, seed, locale, avgLikes, avgReviews]);

  useEffect(() => {
    if (viewMode !== "gallery") return;
    let ignore = false;
    setGalleryLoading(true);

    fetchMovies({ ...params, page: galleryPage, pageSize: PAGE_SIZE })
      .then((data) => {
        if (!ignore) setGalleryMovies((prev) => [...prev, ...data]);
      })
      .finally(() => {
        if (!ignore) setGalleryLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [viewMode, seed, locale, avgLikes, avgReviews, galleryPage]);

  const handleLoadMore = useCallback(() => {
    setGalleryPage((prev) => prev + 1);
  }, []);

  function resetPages() {
    setTablePage(0);
  }

  function handleSeedChange(value) {
    setSeed(value);
    resetPages();
  }

  function handleLocaleChange(value) {
    setLocale(value);
    resetPages();
  }

  function handleAvgLikesChange(value) {
    setAvgLikes(value);
    resetPages();
  }

  function handleAvgReviewsChange(value) {
    setAvgReviews(value);
    resetPages();
  }

  return (
    <div className="app">
      <Toolbar
        seed={seed}
        locale={locale}
        avgLikes={avgLikes}
        avgReviews={avgReviews}
        onSeedChange={handleSeedChange}
        onLocaleChange={handleLocaleChange}
        onAvgLikesChange={handleAvgLikesChange}
        onAvgReviewsChange={handleAvgReviewsChange}
      />

      <div className="view-toggle">
        <button className={viewMode === "table" ? "active" : ""} onClick={() => setViewMode("table")}>
          Table View
        </button>
        <button className={viewMode === "gallery" ? "active" : ""} onClick={() => setViewMode("gallery")}>
          Gallery View
        </button>
      </div>

      {viewMode === "table" ? (
        <TableView
          movies={tableMovies}
          page={tablePage}
          onPageChange={setTablePage}
          loading={tableLoading}
        />
      ) : (
        <GalleryView movies={galleryMovies} onLoadMore={handleLoadMore} loading={galleryLoading} />
      )}
    </div>
  );
}