// src/components/NotFound.jsx
import React from "react";

const NotFound = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-900 px-4 text-white">
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="Not Found"
        className="w-72 sm:w-96 mb-6 animate-fadeIn"
      />
      <h1 className="text-4xl sm:text-5xl font-bold mb-4 text-white text-center">
        Oops! Page Not Found
      </h1>
      <p className="text-gray-300 text-center mb-6 max-w-md">
        The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
      </p>
      <a
        href="/"
        className="px-3 py-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold text-md rounded-xl shadow-2xl transform hover:scale-105 transition-all duration-300"
      >
        Go Back Home
      </a>
    </div>
  );
};

export default NotFound;
