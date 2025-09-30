// src/app/layout.tsx
import "./globals.css";
import type { Metadata } from "next";
import { FavoritesProvider } from "@/context/FavoritesContext";
import NavBar from "@/components/NavBar";

export const metadata: Metadata = {
  title: "PaperSwipe",
  description: "Swipe through today's headlines",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-[#1c2e4a] text-white min-h-screen">
        <FavoritesProvider>
          <div className="min-h-screen flex flex-col">
            {/* Top gradient/content */}
            <div className="bg-gradient-to-b from-[#1c2e4a] to-[#192841] flex-1">
              {children}
            </div>

            {/* Bottom nav */}
            <NavBar />
          </div>
        </FavoritesProvider>
      </body>
    </html>
  );
}
