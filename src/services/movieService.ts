import type { Movie } from "../types/movie";

export async function fetchMovies(): Promise<Movie[]> {
  const url = `${import.meta.env.BASE_URL}data/movies.json`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Failed to fetch movies. HTTP status: ${response.status}`);
  }

  const contentType = response.headers.get("content-type");

  if (!contentType || !contentType.includes("application/json")) {
    throw new Error("Expected JSON response from movie dataset.");
  }

  const data: unknown = await response.json();

  if (!Array.isArray(data)) {
    throw new Error("Invalid movie dataset format: expected an array.");
  }

  return data as Movie[]
}
