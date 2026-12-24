import { useState, useEffect } from "react";
import type { Movie } from "../types/movie";
import { fetchMovies } from "../services/movieService";

function HomePage() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;

    async function loadMovies() {
      try {
        const data = await fetchMovies();

        if (!ignore) {
          setMovies(data);
        }
      } catch (err) {
        if (!ignore) {
          setError(
            err instanceof Error
              ? err.message
              : "An unexpected error occurred!",
          );
        }
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    }

    void loadMovies();

    return () => {
      ignore = true;
    };
  }, []);

  return (
    <div className="home-page">
      <section className="hero">
        <h1>Discover. Watch. Track. Repeat.</h1>
        <p>Your personal space to discover, track and manage movies.</p>
      </section>

      <section className="welcome-section">
        <h2>Welcome to Movie Watchlist</h2>
        <p>
          Organise your favourite movies and keep track of what you want to
          watch next.
        </p>
      </section>

      <section className="movie-section">
        <h2>Movie Collection</h2>

        {isLoading && <p>Loading movies...</p>}

        {error && <p className="error-message">{error}</p>}

        {!isLoading && !error && movies.length === 0 && <p>No movies found.</p>}

        {!isLoading && !error && movies.length > 0 && (
          <div>
            <p>{movies.length} movies available</p>
            <div className="movie-list">
              {movies.map((movie) => (
                <article className="movie-list-item" key={movie.id}>
                  <h3>{movie.title}</h3>

                  <p>
                    {movie.releaseYear} · {movie.genre}
                  </p>

                  <p>Status: {movie.status}</p>
                </article>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

export default HomePage;
