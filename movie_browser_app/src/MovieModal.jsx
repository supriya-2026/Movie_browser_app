import { useEffect, useState } from "react";

function MovieModal({ movie, onClose }) {
  const API_KEY = "51d96eeb96b1";

  const [details, setDetails] = useState(null);

  useEffect(() => {
    const getMovieDetails = async () => {
      const res = await fetch(
        `https://www.omdbapi.com/?apikey=${API_KEY}&i=${movie.imdbID}&plot=full`
      );

      const data = await res.json();

      setDetails(data);
    };

    getMovieDetails();
  }, [movie]);

  if (!details) {
    return <h2>Loading...</h2>;
  }

  return (
    <div className="modal">

      <div className="modal-content">

        <button
          className="close-btn"
          onClick={onClose}
        >
          ❌
        </button>

        <img
          src={details.Poster}
          alt={details.Title}
        />

        <h2>{details.Title}</h2>

        <p><b>⭐ IMDb:</b> {details.imdbRating}</p>

        <p><b>🎭 Genre:</b> {details.Genre}</p>

        <p><b>🎬 Director:</b> {details.Director}</p>

        <p><b>👨 Actors:</b> {details.Actors}</p>

        <p><b>🌍 Country:</b> {details.Country}</p>

        <p><b>📅 Released:</b> {details.Released}</p>

        <p><b>⏱️ Runtime:</b> {details.Runtime}</p>

        <p>{details.Plot}</p>

        <a
          href={`https://www.youtube.com/results?search_query=${details.Title}+Trailer`}
          target="_blank"
          rel="noreferrer"
        >
          <button>📺 Watch Trailer</button>
        </a>

      </div>
    </div>
  );
}

export default MovieModal