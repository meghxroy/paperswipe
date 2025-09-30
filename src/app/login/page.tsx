"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  // Pre-fill form if already saved
  useEffect(() => {
    const savedProfile = localStorage.getItem("profileData");
    if (savedProfile) {
      const data = JSON.parse(savedProfile);
      setEmail(data.email || "");
      setUsername(data.username || "");
      setPassword(data.password || "");
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const data = { email, username, password, profilePic: null };
    localStorage.setItem("profileData", JSON.stringify(data));
    alert("Login successful!");
    router.push("/profile"); // redirect to Profile page
  };

  return (
    <div className="relative w-full min-h-screen bg-[#1c2e4a] text-white flex flex-col items-center justify-center overflow-hidden">
      {/* Background */}
      <motion.img
        src="/background.jpg"
        alt="Background"
        className="absolute inset-0 w-full h-full object-cover opacity-20 z-0"
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Login Form */}
      <div className="relative z-10 bg-[#192841] p-8 rounded-xl shadow-xl w-80 flex flex-col items-center">
        <h2 className="text-2xl font-bold mb-6">Login</h2>
        <form className="w-full flex flex-col gap-4" onSubmit={handleLogin}>
          <div className="flex flex-col">
            <label className="mb-1 text-gray-300 font-semibold">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="px-4 py-2 rounded-md text-black font-medium"
            />
          </div>

          <div className="flex flex-col">
            <label className="mb-1 text-gray-300 font-semibold">Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              className="px-4 py-2 rounded-md text-black font-medium"
            />
          </div>

          <div className="flex flex-col">
            <label className="mb-1 text-gray-300 font-semibold">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="px-4 py-2 rounded-md text-black font-medium"
            />
          </div>

          <button
            type="submit"
            className="mt-4 py-2 bg-[#22d3ee] hover:bg-[#1ed1f0] text-black rounded-md font-bold shadow-md transition-colors duration-200"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}
