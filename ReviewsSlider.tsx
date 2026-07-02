import React, { useState } from "react";
import { Clock, Tag, ArrowUpRight, Compass, ShieldAlert } from "lucide-react";
import { DESTINATIONS_DATA } from "../data";
import { Destination } from "../types";

interface DestinationsProps {
  onInquire: (destinationName: string) => void;
}

export default function Destinations({ onInquire }: DestinationsProps) {
  const [filter, setFilter] = useState<"all" | "domestic" | "international">("all");

  const filteredDestinations = DESTINATIONS_DATA.filter((dest: Destination) => {
    if (filter === "all") return true;
    return dest.region === filter;
  });

  return (
    <section id="destinations-section" className="py-20 sm:py-28 bg-white dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-xs font-bold uppercase tracking-widest text-orange-500 dark:text-orange-400 mb-3">
              Curated Destinations
            </h2>
            <p className="font-sans font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-tight leading-none mb-4">
              Explore Our Most Popular Gateways
            </p>
            <div className="h-1 w-20 bg-blue-600 rounded-full mb-4" />
            <p className="font-sans text-base text-slate-600 dark:text-slate-400 leading-relaxed">
              Handpicked escapes designed around high-end experiences, scenic vistas, and worry-free itineraries.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex gap-2 p-1.5 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 self-start md:self-end">
            {(["all", "domestic", "international"] as const).map((type) => (
              <button
                key={type}
                onClick={() => setFilter(type)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold tracking-wide uppercase transition-all duration-300 cursor-pointer ${
                  filter === type
                    ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                    : "text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400"
                }`}
              >
                {type === "all" ? "All Trips" : type === "domestic" ? "Domestic" : "International"}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredDestinations.map((dest: Destination) => (
            <div
              key={dest.id}
              className="group flex flex-col justify-between overflow-hidden rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-200/40 dark:border-slate-800/40 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              {/* Image & Price Overlay */}
              <div className="relative aspect-4/3 overflow-hidden bg-slate-200 dark:bg-slate-800">
                <img
                  src={dest.image}
                  alt={dest.name}
                  className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent" />
                
                {/* Region Badge */}
                <span className="absolute top-4 left-4 px-3 py-1 text-[10px] font-bold tracking-wider uppercase text-white bg-slate-900/60 backdrop-blur-md rounded-full">
                  {dest.region === "domestic" ? "Domestic" : "International"}
                </span>

                {/* Duration Badge */}
                <div className="absolute bottom-4 left-4 flex items-center gap-1.5 px-3 py-1 text-xs font-semibold text-white bg-slate-950/60 backdrop-blur-md rounded-full">
                  <Clock className="w-3.5 h-3.5 text-orange-400" />
                  <span>{dest.duration}</span>
                </div>
              </div>

              {/* Card Body */}
              <div className="flex-1 p-6 sm:p-8">
                {/* Header Name & Price */}
                <div className="flex items-start justify-between gap-4 mb-4">
                  <h3 className="font-sans font-extrabold text-xl sm:text-2xl text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {dest.name}
                  </h3>
                  <div className="text-right">
                    <span className="block text-[10px] uppercase font-bold text-slate-400 tracking-wide">
                      Starts From
                    </span>
                    <span className="font-sans font-extrabold text-lg sm:text-xl text-blue-600 dark:text-blue-400">
                      {dest.priceStarts}
                    </span>
                  </div>
                </div>

                {/* Description */}
                <p className="font-sans text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                  {dest.description}
                </p>

                {/* Key Highlights Bullets */}
                <div className="border-t border-slate-200/50 dark:border-slate-800/50 pt-4 mb-6">
                  <span className="block text-xs font-bold text-slate-400 tracking-wider uppercase mb-3">
                    Trip Highlights
                  </span>
                  <ul className="grid grid-cols-2 gap-x-2 gap-y-2">
                    {dest.highlights.slice(0, 4).map((h, i) => (
                      <li key={i} className="flex items-start gap-1.5 text-xs font-medium text-slate-700 dark:text-slate-300">
                        <Compass className="w-3.5 h-3.5 text-teal-500 shrink-0 mt-0.5" />
                        <span className="truncate">{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Inquiry Action */}
              <div className="px-6 pb-6 sm:px-8 sm:pb-8">
                <button
                  onClick={() => onInquire(dest.name)}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-700 text-white font-bold text-sm tracking-wide shadow-md shadow-blue-500/10 hover:shadow-lg hover:shadow-blue-500/25 transition-all cursor-pointer"
                >
                  Explore & Book
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
