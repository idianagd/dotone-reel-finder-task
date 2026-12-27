import { useParams, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { tmdbEndpoints, IMAGE_BASE_URL } from "../services/tmdb";
import type { PersonDetails, PersonMovieCredit } from "../services/tmdb";
import { useFetch } from "../hooks/useFetch";

export default function PersonDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { data: person, loading, error } = useFetch<PersonDetails>(
    id ? tmdbEndpoints.personDetails(id) : null,
  );

  if (loading) {
    return (
      <main className="mx-auto max-w-6xl px-4 py-8">
        <div className="h-72 animate-pulse rounded-2xl bg-slate-800/70" />
      </main>
    );
  }

  if (error || !person) {
    return (
      <main className="mx-auto max-w-6xl px-4 py-8 text-center">
        <p className="text-red-300">Could not load person details.</p>
        <Link to="/" className="mt-4 inline-block text-blue-400 underline">
          Go back home
        </Link>
      </main>
    );
  }

  const knownFor: PersonMovieCredit[] = (person.movie_credits?.cast ?? [])
    .filter((m) => m.poster_path)
    .sort((a, b) => (b.popularity ?? 0) - (a.popularity ?? 0))
    .slice(0, 8);

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <Link
        to={-1 as unknown as string}
        onClick={(e) => {
          e.preventDefault();
          window.history.back();
        }}
        className="mb-6 inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white"
      >
        <ArrowLeft size={16} /> Back
      </Link>

      <div className="grid gap-8 md:grid-cols-[260px_1fr]">
        <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">
          {person.profile_path ? (
            <img
              src={`${IMAGE_BASE_URL}/w500${person.profile_path}`}
              alt={person.name}
              className="w-full object-cover"
            />
          ) : (
            <div className="flex aspect-[2/3] items-center justify-center text-slate-500">
              No Photo
            </div>
          )}
        </div>

        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
            {person.known_for_department || "Person"}
          </p>
          <h1 className="mb-4 text-4xl font-bold text-white">{person.name}</h1>

          <div className="mb-6 space-y-1 text-sm text-slate-400">
            {person.birthday && <p>Born: {person.birthday}</p>}
            {person.place_of_birth && <p>Place: {person.place_of_birth}</p>}
          </div>

          <section>
            <h2 className="mb-2 text-lg font-semibold text-white">Biography</h2>
            <p className="whitespace-pre-line leading-7 text-slate-300">
              {person.biography || "No biography available."}
            </p>
          </section>
        </div>
      </div>

      {knownFor.length > 0 && (
        <section className="mt-12">
          <h2 className="mb-4 text-xl font-semibold text-white">Known For</h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8">
            {knownFor.map((movie) => (
              <Link key={movie.id} to={`/movie/${movie.id}`} className="group">
                <div className="mb-2 overflow-hidden rounded-xl bg-slate-800">
                  <img
                    src={`${IMAGE_BASE_URL}/w185${movie.poster_path}`}
                    alt={movie.title}
                    loading="lazy"
                    className="aspect-[2/3] w-full object-cover transition group-hover:scale-105"
                  />
                </div>
                <p className="line-clamp-2 text-xs font-medium text-white">
                  {movie.title}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
