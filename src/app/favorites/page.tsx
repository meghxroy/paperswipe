"use client";

import { useFavorites, Article } from "@/context/FavoritesContext";
import { motion, AnimatePresence, PanInfo } from "framer-motion";
import { useState } from "react";

export default function Favorites() {
  const { favorites, removeFavorite } = useFavorites();
  const [cards, setCards] = useState<Article[]>(favorites);
  const [undoStack, setUndoStack] = useState<Article[]>([]);

  // Swipe handler
  const handleSwipe = (direction: "left" | "right", index: number) => {
    const swipedCard = cards[index];

    // Remove from favorites if swiped right or left
    removeFavorite(swipedCard);

    // Remove from displayed cards
    setCards((prev) => prev.filter((_, i) => i !== index));

    // Add to undo stack
    setUndoStack((prev) => [swipedCard, ...prev]);
  };

  // Undo last swipe
  const handleUndo = () => {
    if (undoStack.length === 0) return;
    const lastCard = undoStack[0];
    setCards((prev) => [lastCard, ...prev]);
    setUndoStack((prev) => prev.slice(1));
  };

  if (!cards || cards.length === 0) {
    return (
      <div className="flex flex-col justify-center items-center h-[80vh] text-gray-300">
        <p>No favorites saved yet!</p>
        {undoStack.length > 0 && (
          <button
            onClick={handleUndo}
            className="mt-4 px-4 py-2 bg-[#152238] text-white rounded-lg"
          >
            Undo Last Removal
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="p-6 min-h-screen bg-[#1c2e4a] text-white">
      <h1 className="text-3xl font-semibold mb-6">Saved Articles</h1>

      <div className="relative w-full max-w-4xl mx-auto h-[600px] flex items-center justify-center">
        <AnimatePresence>
          {cards.map((article, index) => (
            <motion.div
              key={article.title}
              layout
              className="absolute w-72 sm:w-80 bg-gradient-to-b from-[#192841] to-[#152238] rounded-xl overflow-hidden shadow-lg cursor-grab"
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              whileTap={{ cursor: "grabbing" }}
              style={{ zIndex: cards.length - index }}
              onDragEnd={(_: any, info: PanInfo) => {
                if (info.offset.x > 150) handleSwipe("right", index);
                else if (info.offset.x < -150) handleSwipe("left", index);
              }}
              initial={{ scale: 1, y: 0 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ x: 500, opacity: 0, transition: { duration: 0.3 } }}
            >
              <img
                src={article.image}
                alt={article.title}
                className="w-full h-44 object-cover"
              />
              <div className="p-4">
                <div className="text-sm text-gray-400 mb-1">{article.source}</div>
                <h2 className="text-white font-bold text-lg mb-2">{article.title}</h2>
                <span className="inline-block mt-2 px-3 py-1 text-xs bg-[#1c2e4a] rounded-full">
                  {article.topic}
                </span>
              </div>

              {/* Remove button */}
              <button
                onClick={() => handleSwipe("left", index)}
                className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center rounded-full text-gray-300 hover:text-red-500 hover:bg-gray-700 transition-colors duration-200"
                title="Remove"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Undo button if stack has items */}
      {undoStack.length > 0 && (
        <div className="flex justify-center mt-6">
          <button
            onClick={handleUndo}
            className="px-4 py-2 bg-[#152238] text-white rounded-lg"
          >
            Undo Last Removal
          </button>
        </div>
      )}
    </div>
  );
}
