"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaUserCircle } from "react-icons/fa";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
  const [profilePic, setProfilePic] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  // Load profile data from localStorage
  useEffect(() => {
    const savedProfile = localStorage.getItem("profileData");
    if (savedProfile) {
      const data = JSON.parse(savedProfile);
      setEmail(data.email || "");
      setUsername(data.username || "");
      setPassword(data.password || "");
      setProfilePic(data.profilePic || null);
    }
  }, []);

  // Update profile data
  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    const data = { email, username, password, profilePic };
    localStorage.setItem("profileData", JSON.stringify(data));
    alert("Profile updated successfully!");
  };

  // Logout and redirect
  const handleLogout = () => {
    localStorage.removeItem("profileData");
    router.push("/login"); // Redirect to login page
  };

  return (
    <div className="relative w-full min-h-screen bg-[#1c2e4a] text-white flex flex-col items-center justify-start py-12 overflow-hidden">
      
      {/* Background Image */}
      <motion.img
        src="/background.jpg" // Your downloaded image in /public
        alt="Background"
        className="absolute inset-0 w-full h-full object-cover opacity-20 z-0"
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Form Box */}
      <div className="relative z-10 bg-[#192841] p-8 rounded-xl shadow-xl w-80 flex flex-col items-center">
        
        {/* Profile Picture */}
        <div className="relative mb-6">
          {profilePic ? (
            <img
              src={profilePic}
              alt="Profile"
              className="w-24 h-24 rounded-full object-cover border-4 border-[#22d3ee]"
            />
          ) : (
            <FaUserCircle className="w-24 h-24 text-gray-400" />
          )}

          {/* Hidden file input */}
          <input
            id="profilePicInput"
            type="file"
            accept="image/*"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) {
                const reader = new FileReader();
                reader.onload = () => setProfilePic(reader.result as string);
                reader.readAsDataURL(file);
              }
            }}
            className="hidden"
          />

          {/* Overlay clickable button */}
          <label
            htmlFor="profilePicInput"
            className="absolute bottom-0 right-0 w-8 h-8 bg-[#22d3ee] rounded-full flex items-center justify-center cursor-pointer shadow-md hover:bg-[#1ed1f0] transition-colors duration-200"
          >
            <span className="text-black font-bold text-sm">+</span>
          </label>
        </div>

        {/* Form Inputs */}
        <form className="w-full flex flex-col gap-4" onSubmit={handleUpdate}>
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

          {/* Update Profile Button */}
          <button
            type="submit"
            className="mt-4 py-2 bg-[#22d3ee] hover:bg-[#1ed1f0] text-black rounded-md font-bold shadow-md transition-colors duration-200"
          >
            Update Profile
          </button>
        </form>

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="mt-4 w-full py-2 bg-slate-600 hover:bg-slate-700 text-white rounded-md font-semibold shadow-md transition-colors duration-200"
        >
          Logout
        </button>
      </div>
    </div>
  );
}













