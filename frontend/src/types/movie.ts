export interface Movie {
  id: number;
  title: string;
  overview: string;
  poster_path: string;
  backdrop_path?: string;
  release_date: string;
  vote_average: number;
  genres: Genre[];
}

export interface Genre {
  id: number;
  name: string;
}

export interface MovieState {
  watchlist: Movie[];
  selectedMovie: Movie | null;
  loading: boolean;
  error: string | null;
}