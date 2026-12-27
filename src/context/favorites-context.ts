import { createContext } from "react";

export type FavoriteMovie = {
  id: number;
  title: string;
  poster_path: string | null;
  release_date?: string;
  vote_average?: number;
  overview?: string;
};

export type FavoritesContextValue = {
  favorites: FavoriteMovie[];
  toggleFavorite: (movie: FavoriteMovie) => void;
  isFavorite: (id: number | string) => boolean;
};

export const FavoritesContext = createContext<FavoritesContextValue | undefined>(undefined);
