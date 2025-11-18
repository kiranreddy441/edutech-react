// src/pages/About.jsx
import React from "react";
import { Instagram, Youtube, Linkedin, GraduationCap } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-white overflow-x-hidden">

      {/* Hero */}
      <section className="bg-gray-900 text-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-3 mb-8 justify-center flex-wrap">
            <GraduationCap size={22} className="text-purple-400" />
            <span className="text-gray-300 font-medium">Education in Your Language</span>
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Frontlinesmedia
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-xl sm:max-w-2xl mx-auto leading-relaxed">
            We bring world-class education to Telugu-medium students across Andhra Pradesh & Telangana — 
            in simple, clear Telugu — so no one is left behind because of language.
          </p>
        </div>
      </section>

      {/* Our Mission */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gray-800 rounded-3xl shadow-xl p-8 sm:p-12 border border-gray-700">
            <h2 className="text-4xl font-bold text-purple-400 mb-6 sm:mb-8">Our Mission</h2>
            <p className="text-gray-300 leading-8 text-base sm:text-lg">
              Every year, thousands of talented Telugu-medium students miss opportunities 
              because study material is only available in English.
            </p>
            <p className="text-gray-300 leading-8 text-base sm:text-lg mt-4 sm:mt-6">
              We change that. From Intermediate to Degree, from competitive exams to job skills — 
              we teach everything in <span className="font-bold text-purple-400">pure, simple Telugu</span> so students 
              can understand deeply, score better, and build strong careers.
            </p>
          </div>
        </div>
      </section>

      {/* Social Links */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-800">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-gray-300 font-medium mb-8">Join 1 Lakh+ Students Learning with Us</p>
          <div className="flex justify-center gap-8 sm:gap-10 flex-wrap">
            <a href="https://www.instagram.com/frontlinesmedia/?hl=en" target="_blank" className="text-purple-400 hover:text-pink-400 transition"><Instagram size={34} /></a>
            <a href="https://www.youtube.com/@Frontlinesmedia" target="_blank" className="text-red-500 hover:text-red-600 transition"><Youtube size={34} /></a>
            <a href="https://www.linkedin.com/company/frontlines-edutech-private-limited-flm/?originalSubdomain=in" target="_blank" className="text-purple-400 hover:text-pink-400 transition"><Linkedin size={34} /></a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-10 text-center border-t border-gray-700">
        <p className="text-gray-400">
          © 2025 Frontlinesmedia Edutech Pvt Ltd. Made with care in Hyderabad
        </p>
      </footer>
    </div>
  );
};

export default About;
