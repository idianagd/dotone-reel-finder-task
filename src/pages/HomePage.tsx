import { useState } from "react";
import { Search, X } from "lucide-react";
import { tmdbEndpoints } from "../services/tmdb";
import type { GenreListResponse } from "../services/tmdb";
import { useFetch } from "../hooks/useFetch";
import { useDebounce } from "../hooks/useDebounce";
import { useInfiniteMovies } from "../hooks/useInfiniteMovies";
import MovieCard from "../components/MovieCard";
import MovieSkeleton from "../components/MovieSkeleton";
import InfiniteScrollSentinel from "../components/InfiniteScrollSentinel";

export default function HomePage() {
  const [searchInput, setSearchInput] = useState("");
  const [selectedGenre, setSelectedGenre] = useState<number | "">("");

  const debouncedSearch = useDebounce(searchInput.trim(), 400);

  const { data: genreData } = useFetch<GenreListResponse>(tmdbEndpoints.genres);
  const genres = genreData?.genres?.slice(0, 7) ?? [];

  const { movies, hasMore, loadingInitial, loadingMore, error, loadNextPage } =
    useInfiniteMovies({
      searchQuery: debouncedSearch,
      genreId: selectedGenre,
    });

  const handleGenreClick = (genreId: number | "") => {
    setSelectedGenre(genreId);
    setSearchInput("");
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <section className="mb-8 rounded-3xl border border-slate-800/80 bg-[#0c1425] p-8 text-center">
        <h2 className="mb-5 text-3xl font-bold text-white">ReelFinder</h2>

        <div className="relative mx-auto mb-5 max-w-xl">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Search movies by title..."
            className="w-full rounded-full border border-slate-700 bg-slate-900/90 py-3 pl-11 pr-10 text-sm text-white placeholder-slate-500 outline-none transition focus:border-blue-500"
          />
          {searchInput && (
            <button
              onClick={() => setSearchInput("")}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
            >
              <X size={16} />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          <button
            onClick={() => handleGenreClick("")}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
              selectedGenre === "" && !debouncedSearch
                ? "bg-white text-slate-900"
                : "border border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500"
            }`}
          >
            All Genres
          </button>
          {genres.map((genre) => (
            <button
              key={genre.id}
              onClick={() => handleGenreClick(genre.id)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                selectedGenre === genre.id && !debouncedSearch
                  ? "bg-white text-slate-900"
                  : "border border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500"
              }`}
            >
              {genre.name}
            </button>
          ))}
        </div>
      </section>

      {error && (
        <div className="mb-6 rounded-2xl border border-red-500/30 bg-red-500/10 p-6 text-center text-red-300">
          Error loading movies: {error}
        </div>
      )}

      {loadingInitial && (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <MovieSkeleton key={i} />
          ))}
        </div>
      )}

      {!loadingInitial && !error && movies.length === 0 && (
        <div className="rounded-2xl border border-slate-800 bg-[#0f172a] p-12 text-center">
          <p className="text-lg font-medium text-white">No movies found</p>
          <p className="mt-1 text-sm text-slate-400">
            Try searching for another title or clearing your genre filter.
          </p>
        </div>
      )}

      {!loadingInitial && movies.length > 0 && (
        <>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {movies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>

          <InfiniteScrollSentinel
            hasMore={hasMore}
            loadingMore={loadingMore}
            onLoadMore={loadNextPage}
            error={error}
          />
        </>
      )}
    </main>
  );
}
