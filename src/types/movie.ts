export type WatchStatus =
    | "Plan to Watch"
    | "Watching"
    | "Watched"

export type Genre =
    | "Action"
    | "Adventure"
    | "Animation"
    | "Comedy"
    | "Crime"
    | "Documentary"
    | "Drama"
    | "Fantasy"
    | "Horror"
    | "Mystery"
    | "Romance"
    | "Science Fiction"
    | "Thriller"

export interface Movie {
    id: string
    title: string
    description: string
    releaseYear: number
    genre: Genre
    duration: number
    director: string
    posterUrl: string
    status: WatchStatus
    rating: number | null
    dateAdded: string
    notes?: string
}