import React, { useState, useEffect } from "react";
import { Star, ChevronLeft, ChevronRight, MessageSquare } from "lucide-react";
import { TESTIMONIALS_DATA } from "../data";

export default function ReviewsSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 5000);
    return () => clearInterval(timer);
  }, [currentIndex]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? TESTIMONIALS_DATA.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === TESTIMONIALS_DATA.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="reviews-section" className="py-20 sm:py-28 bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold uppercase tracking-widest text-orange-500 dark:text-orange-400 mb-3">
            Testimonials
          </h2>
          <p className="font-sans font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-tight leading-none mb-4">
            Loved by Hundreds of Bidar Travelers
          </p>
          <div className="h-1 w-20 bg-blue-600 mx-auto rounded-full mb-6" />
          <p className="font-sans text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Don't take our word for it. Read honest reviews from families, business owners, and local residents who book with us season after season.
          </p>
        </div>

        {/* Carousel Container */}
        <div className="max-w-4xl mx-auto relative px-4 sm:px-12">
          
          {/* Main Card */}
          <div className="bg-white dark:bg-slate-950 p-8 sm:p-12 rounded-3xl border border-slate-200/50 dark:border-slate-800/50 shadow-md relative min-h-[280px] flex flex-col justify-between overflow-hidden">
            
            {/* Quote Icon */}
            <div className="absolute top-8 right-8 text-blue-100 dark:text-blue-950 pointer-events-none">
              <MessageSquare className="w-16 h-16 fill-current" />
            </div>

            <div className="relative z-10">
              {/* Star Rating */}
              <div className="flex text-yellow-400 gap-1 mb-6">
                {[...Array(TESTIMONIALS_DATA[currentIndex].stars)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>

              {/* Comment */}
              <p className="font-sans text-base sm:text-lg text-slate-700 dark:text-slate-300 italic leading-relaxed mb-8">
                "{TESTIMONIALS_DATA[currentIndex].comment}"
              </p>
            </div>

            {/* Profile Row */}
            <div className="relative z-10 flex items-center gap-4">
              <img
                src={TESTIMONIALS_DATA[currentIndex].avatar}
                alt={TESTIMONIALS_DATA[currentIndex].name}
                className="w-12 h-12 rounded-full object-cover border border-slate-200 dark:border-slate-800"
                referrerPolicy="no-referrer"
              />
              <div>
                <h4 className="font-sans font-bold text-base text-slate-900 dark:text-white leading-none mb-1">
                  {TESTIMONIALS_DATA[currentIndex].name}
                </h4>
                <div className="flex items-center gap-2 text-xs text-slate-400 font-medium">
                  <span>{TESTIMONIALS_DATA[currentIndex].location}</span>
                  <span>•</span>
                  <span>{TESTIMONIALS_DATA[currentIndex].date}</span>
                </div>
              </div>
            </div>

          </div>

          {/* Controls buttons */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={handlePrev}
              className="p-3 rounded-xl bg-white dark:bg-slate-950 border border-slate-200/50 dark:border-slate-800/50 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900 transition-all cursor-pointer"
              aria-label="Previous review"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Indicators */}
            <div className="flex gap-1.5">
              {TESTIMONIALS_DATA.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    currentIndex === idx ? "w-6 bg-blue-600" : "w-2 bg-slate-300 dark:bg-slate-700"
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              className="p-3 rounded-xl bg-white dark:bg-slate-950 border border-slate-200/50 dark:border-slate-800/50 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900 transition-all cursor-pointer"
              aria-label="Next review"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
