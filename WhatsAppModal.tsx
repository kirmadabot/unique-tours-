import React from "react";
import { Compass, Users, MapPin, Award } from "lucide-react";

export default function AboutUs() {
  const achievements = [
    {
      icon: <Users className="w-6 h-6 text-blue-600 dark:text-blue-400" />,
      title: "1000+ Happy Explorers",
      description: "From custom family holidays to organized business delegations, we deliver flawless travel logistics."
    },
    {
      icon: <Compass className="w-6 h-6 text-teal-600 dark:text-teal-400" />,
      title: "100+ Curated Routes",
      description: "Carefully mapped domestic pilgrimage destinations, hill stations, beaches, and international packages."
    },
    {
      icon: <Award className="w-6 h-6 text-orange-600 dark:text-orange-400" />,
      title: "5.0★ Google Authority",
      description: "Honored with a perfect 5.0-star rating reflecting absolute service quality and local customer trust."
    }
  ];

  return (
    <section id="about-us-section" className="py-20 sm:py-28 bg-white dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Visual Collage */}
          <div className="lg:col-span-6 relative">
            <div className="aspect-[4/3] rounded-3xl overflow-hidden bg-slate-200 shadow-xl border border-slate-200/50 dark:border-slate-800/50">
              <img
                src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80"
                alt="Happy couple traveling scenic mountain road"
                className="w-full h-full object-cover object-center"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Overlapping small visual card */}
            <div className="absolute -bottom-6 -right-6 md:right-8 bg-blue-600 text-white p-6 rounded-2xl shadow-2xl max-w-xs border border-blue-500 hidden sm:block animate-fade-in">
              <span className="block font-sans font-extrabold text-3xl mb-1">5.0★</span>
              <span className="block font-sans font-bold text-sm tracking-wide mb-1">
                Verified Local Reputation
              </span>
              <p className="text-xs text-blue-100">
                A pristine track record of premium service in Bidar, Karnataka.
              </p>
            </div>
          </div>

          {/* Right Text details */}
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-bold uppercase tracking-widest text-orange-500 dark:text-orange-400">
              Who We Are
            </span>
            <h2 className="font-sans font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-tight leading-none">
              Bidar's Highly Recommended Boutique Travel Agency
            </h2>
            <div className="h-1 w-20 bg-blue-600 rounded-full" />
            
            <p className="font-sans text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
              At <strong>Unique Tours & Travels</strong>, we believe travel is not about ticket bookings—it is about carving everlasting memories. Located at KEB Road near Megure Eye Care in Bidar, we are a family-owned travel consultancy dedicated to elite vacation curations.
            </p>

            <p className="font-sans text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
              We specialize in custom flight schedules, comfortable hotel bookings, domestic and international holiday tour routing, car rentals, and streamlined visa assistance services. Our deep local roots enable us to serve you with unparalleled attention to detail.
            </p>

            {/* Achievements row list */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-slate-200/50 dark:border-slate-800/50">
              {achievements.map((ach, idx) => (
                <div key={idx} className="space-y-2">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-900 flex items-center justify-center mb-3">
                    {ach.icon}
                  </div>
                  <h4 className="font-sans font-bold text-sm text-slate-900 dark:text-white">
                    {ach.title}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {ach.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
