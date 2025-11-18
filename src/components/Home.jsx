// src/pages/Home.jsx
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-900 relative overflow-hidden">
      {/* Background Image + Dark Overlay */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2850&q=80"
          alt="Team collaboration"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/70" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 flex items-center min-h-screen px-6 py-24">
        <div className="max-w-7xl mx-auto text-center lg:text-left">
          <div className="max-w-4xl mx-auto lg:mx-0 space-y-8">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight text-white">
              Discover Our Partner <br />
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Companies
              </span>
            </h1>

            <p className="text-lg md:text-xl text-gray-300 leading-relaxed max-w-3xl mx-auto lg:mx-0">
              Frontlines Media collaborates with top industry leaders. Explore their profiles, 
              learn about their work culture, and discover exciting opportunities to connect 
              and grow your career.
            </p>

            <div className="pt-6">
              <Link to="/companies">
                <button className="px-3 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold text-md rounded-xl shadow-2xl transform hover:scale-105 transition-all duration-300">
                  View Companies
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}