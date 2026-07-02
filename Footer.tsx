import React, { useState } from "react";
import { GALLERY_DATA } from "../data";
import { GalleryItem } from "../types";

export default function GallerySection() {
  const categories = [
    { id: "all", label: "All Photos" },
    { id: "beaches", label: "🏖️ Beaches" },
    { id: "mountains", label: "🏔️ Mountains" },
    { id: "heritage", label: "🏛️ Heritage" },
    { id: "happy-travelers", label: "👪 Travelers" },
    { id: "transport", label: "✈️ Fleets & Flights" }
  ];

  const [activeCategory, setActiveCategory] = useState("all");

  const filteredGallery = GALLERY_DATA.filter((item: GalleryItem) => {
    if (activeCategory === "all") return true;
    return item.category === activeCategory;
  });

  return (
    <section id="gallery-section" className="py-20 sm:py-28 bg-white dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold uppercase tracking-widest text-orange-500 dark:text-orange-400 mb-3">
            Inspiration Gallery
          </h2>
          <p className="font-sans font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-tight leading-none mb-4">
            Glance Through Our Travel Expeditions
          </p>
          <div className="h-1 w-20 bg-blue-600 mx-auto rounded-full mb-6" />
          <p className="font-sans text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            Beautiful beach shorelines, snow-covered mountain valleys, sacred pilgrimage monuments, and comfortable modern transportation fleets.
          </p>
        </div>

        {/* Categories Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-xl font-bold text-xs sm:text-sm tracking-wide transition-all duration-300 cursor-pointer ${
                activeCategory === cat.id
                  ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                  : "bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGallery.map((item: GalleryItem) => (
            <div
              key={item.id}
              className="group relative overflow-hidden rounded-3xl aspect-[4/3] bg-slate-100 dark:bg-slate-900 border border-slate-200/40 dark:border-slate-800/40 shadow-sm"
            >
              {/* Photo */}
              <img
                src={item.url}
                alt={item.caption}
                className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
              
              {/* Cover Vignette Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6" />

              {/* Caption */}
              <div className="absolute bottom-0 inset-x-0 p-6 transform translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none">
                <p className="font-sans font-bold text-white text-base leading-tight mb-1">
                  {item.caption}
                </p>
                <span className="text-[10px] uppercase font-bold text-teal-400 tracking-widest">
                  {item.category.replace("-", " ")}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
