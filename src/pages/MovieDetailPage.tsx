import { useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Heart, Star } from "lucide-react";
import { tmdbEndpoints, IMAGE_BASE_URL } from "../services/tmdb";
import type { MovieDetails } from "../services/tmdb";
import { useFetch } from "../hooks/useFetch";
import { useFavorites } from "../hooks/useFavorites";
import MovieSkeleton from "../components/MovieSkeleton";

export default function MovieDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { data: movie, loading, error } = useFetch<MovieDetails>(
    id ? tmdbEndpoints.movieDetails(id) : null,
  );
  const { toggleFavorite, isFavorite } = useFavorites();

  const cast = useMemo(() => movie?.credits?.cast?.slice(0, 8) ?? [], [movie]);

  if (loading) {
    return (
      <main className="mx-auto max-w-6xl px-4 py-8">
        <div className="mx-auto max-w-xs">
          <MovieSkeleton />
        </div>
      </main>
    );
  }

  if (error || !movie) {
    return (
      <main className="mx-auto max-w-6xl px-4 py-8 text-center">
        <p className="text-red-300">Could not load movie details.</p>
        <Link to="/" className="mt-4 inline-block text-blue-400 underline">
          Go back home
        </Link>
      </main>
    );
  }

  const favorite = isFavorite(movie.id);
  const year = movie.release_date ? movie.release_date.slice(0, 4) : "—";
  const director = movie.credits?.crew?.find((p) => p.job === "Director");

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      {movie.backdrop_path && (
        <div
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[420px] bg-cover bg-center opacity-20 blur-sm"
          style={{
            backgroundImage: `url(${IMAGE_BASE_URL}/original${movie.backdrop_path})`,
          }}
        />
      )}

      <Link
        to="/"
        className="mb-6 inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white"
      >
        <ArrowLeft size={16} /> Back to results
      </Link>

      <div className="grid gap-8 md:grid-cols-[280px_1fr] lg:grid-cols-[340px_1fr]">
        <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">
          {movie.poster_path ? (
            <img
              src={`${IMAGE_BASE_URL}/w500${movie.poster_path}`}
              alt={movie.title}
              className="w-full object-cover"
            />
          ) : (
            <div className="flex aspect-[2/3] items-center justify-center text-slate-500">
              No Poster
            </div>
          )}
        </div>

        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
            {year}
            {movie.runtime ? ` • ${movie.runtime} min` : ""}
          </p>

          <h1 className="mb-3 text-4xl font-bold text-white">{movie.title}</h1>

          {movie.tagline && (
            <p className="mb-4 italic text-slate-400">“{movie.tagline}”</p>
          )}

          <div className="mb-6 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/10 px-3 py-1 text-sm font-semibold text-amber-400">
              <Star size={14} className="fill-amber-400" />
              {typeof movie.vote_average === "number"
                ? movie.vote_average.toFixed(1)
                : "—"}
              <span className="ml-1 text-amber-400/70">/ 10</span>
            </span>

            {movie.genres?.map((genre) => (
              <span
                key={genre.id}
                className="rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-xs text-slate-300"
              >
                {genre.name}
              </span>
            ))}
          </div>

          <button
            onClick={() =>
              toggleFavorite({
                id: movie.id,
                title: movie.title,
                poster_path: movie.poster_path,
                release_date: movie.release_date,
                vote_average: movie.vote_average,
                overview: movie.overview,
              })
            }
            className={`mb-8 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition ${
              favorite
                ? "bg-red-500/15 text-red-400 ring-1 ring-red-500/40 hover:bg-red-500/25"
                : "bg-white text-slate-900 hover:bg-slate-200"
            }`}
          >
            <Heart size={16} className={favorite ? "fill-red-400" : ""} />
            {favorite ? "Remove from Favorites" : "Add to Favorites"}
          </button>

          <section className="mb-8">
            <h2 className="mb-2 text-lg font-semibold text-white">Overview</h2>
            <p className="leading-7 text-slate-300">
              {movie.overview || "No overview available for this movie."}
            </p>
          </section>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-800 bg-[#0f172a] p-4">
              <p className="mb-1 text-xs uppercase tracking-wider text-slate-500">
                Director
              </p>
              <p className="text-sm font-medium text-white">
                {director?.name || "—"}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-[#0f172a] p-4">
              <p className="mb-1 text-xs uppercase tracking-wider text-slate-500">
                Status
              </p>
              <p className="text-sm font-medium text-white">
                {movie.status || "—"}
              </p>
            </div>
          </div>

          {movie.homepage && (
            <a
              href={movie.homepage}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-block text-sm text-blue-400 underline hover:text-blue-300"
            >
              Official Website
            </a>
          )}
        </div>
      </div>

      {cast.length > 0 && (
        <section className="mt-12">
          <h2 className="mb-4 text-xl font-semibold text-white">Top Cast</h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
            {cast.map((person) => (
              <Link
                key={person.id}
                to={`/person/${person.id}`}
                className="group text-center"
              >
                <div className="mx-auto mb-2 aspect-square w-full overflow-hidden rounded-2xl bg-slate-800">
                  {person.profile_path ? (
                    <img
                      src={`${IMAGE_BASE_URL}/w185${person.profile_path}`}
                      alt={person.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-xs text-slate-500">
                      No Photo
                    </div>
                  )}
                </div>
                <p className="line-clamp-1 text-sm font-medium text-white">
                  {person.name}
                </p>
                <p className="line-clamp-1 text-xs text-slate-400">
                  {person.character}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
