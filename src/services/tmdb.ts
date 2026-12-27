const API_KEY = import.meta.env.VITE_TMDB_API_KEY as string | undefined;
const BASE_URL = "https://api.themoviedb.org/3";
export const IMAGE_BASE_URL = "https://image.tmdb.org/t/p";

export type Genre = { id: number; name: string };

export type Movie = {
  id: number;
  title: string;
  poster_path: string | null;
  backdrop_path?: string | null;
  release_date?: string;
  vote_average?: number;
  overview?: string;
  tagline?: string;
  runtime?: number | null;
  genres?: Genre[];
  homepage?: string | null;
};

export type CastMember = {
  id: number;
  name: string;
  character?: string;
  profile_path: string | null;
};

export type CrewMember = {
  id: number;
  name: string;
  job?: string;
};

export type MovieDetails = Movie & {
  status?: string;
  credits?: { cast: CastMember[]; crew?: CrewMember[] };
};

export type PersonDetails = {
  id: number;
  name: string;
  profile_path: string | null;
  biography?: string;
  birthday?: string | null;
  place_of_birth?: string | null;
  known_for_department?: string;
  movie_credits?: { cast: PersonMovieCredit[] };
};

export type PersonMovieCredit = {
  id: number;
  title: string;
  poster_path: string | null;
  character?: string;
  release_date?: string;
  popularity?: number;
};

export type GenreListResponse = { genres: Genre[] };
export type MovieListResponse = {
  page: number;
  results: Movie[];
  total_pages: number;
  total_results: number;
};

export const tmdbEndpoints = {
  genres: `${BASE_URL}/genre/movie/list?api_key=${API_KEY ?? ""}&language=en-US`,
  discover: (page = 1, genreId: number | "" = "") =>
    `${BASE_URL}/discover/movie?api_key=${API_KEY ?? ""}&language=en-US&sort_by=popularity.desc&page=${page}${
      genreId ? `&with_genres=${genreId}` : ""
    }`,
  search: (query: string, page = 1) =>
    `${BASE_URL}/search/movie?api_key=${API_KEY ?? ""}&language=en-US&query=${encodeURIComponent(
      query,
    )}&page=${page}`,
  movieDetails: (id: string | number) =>
    `${BASE_URL}/movie/${id}?api_key=${API_KEY ?? ""}&language=en-US&append_to_response=credits`,
  personDetails: (id: string | number) =>
    `${BASE_URL}/person/${id}?api_key=${API_KEY ?? ""}&language=en-US&append_to_response=movie_credits`,
};
