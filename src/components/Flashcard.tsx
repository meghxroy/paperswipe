"use client";

import { motion, useMotionValue, useTransform, PanInfo, AnimatePresence } from "framer-motion";
import { useState } from "react";

type FlashCardProps = {
  title: string;
  summary: string;
  image: string;
  source: string;
  topic: string;
  onSwipe?: (direction: "left" | "right") => void;
  onShare?: () => void; // Swipe-down opens share modal
};

export default function FlashCard({ title, summary, image, source, topic, onSwipe, onShare }: FlashCardProps) {
  const [swiped, setSwiped] = useState(false);

  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-15, 15]);
  const scale = useTransform(x, [-200, 0, 200], [1, 1.03, 1]);
  const shadow = useTransform(
    x,
    [-200, 0, 200],
    ["0px 15px 30px rgba(0,0,0,0.4)", "0px 10px 20px rgba(0,0,0,0.2)", "0px 15px 30px rgba(0,0,0,0.4)"]
  );

  const handleDragEnd = (_: any, info: PanInfo) => {
    // Swipe left/right
    if (info.offset.x > 150) swipeCard("right");
    else if (info.offset.x < -150) swipeCard("left");
    // Swipe down for share
    else if (info.offset.y > 150) shareCard();
  };

  const swipeCard = (direction: "left" | "right") => {
    setSwiped(true);
    x.set(direction === "right" ? 500 : -500);
    onSwipe?.(direction);
  };

  const shareCard = () => {
    if (onShare) onShare(); // opens share modal
    // do not remove card from stack yet
  };

  return (
    <AnimatePresence>
      {!swiped && (
        <motion.div
          className="w-72 sm:w-80 bg-[#192841] rounded-xl overflow-hidden m-4 cursor-grab absolute"
          style={{ x, rotate, scale, boxShadow: shadow }}
          drag
          dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
          dragElastic={0.2}
          whileTap={{ cursor: "grabbing" }}
          onDragEnd={handleDragEnd}
        >
          <img src={image} alt={title} className="w-full h-40 object-cover" />
          <div className="p-4">
            <div className="text-sm text-gray-400 mb-1">{source}</div>
            <h2 className="text-white font-bold text-lg mb-2">{title}</h2>
            <p className="text-gray-300 text-sm">{summary}</p>
            <span className="inline-block mt-2 px-2 py-1 text-xs bg-[#152238] rounded-full">
              {topic}
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}


