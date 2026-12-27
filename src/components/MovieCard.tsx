import { Link } from "react-router-dom";
import { Star } from "lucide-react";
import { IMAGE_BASE_URL } from "../services/tmdb";
import type { Movie } from "../services/tmdb";

type MovieCardProps = {
  movie: Movie;
};

export default function MovieCard({ movie }: MovieCardProps) {
  const year = movie.release_date ? movie.release_date.slice(0, 4) : "—";
  const rating =
    typeof movie.vote_average === "number" && movie.vote_average > 0
      ? movie.vote_average.toFixed(1)
      : "—";

  return (
    <Link
      to={`/movie/${movie.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-slate-800/80 bg-[#0f172a] transition hover:-translate-y-1 hover:border-slate-600"
    >
      <div className="relative aspect-[2/3] w-full overflow-hidden bg-slate-800">
        {movie.poster_path ? (
          <img
            src={`${IMAGE_BASE_URL}/w500${movie.poster_path}`}
            alt={movie.title}
            loading="lazy"
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-sm text-slate-500">
            No Poster
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="mb-2 flex items-start justify-between gap-2">
          <h3 className="line-clamp-1 text-base font-semibold text-white">
            {movie.title}
          </h3>
          <span className="shrink-0 rounded-full bg-slate-800 px-2.5 py-0.5 text-xs text-slate-300">
            {year}
          </span>
        </div>

        <p className="mb-4 line-clamp-2 flex-1 text-xs leading-relaxed text-slate-400">
          {movie.overview || "No description available yet."}
        </p>

        <div className="flex items-center justify-between pt-2 text-xs">
          <span className="flex items-center gap-1 rounded-full bg-amber-500/10 px-2.5 py-1 font-medium text-amber-400">
            <Star size={12} className="fill-amber-400" />
            {rating}
          </span>
          <span className="font-semibold tracking-wider text-slate-400 transition group-hover:text-white">
            DETAILS
          </span>
        </div>
      </div>
    </Link>
  );
}
