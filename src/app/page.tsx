"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import FlashCard from "@/components/Flashcard";
import { useFavorites, Article } from "@/context/FavoritesContext";
import { AnimatePresence, motion } from "framer-motion";

const sampleCards: Article[] = [
  {
    title: "Tech News Today",
    summary: "Latest updates in technology from around the world.",
    image: "https://source.unsplash.com/400x200/?technology",
    source: "TechCrunch",
    topic: "Tech",
  },
  {
    title: "World News Highlights",
    summary: "Major headlines from global events today.",
    image: "https://source.unsplash.com/400x200/?world",
    source: "BBC",
    topic: "World",
  },
  {
    title: "Business Insights",
    summary: "Market trends and business news you need to know.",
    image: "https://source.unsplash.com/400x200/?business",
    source: "Forbes",
    topic: "Business",
  },
];

export default function Home() {
  const router = useRouter();

  // Redirect to login if not logged in
  useEffect(() => {
    const savedProfile = localStorage.getItem("profileData");
    if (!savedProfile) {
      router.push("/login");
    }
  }, [router]);
  const [cards, setCards] = useState<Article[]>(sampleCards);
  const [undoStack, setUndoStack] = useState<Article[]>([]);
  const [showShareModal, setShowShareModal] = useState(false);
  const [shareArticle, setShareArticle] = useState<Article | null>(null);

  const { addFavorite } = useFavorites();

  const handleSwipe = (direction: "left" | "right") => {
    if (cards.length === 0) return;
    const topCard = cards[0];
    if (direction === "left") addFavorite(topCard);
    setCards((prev) => prev.slice(1));
    setUndoStack((prev) => [topCard, ...prev]);
  };

  const handleUndo = () => {
    if (undoStack.length === 0) return;
    const lastCard = undoStack[0];
    setCards((prev) => [lastCard, ...prev]);
    setUndoStack((prev) => prev.slice(1));
  };

  const handleShare = (article: Article) => {
    setShareArticle(article);
    setShowShareModal(true);
  };

  const closeShareModal = () => {
    setShowShareModal(false);
    setShareArticle(null);
  };

  return (
    <div className="relative w-full h-screen overflow-hidden text-white flex flex-col items-center justify-start pt-8">
      
      {/* --- Local Image Background --- */}
      <motion.img
        src="/background.jpg"  // <-- Your image from public folder
        alt="Background"
        className="absolute inset-0 w-full h-full object-cover opacity-20 z-0"
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* --- Undo Button --- */}
      <div className="relative z-10 flex justify-center w-full">
        <button
          onClick={handleUndo}
          className="mb-4 px-6 py-2 bg-[#152238] hover:bg-[#1d3650] text-white rounded-lg shadow-md transition-colors duration-200"
        >
          Undo
        </button>
      </div>

      {/* --- Card Container Centered --- */}
      <div className="relative z-10 w-full flex-1 flex items-center justify-center">
        <AnimatePresence>
          {cards.length > 0 ? (
            <FlashCard
              key={cards[0].title}
              {...cards[0]}
              onSwipe={(dir) => handleSwipe(dir)}
              onShare={() => handleShare(cards[0])}
            />
          ) : (
            <div className="text-gray-300 text-center text-lg">No more cards!</div>
          )}
        </AnimatePresence>
      </div>

      {/* --- Share Modal --- */}
      {showShareModal && shareArticle && (
        <motion.div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeShareModal}
        >
          <motion.div
            className="bg-[#192841] rounded-lg p-6 w-72"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 50, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-white text-lg font-bold mb-4">Share Article</h2>
            <p className="text-gray-300 mb-4">{shareArticle.title}</p>
            <div className="flex flex-col gap-2">
              <button className="px-4 py-2 bg-[#152238] hover:bg-[#1d3650] text-white rounded-lg transition-colors duration-200">
                Share via WhatsApp
              </button>
              <button className="px-4 py-2 bg-[#152238] hover:bg-[#1d3650] text-white rounded-lg transition-colors duration-200">
                Share via Twitter
              </button>
              <button className="px-4 py-2 bg-[#152238] hover:bg-[#1d3650] text-white rounded-lg transition-colors duration-200">
                Copy Link
              </button>
              <button
                onClick={closeShareModal}
                className="px-4 py-2 bg-slate-600 hover:bg-slate-700 text-white rounded-lg transition-colors duration-200"
              >
                Cancel
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
