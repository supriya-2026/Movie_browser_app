import { useState } from "react";
import "./App.css";
import Loader from "./Loader";
import MovieCard from "./MovieCard";
import MovieModal from "./MovieModal";

function MovieSearch() {
  const API_KEY = "d7cde767";

  const [search, setSearch] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [darkMode, setDarkMode] = useState(false);

  const [favorites, setFavorites] = useState(
    JSON.parse(localStorage.getItem("favorites")) || []
  );

  const [history, setHistory] = useState(
    JSON.parse(localStorage.getItem("history")) || []
  );

  const [selectedMovie, setSelectedMovie] = useState(null);

  const searchMovie = async () => {
    if (!search.trim()) return;

    setLoading(true);
    setError("");

    try {
      const response = await fetch(
       `https://www.omdbapi.com/?apikey=${API_KEY}&s=${search}` 
      );

      const data = await response.json();

      if (data.Response === "True") {
        setMovies(data.Search);

        const updatedHistory = [
          search,
          ...history.filter((item) => item !== search),
        ];

        setHistory(updatedHistory);

        localStorage.setItem(
          "history",
          JSON.stringify(updatedHistory)
        );
      } else {
        setMovies([]);
        setError("Movie Not Found");
      }
    } catch (err) {
      setError("Something went wrong!");
    }

    setLoading(false);
  };

  const addFavorite = (movie) => {
    const exists = favorites.find(
      (item) => item.imdbID === movie.imdbID
    );

    if (exists) return;

    const updatedFavorites = [...favorites, movie];

    setFavorites(updatedFavorites);

    localStorage.setItem(
      "favorites",
      JSON.stringify(updatedFavorites)
    );
  };
    const removeFavorite = (id) => {
  const updatedFavorites = favorites.filter(
    (movie) => movie.imdbID !== id
  );

  setFavorites(updatedFavorites);

  localStorage.setItem(
    "favorites",
    JSON.stringify(updatedFavorites)
  );
};

  return (
  <div className={darkMode ? "container dark" : "container"}>
    <h1>🎬 Movie Search App</h1>

    <button onClick={() => setDarkMode(!darkMode)}>
      {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
    </button>

    <br />
    <br />

    <input
      type="text"
      placeholder="Search Movie..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      onKeyDown={(e) => {
        if (e.key === "Enter") {
          searchMovie();
        }
      }}
    />

    <button onClick={searchMovie}>
      Search
    </button>

    <br />
    <br />

    {loading && <Loader />}

    {error && (
      <div className="error-box">
        <h2>{error}</h2>
      </div>
    )}

    {!loading && !error && (
      <div className="movie-grid">
        {movies.map((movie) => (
          <div
            key={movie.imdbID}
            onClick={() => setSelectedMovie(movie)}
          >
            <MovieCard
              movie={movie}
              onFavorite={addFavorite}
            />
          </div>
        ))}
      </div>
    )}

    <hr />

    <h2>❤️ Favorite Movies</h2>

    <div className="movie-grid">
      {favorites.map((movie) => (
        <MovieCard
          key={movie.imdbID}
          movie={movie}
          onFavorite={() => {}}
        />
      ))}
    </div>

    <hr />

    <h2>Recent Searches</h2>

    <div className="history">
      {history.map((item, index) => (
        <button
          key={index}
          onClick={() => setSearch(item)}
        >
          {item}
        </button>
      ))}
    </div>

    {selectedMovie && (
      <MovieModal
        movie={selectedMovie}
        onClose={() => setSelectedMovie(null)}
      />
    )}
  </div>
);

}

export default MovieSearch;