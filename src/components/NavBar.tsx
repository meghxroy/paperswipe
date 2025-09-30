"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaHome, FaHeart, FaUser } from "react-icons/fa";

export default function NavBar() {
  const pathname = usePathname();

  const navItems = [
    { name: "Home", icon: <FaHome />, href: "/" },
    { name: "Favorites", icon: <FaHeart />, href: "/favorites" },
    { name: "Profile", icon: <FaUser />, href: "/profile" },
  ];

  return (
    <nav className="fixed bottom-0 w-full bg-[#152238] h-16 flex justify-around items-center shadow-inner z-50">
      {navItems.map((item) => (
        <Link key={item.name} href={item.href}>
          <div
            className={`flex flex-col items-center justify-center transition-colors duration-200 ${
              pathname === item.href
                ? "text-[#22d3ee]"
                : "text-gray-400 hover:text-[#22d3ee]"
            }`}
          >
            {item.icon}
            <span className="text-xs mt-1">{item.name}</span>
          </div>
        </Link>
      ))}
    </nav>
  );
}


