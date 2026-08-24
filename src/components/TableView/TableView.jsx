export default function TableView({ movies, page, onPageChange, loading }) {
  return (
    <div className="table-view">
      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>Title</th>
            <th>Actors</th>
            <th>Year</th>
            <th>Genre</th>
          </tr>
        </thead>
        <tbody>
          {movies.map((movie) => (
            <tr key={movie.index}>
              <td>{movie.index}</td>
              <td>{movie.title}</td>
              <td>{movie.actors.join(", ")}</td>
              <td>{movie.year}</td>
              <td>{movie.genre}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="pagination">
        <button disabled={page === 0} onClick={() => onPageChange(page - 1)}>
          Prev
        </button>
        <span>Page {page + 1}</span>
        <button onClick={() => onPageChange(page + 1)}>Next</button>
      </div>

      {loading && <p>Loading...</p>}
    </div>
  );
}