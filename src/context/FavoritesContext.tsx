// src/context/FavoritesContext.tsx
"use client";

import { createContext, useContext, useState, ReactNode } from "react";

// Article type
export type Article = {
  title: string;
  summary: string;
  image: string;
  source: string;
  topic: string;
};

// Context type
type FavoritesContextType = {
  favorites: Article[];
  addFavorite: (article: Article) => void;
  removeFavorite: (article: Article) => void;
};

// Create context
const FavoritesContext = createContext<FavoritesContextType>({
  favorites: [],
  addFavorite: () => {},
  removeFavorite: () => {},
});

// Provider component
export const FavoritesProvider = ({ children }: { children: ReactNode }) => {
  const [favorites, setFavorites] = useState<Article[]>([]);

  // Add article to favorites
  const addFavorite = (article: Article) => {
    setFavorites((prev) => {
      // Avoid duplicates
      if (prev.find((a) => a.title === article.title)) return prev;
      return [...prev, article];
    });
  };

  // Remove article from favorites
  const removeFavorite = (article: Article) => {
    setFavorites((prev) => prev.filter((a) => a.title !== article.title));
  };

  return (
    <FavoritesContext.Provider value={{ favorites, addFavorite, removeFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
};

// Custom hook
export const useFavorites = () => useContext(FavoritesContext);
