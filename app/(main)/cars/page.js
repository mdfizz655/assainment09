"use client";
import { useEffect, useState } from "react";
import { api } from "../../../lib/axios";
import CarCard from "../../../components/CarCard";

import { FaSearch, FaFilter } from "react-icons/fa";

export default function ExploreCarsPage() {
  const [cars, setCars] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api
      .get(`/cars?search=${searchTerm}&filter=${filterType}`)
      .then((res) => { setCars(res.data); setLoading(false); })
      .catch(() => setLoading(false));
  }, [searchTerm, filterType]);

  return (
    <div className="py-10 min-h-screen">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-1">Explore Cars</h1>
        <p className="text-gray-500 text-sm">Find the perfect car for your journey</p>
      </div>

      {/* Search & Filter */}
      <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm mb-8 flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:max-w-sm">
          <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
          <input
            type="text"
            placeholder="Search by car name..."
            className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-gray-200 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="flex items-center gap-2 flex-wrap justify-center">
          <FaFilter className="text-blue-600 text-sm" />
          {["All", "SUV", "Sedan", "Hatchback", "Luxury"].map((type) => (
            <button
              key={type}
              onClick={() => setFilterType(type)}
              className={`px-5 py-2 rounded-xl font-semibold text-xs transition-all ${
                filterType === type
                  ? "bg-blue-600 text-white shadow-sm"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Cars Grid */}
      {loading ? (
        <div className="flex justify-center py-20">
          <div className="spinner" />
        </div>
      ) : cars.length > 0 ? (
        <>
          <p className="text-sm text-gray-500 mb-5">{cars.length} car{cars.length !== 1 ? "s" : ""} found</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {cars.map((car) => (
              <CarCard key={car._id} car={car} />
            ))}
          </div>
        </>
      ) : (
        <div className="text-center py-20">
          <div className="text-5xl mb-4">🚗</div>
          <h3 className="text-xl font-bold text-gray-400">No cars found</h3>
          <p className="text-gray-400 text-sm mt-2">Try a different search or filter</p>
        </div>
      )}
    </div>
  );
}
