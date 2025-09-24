"use client";
import React, { useState } from "react";

const SPAHomePage: React.FC = () => {
  const [page, setPage] = useState<"home" | "about">("home");

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center px-6 text-center">

      {/* Header */}
      <header className="flex justify-end gap-6 w-full max-w-4xl mb-12 fixed top-0 z-50 bg-white shadow-md py-4">
        <button
          className={`px-4 py-2 rounded-lg font-semibold hover:bg-gray-200 transition ${
            page === "home" ? "bg-gray-200" : ""
          }`}
          onClick={() => setPage("home")}
        >
          Home
        </button>
        <button
          className={`px-4 py-2 rounded-lg font-semibold hover:bg-gray-200 transition ${
            page === "about" ? "bg-gray-200" : ""
          }`}
          onClick={() => setPage("about")}
        >
          About
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center space-y-8 pt-32 max-w-3xl text-center">

        {/* Home Section */}
        {page === "home" && (
          <div className="space-y-6">
            <h1 className="text-6xl font-bold animate-bounce">MyPortal</h1>
            <p className="text-lg text-gray-600 animate-fadeIn">
              Welcome to MyPortal, your gateway to awesome content! Click on About to learn more.
            </p>
            <button className="mt-4 bg-blue-600 text-white font-bold px-8 py-3 rounded-full shadow-lg hover:bg-blue-700 transition duration-300 animate-pulse">
              Get Started
            </button>
          </div>
        )}

        {/* About Section */}
        {page === "about" && (
          <div className="space-y-6">
            <h1 className="text-5xl font-bold animate-bounce">About MyPortal</h1>
            <p className="text-lg text-gray-600 animate-fadeIn">
              MyPortal is a minimalistic web portal designed for clarity, usability, and responsiveness.
            </p>
            <ul className="list-disc list-inside text-gray-600 space-y-2 animate-fadeIn">
              <li>Central stable content.</li>
              <li>Clean design without pictures.</li>
              <li>Light theme for easy readability.</li>
              <li>SPA-style section switching.</li>
            </ul>
            <button className="mt-4 bg-blue-600 text-white font-bold px-8 py-3 rounded-full shadow-lg hover:bg-blue-700 transition duration-300 animate-pulse">
              Learn More
            </button>
          </div>
        )}

      </main>
    </div>
  );
};

export default SPAHomePage;
