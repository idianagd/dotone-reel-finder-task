import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { useFavorites } from "../hooks/useFavorites";
import MovieCard from "../components/MovieCard";

export default function FavoritesPage() {
  const { favorites } = useFavorites();

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <div className="mb-8 flex items-end gap-3">
        <h1 className="flex items-center gap-2 text-3xl font-bold text-white">
          <Heart className="fill-red-500 text-red-500" />
          My Favorites
        </h1>
        <span className="mb-1 text-sm text-slate-400">
          ({favorites.length} {favorites.length === 1 ? "movie" : "movies"})
        </span>
      </div>

      {favorites.length === 0 ? (
        <div className="rounded-2xl border border-slate-800 bg-[#0f172a] p-12 text-center">
          <p className="text-lg font-medium text-white">No favorites yet</p>
          <p className="mt-1 text-sm text-slate-400">
            Open a movie and click “Add to Favorites”.
          </p>
          <Link
            to="/"
            className="mt-5 inline-block rounded-full bg-blue-600 px-5 py-2 text-sm font-medium text-white hover:bg-blue-500"
          >
            Browse Movies
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {favorites.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </main>
  );
}
