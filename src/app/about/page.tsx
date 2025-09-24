"use client";
import React, { useState } from "react";

const CustomAboutPage: React.FC = () => {
  const [page, setPage] = useState<"home" | "about">("about");

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center px-6 text-center">

      {/* Header */}
      <header className="flex justify-end gap-6 w-full max-w-4xl mb-12">
        <button
          className={`px-4 py-2 rounded-lg font-semibold bg-gray-200 hover:bg-gray-300 transition`}
          onClick={() => setPage("home")}
        >
          Home
        </button>
        <button
          className={`px-4 py-2 rounded-lg font-semibold bg-gray-200 hover:bg-gray-300 transition`}
          onClick={() => setPage("about")}
        >
          About
        </button>
      </header>

      {/* About Content */}
      <main className="flex flex-col items-center justify-center space-y-8 max-w-2xl text-center">
        <h1 className="text-5xl font-bold text-gray-800 animate-bounce">
          About MyPortal
        </h1>
        <p className="text-lg text-gray-600 animate-fadeIn">
          MyPortal is a modern, minimalistic web portal designed to provide users with quick access to content and tools.  
          It focuses on simplicity, clarity, and usability.
        </p>
        <p className="text-lg text-gray-600 animate-fadeIn">
          The portal contains a central search-like feature, clean layout, and responsive design.  
          Navigation is simple with Home and About buttons.
        </p>
        <ul className="list-disc list-inside text-gray-600 space-y-2 animate-fadeIn">
          <li>Minimalistic, clean, and user-friendly design.</li>
          <li>Central stable content for easy interaction.</li>
          <li>Fully responsive for mobile and desktop devices.</li>
          <li>Modern look with subtle animations.</li>
        </ul>
        <button className="mt-4 bg-blue-600 text-white font-bold px-8 py-3 rounded-full shadow-lg hover:bg-blue-700 transition duration-300 animate-pulse">
          Learn More
        </button>
      </main>
    </div>
  );
};

export default CustomAboutPage;
