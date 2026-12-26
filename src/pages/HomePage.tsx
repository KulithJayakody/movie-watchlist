import { useState, useEffect } from "react";
import type { Movie } from "../types/movie";
import { fetchMovies } from "../services/movieService";
import MovieGrid from "../components/MovieGrid";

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

        {isLoading && <p role="status">Loading movies...</p>}

        {!isLoading && error !== null && (
          <p className="error-message" role="alert">
            Unable to load movies: {error}
          </p>
        )}

        {!isLoading && error === null && movies.length === 0 && (
          <p>No movies found.</p>
        )}

        {!isLoading && error === null && movies.length > 0 && (
          <div>
            <p>{movies.length} movies available</p>

            <MovieGrid movies={movies} />
          </div>
        )}
      </section>
    </div>
  );
}

export default HomePage;
