// src/pages/Companies.jsx
import React, { useState, useEffect, useRef } from "react";
import {
  Search,
  MapPin,
  Building2,
  Users,
  Globe,
  Star,
  Filter,
  X,
} from "lucide-react";
import profile from "../assets/kiran_profile.png";
import axios from "axios";
const apiUrl = import.meta.env.VITE_API_URL;

const industries = ["All", "Technology", "Entertainment", "E-Commerce"];
const locations = ["All", "Delhi", "Bangalore", "Hyderabad", "Mumbai"];
const sizes = ["All", "1000-5000", "5000-10000", "10000+"];

export default function Companies() {
  const [companies, setCompanies] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedIndustry, setSelectedIndustry] = useState("All");
  const [selectedLocation, setSelectedLocation] = useState("All");
  const [selectedSize, setSelectedSize] = useState("All");

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const drawerRef = useRef(null);

  // Close sidebar when clicking outside (mobile only)
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (drawerRef.current && !drawerRef.current.contains(event.target)) {
        setIsDrawerOpen(false);
      }
    };
    if (isDrawerOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isDrawerOpen]);

  // Fetch data from backend
  const fetchJobsData = async () => {
    try {
      const response = await axios.get(`${apiUrl}/api/companies`);
      const resdata = response.data.data;
      setCompanies(resdata);
      setFiltered(resdata);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching companies:", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobsData();
  }, []);

  // Filters
  useEffect(() => {
    let result = companies;

    if (searchTerm)
      result = result.filter((c) =>
        c.name.toLowerCase().includes(searchTerm.toLowerCase())
      );

    if (selectedIndustry !== "All")
      result = result.filter((c) => c.industry === selectedIndustry);

    if (selectedLocation !== "All")
      result = result.filter((c) => c.location === selectedLocation);

    if (selectedSize !== "All")
      result = result.filter((c) => c.size === selectedSize);

    setFiltered(result);
  }, [searchTerm, selectedIndustry, selectedLocation, selectedSize, companies]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-purple-600"></div>
      </div>
    );
  }

  return (
    <div className="h-screen bg-gray-900 text-white flex overflow-hidden">

      {/* ========== LEFT SIDEBAR (STICKY ON LARGE SCREENS) ========== */}
      <div
        ref={drawerRef}
        className={`
          fixed lg:static inset-y-0 left-0 z-50 w-80 bg-gray-900 
          transform transition-transform duration-300 overflow-y-auto
          ${isDrawerOpen ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0 lg:block flex-shrink-0
        `}
      >
        <div className="p-6 space-y-3">
          {/* Close Button Mobile */}
          <div className="flex justify-end lg:hidden mb-4">
            <button
              onClick={() => setIsDrawerOpen(false)}
              className="text-gray-400 hover:text-white"
            >
              <X className="w-8 h-8" />
            </button>
          </div>

          {/* Profile Card */}
          <div className="bg-gradient-to-br from-purple-700 to-purple-900 rounded-2xl p-4 shadow-xl">
            <div className="flex items-center gap-4">
              <img
                src={profile}
                alt="Jyothi Kiran"
                className="w-20 h-20 rounded-full border-4 border-white shadow-lg"
              />
              <div>
                <h2 className="text-2xl font-bold">Kiran</h2>
                <p className="text-sm opacity-90">Frontend Developer</p>
              </div>
            </div>
          </div>

          <hr className="border-gray-700" />

          {/* FILTERS */}
          <div className="space-y-6">
            {/* Industry */}
            <div>
              <h3 className="text-lg font-semibold mb-3">Industry</h3>
              {industries.map((ind) => (
                <label key={ind} className="flex items-center gap-3 mb-2 cursor-pointer">
                  <input
                    type="radio"
                    name="industry"
                    checked={selectedIndustry === ind}
                    onChange={() => setSelectedIndustry(ind)}
                    className="w-5 h-5 accent-purple-600"
                  />
                  <span className="text-gray-300">{ind}</span>
                </label>
              ))}
            </div>

            {/* Location */}
            <div>
              <h3 className="text-lg font-semibold mb-3">Location</h3>
              {locations.map((loc) => (
                <label key={loc} className="flex items-center gap-3 mb-2 cursor-pointer">
                  <input
                    type="radio"
                    name="location"
                    checked={selectedLocation === loc}
                    onChange={() => setSelectedLocation(loc)}
                    className="w-5 h-5 accent-purple-600"
                  />
                  <span className="text-gray-300">{loc}</span>
                </label>
              ))}
            </div>

            {/* Size */}
            {/* <div>
              <h3 className="text-lg font-semibold mb-3">Company Size</h3>
              {sizes.map((sz) => (
                <label key={sz} className="flex items-center gap-3 mb-2 cursor-pointer">
                  <input
                    type="radio"
                    name="size"
                    checked={selectedSize === sz}
                    onChange={() => setSelectedSize(sz)}
                    className="w-5 h-5 accent-purple-600"
                  />
                  <span className="text-gray-300">{sz}</span>
                </label>
              ))}
            </div> */}
          </div>
        </div>
      </div>

      {/* Mobile Overlay */}
      {isDrawerOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-60 z-40 lg:hidden"
          onClick={() => setIsDrawerOpen(false)}
        />
      )}

      {/* ========== RIGHT SIDE (SCROLLABLE CONTENT) ========== */}
      <div className="flex-1 overflow-y-auto px-6 py-8 space-y-6">

        {/* Search Bar */}
        <div className="w-full lg:w-2/3 bg-gray-800 rounded-full px-5 py-3 flex items-center shadow-lg mx-auto lg:mx-0">
          <button onClick={() => setIsDrawerOpen(true)} className="lg:hidden mr-3">
            <Filter className="w-6 h-6 text-gray-400" />
          </button>
          <Search className="w-6 h-6 text-gray-400 mr-3" />
          <input
            type="text"
            placeholder="Search companies..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 bg-transparent outline-none text-white"
          />
        </div>

        {/* Company Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filtered.length === 0 ? (
            <div className="text-center py-16 col-span-full">
              <h2 className="text-3xl font-bold text-gray-500">No companies found</h2>
            </div>
          ) : (
            filtered.map((company) => (
              <div
                key={company.id}
                className="bg-gray-800 rounded-2xl p-6 shadow-lg hover:bg-gray-750 transition flex flex-col justify-between"
              >
                {/* Company Header */}
                <div className="flex items-start gap-4 mb-4">
                  <img
                    src={company.logo}
                    alt={company.name}
                    className="w-14 h-14 rounded-lg bg-white p-1 object-contain"
                  />
                  <div>
                    <h3 className="text-xl font-bold">{company.name}</h3>
                    <div className="flex items-center gap-1 text-yellow-500">
                      <Star className="w-5 h-5" fill="currentColor" />
                      <span className="text-gray-200">{company.rating}</span>
                    </div>
                  </div>
                </div>

                {/* Info Row */}
                <div className="flex flex-wrap items-center gap-6 text-gray-400 mb-4 text-sm">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" /> {company.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Building2 className="w-4 h-4" /> {company.industry}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="w-4 h-4" /> {company.size}
                  </span>
                </div>

                {/* Website */}
                <a
                  href={`https://${company.website}`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-purple-400 font-semibold hover:underline flex items-center gap-1"
                >
                  <Globe className="w-5 h-5" />
                  Visit Website
                </a>

                <hr className="border-gray-700 my-4" />

                {/* Description */}
                <p className="text-gray-300 text-sm leading-relaxed">
                  {company.description}
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
