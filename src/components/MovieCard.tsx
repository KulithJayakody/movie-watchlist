import type { Movie, WatchStatus } from "../types/movie";

interface MovieCardProps {
  movie: Movie;
}

const statusClasses: Record<WatchStatus, string> = {
  "Plan to Watch": "status-planned",
  Watching: "status-watching",
  Watched: "status-watched",
};

function MovieCard({ movie }: MovieCardProps) {
  const baseUrl = import.meta.env.BASE_URL;
  const posterUrl = `${baseUrl}${movie.posterUrl}`;
  const fallbackUrl = `${baseUrl}posters/placeholder.svg`;

  return (
    <article className="movie-card">
      <img
        className="movie-poster"
        src={movie.posterUrl ? posterUrl : fallbackUrl}
        alt={`${movie.title} movie poster`}
        loading="lazy"
        onError={(event) => {
          const image = event.currentTarget;

          if (image.getAttribute("src") !== fallbackUrl) {
            image.src = fallbackUrl;
          }
        }}
      />

      <div className="movie-card-content">
        <h3>{movie.title}</h3>

        <p className="movie-meta">
          {movie.releaseYear} · {movie.genre}
        </p>

        <p className="movie-meta">{movie.duration} min</p>

        <div className="movie-card-footer">
          <span className={`movie-status ${statusClasses[movie.status]}`}>
            {movie.status}
          </span>

          <span className="movie-rating">
            {movie.rating !== null ? `★ ${movie.rating}/10` : "Not rated"}
          </span>
        </div>
      </div>
    </article>
  );
}

export default MovieCard;
