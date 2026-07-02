import React, { useState } from "react";
import { Sparkles, Calendar, MapPin, CheckCircle, Send, ArrowRight } from "lucide-react";
import { PACKAGES_DATA } from "../data";
import { Package } from "../types";

interface PackagesTabProps {
  onInquire: (packageName: string) => void;
}

export default function PackagesTab({ onInquire }: PackagesTabProps) {
  const tabs = [
    { id: "family", label: "👨‍👩‍👧‍👦 Family" },
    { id: "honeymoon", label: "💖 Honeymoon" },
    { id: "pilgrimage", label: "🙏 Pilgrimage" },
    { id: "adventure", label: "🎒 Adventure" },
    { id: "international", label: "✈️ International" },
    { id: "luxury", label: "💎 Luxury" }
  ];

  const [activeTab, setActiveTab] = useState<string>("family");

  const filteredPackages = PACKAGES_DATA.filter(
    (p: Package) => p.category === activeTab
  );

  return (
    <section id="packages-section" className="py-20 sm:py-28 bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold uppercase tracking-widest text-orange-500 dark:text-orange-400 mb-3">
            Handcrafted Themes
          </h2>
          <p className="font-sans font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-tight leading-none mb-4">
            Curated Packages for Every Occasion
          </p>
          <div className="h-1 w-20 bg-blue-600 mx-auto rounded-full mb-6" />
          <p className="font-sans text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            Whether you are seeking a memorable family getaway, a romantic escape, a spiritual pilgrimage, or a high-octane adventure, we have a custom plan ready for you.
          </p>
        </div>

        {/* Tab Buttons bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-3 rounded-2xl font-bold text-sm tracking-wide transition-all duration-300 transform active:scale-95 cursor-pointer ${
                activeTab === tab.id
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-500/20"
                  : "bg-white dark:bg-slate-950 text-slate-700 dark:text-slate-300 border border-slate-200/50 dark:border-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-900"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Dynamic Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredPackages.length > 0 ? (
            filteredPackages.map((p: Package) => (
              <div
                key={p.id}
                className="group flex flex-col md:flex-row overflow-hidden rounded-3xl bg-white dark:bg-slate-950 border border-slate-200/50 dark:border-slate-800/50 shadow-sm hover:shadow-xl transition-all duration-300"
              >
                {/* Image Section */}
                <div className="relative md:w-2/5 aspect-[4/3] md:aspect-auto overflow-hidden bg-slate-100 dark:bg-slate-900 shrink-0">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-slate-950/20 to-transparent" />
                  
                  {/* Category/Badge Icon */}
                  <div className="absolute top-4 left-4 p-2 bg-blue-600 text-white rounded-xl shadow-lg">
                    <Sparkles className="w-4 h-4" />
                  </div>
                </div>

                {/* Info details */}
                <div className="flex-1 p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    {/* Header: duration & price */}
                    <div className="flex items-center justify-between gap-4 mb-3">
                      <span className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                        <Calendar className="w-3.5 h-3.5 text-orange-500" />
                        {p.duration}
                      </span>
                      <span className="text-xs font-bold text-orange-600 dark:text-orange-400 uppercase tracking-wider">
                        {p.priceStarts}
                      </span>
                    </div>

                    {/* Name */}
                    <h3 className="font-sans font-extrabold text-xl text-slate-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {p.name}
                    </h3>

                    {/* Route Details */}
                    <div className="flex items-start gap-1.5 text-xs text-slate-600 dark:text-slate-400 mb-6 bg-slate-50 dark:bg-slate-900 p-2.5 rounded-xl border border-slate-200/40 dark:border-slate-800/40">
                      <MapPin className="w-3.5 h-3.5 text-blue-500 shrink-0 mt-0.5" />
                      <span className="font-medium tracking-wide">
                        Route: <strong className="text-slate-800 dark:text-slate-200">{p.route}</strong>
                      </span>
                    </div>

                    {/* Inclusions */}
                    <div className="space-y-2 mb-6">
                      {p.features.map((feat, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300">
                          <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Booking Link */}
                  <button
                    onClick={() => onInquire(`${p.name} (${p.duration})`)}
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-md hover:shadow-lg transition-all cursor-pointer"
                  >
                    Inquire via WhatsApp
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-2 text-center py-12">
              <p className="text-slate-500 dark:text-slate-400">No packages listed under this category yet. Please check back soon or inquire directly!</p>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
