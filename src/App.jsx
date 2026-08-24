import { useEffect, useState } from "react";
import Toolbar from "./components/Toolbar/Toolbar";
import TableView from "./components/TableView/TableView";
import { fetchMovies } from "./services/api";

const PAGE_SIZE = 10;

export default function App() {
  const [seed, setSeed] = useState(12345);
  const [locale, setLocale] = useState("en-US");
  const [avgLikes, setAvgLikes] = useState(2);
  const [avgReviews, setAvgReviews] = useState(2);
  const [page, setPage] = useState(0);
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let ignore = false;
    setLoading(true);

    fetchMovies({ seed, locale, page, pageSize: PAGE_SIZE, avgLikes, avgReviews })
      .then((data) => {
        if (!ignore) setMovies(data);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [seed, locale, avgLikes, avgReviews, page]);

  function handleSeedChange(value) {
    setSeed(value);
    setPage(0);
  }

  function handleLocaleChange(value) {
    setLocale(value);
    setPage(0);
  }

  function handleAvgLikesChange(value) {
    setAvgLikes(value);
    setPage(0);
  }

  function handleAvgReviewsChange(value) {
    setAvgReviews(value);
    setPage(0);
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

      <TableView movies={movies} page={page} onPageChange={setPage} loading={loading} />
    </div>
  );
}