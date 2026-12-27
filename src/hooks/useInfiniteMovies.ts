import { useCallback, useEffect, useReducer, useRef } from "react";
import { tmdbEndpoints } from "../services/tmdb";
import type { Movie, MovieListResponse } from "../services/tmdb";

const MAX_TMDB_PAGES = 500;

type State = {
  movies: Movie[];
  page: number;
  totalPages: number;
  loadingInitial: boolean;
  loadingMore: boolean;
  error: string | null;
};

type Action =
  | { type: "RESET" }
  | { type: "FETCH_START"; page: number }
  | { type: "FETCH_SUCCESS"; page: number; results?: Movie[]; totalPages?: number }
  | { type: "FETCH_ERROR"; error: string }
  | { type: "NEXT_PAGE" };

const initialState: State = {
  movies: [],
  page: 1,
  totalPages: 1,
  loadingInitial: true,
  loadingMore: false,
  error: null,
};

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "RESET":
      return {
        ...initialState,
        loadingInitial: true,
      };
    case "FETCH_START":
      return {
        ...state,
        error: null,
        loadingInitial: action.page === 1,
        loadingMore: action.page > 1,
      };
    case "FETCH_SUCCESS": {
      const incoming = action.results || [];
      const cappedTotal = Math.min(action.totalPages || 1, MAX_TMDB_PAGES);

      const nextMovies =
        action.page === 1
          ? incoming
          : (() => {
              const seen = new Set(state.movies.map((m) => m.id));
              return [...state.movies, ...incoming.filter((m) => !seen.has(m.id))];
            })();

      return {
        ...state,
        movies: nextMovies,
        totalPages: cappedTotal,
        loadingInitial: false,
        loadingMore: false,
        error: null,
      };
    }
    case "FETCH_ERROR":
      return {
        ...state,
        loadingInitial: false,
        loadingMore: false,
        error: action.error,
      };
    case "NEXT_PAGE":
      return {
        ...state,
        page: state.page + 1,
      };
    default:
      return state;
  }
}

type UseInfiniteMoviesArgs = {
  searchQuery: string;
  genreId: number | "";
};

export function useInfiniteMovies({ searchQuery, genreId }: UseInfiniteMoviesArgs) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const filterKey = `${searchQuery}::${genreId}`;

  const isFirstMountRef = useRef(true);
  const inFlightKeyRef = useRef<string | null>(null);

  useEffect(() => {
    if (isFirstMountRef.current) {
      isFirstMountRef.current = false;
      return;
    }
    inFlightKeyRef.current = null;
    dispatch({ type: "RESET" });
  }, [filterKey]);

  useEffect(() => {
    const requestId = `${filterKey}::${state.page}`;
    if (inFlightKeyRef.current === requestId) return;
    inFlightKeyRef.current = requestId;

    const controller = new AbortController();
    const url = searchQuery
      ? tmdbEndpoints.search(searchQuery, state.page)
      : tmdbEndpoints.discover(state.page, genreId);

    dispatch({ type: "FETCH_START", page: state.page });

    fetch(url, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`Request failed with status ${res.status}`);
        return res.json() as Promise<MovieListResponse>;
      })
      .then((json) => {
        dispatch({
          type: "FETCH_SUCCESS",
          page: state.page,
          results: json.results,
          totalPages: json.total_pages,
        });
      })
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === "AbortError") return;
        inFlightKeyRef.current = null;
        const message = err instanceof Error ? err.message : "Failed to load movies.";
        dispatch({
          type: "FETCH_ERROR",
          error: message,
        });
      });

    return () => {
      controller.abort();
      if (inFlightKeyRef.current === requestId) {
        inFlightKeyRef.current = null;
      }
    };
  }, [filterKey, state.page, searchQuery, genreId]);

  const hasMore = state.page < state.totalPages;

  const loadNextPage = useCallback(() => {
    if (
      state.loadingInitial ||
      state.loadingMore ||
      Boolean(state.error) ||
      !hasMore
    ) {
      return;
    }
    dispatch({ type: "NEXT_PAGE" });
  }, [state.loadingInitial, state.loadingMore, state.error, hasMore]);

  return {
    movies: state.movies,
    page: state.page,
    totalPages: state.totalPages,
    hasMore,
    loadingInitial: state.loadingInitial,
    loadingMore: state.loadingMore,
    error: state.error,
    loadNextPage,
  };
}
