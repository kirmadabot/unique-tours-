import React from "react";
import { Sparkles, MessageCircle, ArrowRight, Star, ShieldCheck, MapPin, Award } from "lucide-react";

interface HeroProps {
  onPlanTrip: () => void;
  onOpenAIPlanner: () => void;
}

export default function Hero({ onPlanTrip, onOpenAIPlanner }: HeroProps) {
  const handleWhatsAppClick = (e: React.MouseEvent) => {
    e.preventDefault();
    const messageText = "Hello Unique Tours & Travels, I visited your website and would like to inquire about a tour package.";
    if (window.openWhatsAppModal) {
      window.openWhatsAppModal(messageText);
    } else {
      window.open(`https://wa.me/919113285982?text=${encodeURIComponent(messageText)}`, "_blank");
    }
  };

  // Retrieve the generated image path dynamically or use a fallback. We know the generated file's exact name
  const bgImage = "/src/assets/images/hero_cinematic_travel_1783002007407.jpg";

  return (
    <div id="hero-section" className="relative w-full min-h-[90vh] flex items-center justify-center overflow-hidden bg-slate-900 text-white">
      {/* Background Image with Dark Vignette Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={bgImage}
          alt="Luxury travel resort golden hour background"
          className="w-full h-full object-cover object-center opacity-40 scale-105 animate-subtle-zoom"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/60 to-slate-950/40 z-10" />
      </div>

      {/* Decorative Floating Ambient Blobs */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Hero Content */}
      <div className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-12 pb-16 sm:py-24 md:py-32">
        {/* Subtle Brand Tag */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/25 text-blue-300 text-xs sm:text-sm font-semibold tracking-wider uppercase mb-6 sm:mb-8 animate-fade-in">
          <Sparkles className="w-4 h-4 text-orange-400" />
          Bidar's Highly Trusted Travel Partner
        </div>

        {/* Headline */}
        <h1 className="font-sans font-extrabold text-3xl sm:text-5xl md:text-6xl tracking-tight text-white leading-tight sm:leading-none mb-6">
          Explore the World with{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-teal-300 to-orange-400">
            Absolute Confidence
          </span>
        </h1>

        {/* Subtitle */}
        <p className="max-w-3xl mx-auto font-sans font-medium text-base sm:text-xl text-slate-300 tracking-wide leading-relaxed mb-10">
          Flights • Domestic & International Tours • Premium Hotels • Train & Bus Tickets • Car Rentals • Visa Assistance
        </p>

        {/* Dual Primary Call to Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 max-w-md sm:max-w-none mx-auto">
          {/* Main Inquiry Trigger */}
          <button
            onClick={onPlanTrip}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-blue-600 text-white font-bold text-base hover:bg-blue-700 shadow-xl shadow-blue-500/30 hover:shadow-blue-600/40 transform hover:-translate-y-0.5 transition-all cursor-pointer group"
          >
            Plan My Trip
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>

          {/* AI Travel Assistant Trigger */}
          <button
            onClick={onOpenAIPlanner}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-slate-800 hover:bg-slate-700/90 text-white font-bold text-base border border-slate-700 hover:border-slate-600 shadow-xl transform hover:-translate-y-0.5 transition-all cursor-pointer group"
          >
            <Sparkles className="w-5 h-5 text-teal-400 animate-pulse" />
            AI Custom Trip Itinerary
          </button>

          {/* WhatsApp Instant Quote */}
          <button
            onClick={handleWhatsAppClick}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-emerald-600 text-white font-bold text-base hover:bg-emerald-700 shadow-xl shadow-emerald-500/20 hover:shadow-emerald-600/30 transform hover:-translate-y-0.5 transition-all cursor-pointer"
          >
            <MessageCircle className="w-5 h-5" />
            WhatsApp Us
          </button>
        </div>

        {/* Trust Badges & Metrics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-10 border-t border-slate-800/60 max-w-4xl mx-auto">
          {/* Rating Badge */}
          <div className="flex flex-col items-center p-3 rounded-2xl bg-slate-900/40 backdrop-blur-sm border border-slate-800/40">
            <div className="flex items-center gap-1 mb-1">
              <span className="font-extrabold text-xl sm:text-2xl text-white">5.0</span>
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
            </div>
            <span className="text-xs sm:text-sm text-slate-400 font-medium tracking-wide">
              40+ Google Reviews
            </span>
          </div>

          {/* Destinations Count */}
          <div className="flex flex-col items-center p-3 rounded-2xl bg-slate-900/40 backdrop-blur-sm border border-slate-800/40">
            <span className="font-extrabold text-xl sm:text-2xl text-orange-400 mb-1">100+</span>
            <span className="text-xs sm:text-sm text-slate-400 font-medium tracking-wide">
              Global Destinations
            </span>
          </div>

          {/* Support Gauge */}
          <div className="flex flex-col items-center p-3 rounded-2xl bg-slate-900/40 backdrop-blur-sm border border-slate-800/40">
            <div className="flex items-center gap-1.5 text-teal-400 mb-1">
              <ShieldCheck className="w-5 h-5" />
              <span className="font-extrabold text-xl sm:text-2xl text-white">24/7</span>
            </div>
            <span className="text-xs sm:text-sm text-slate-400 font-medium tracking-wide">
              Personalized Support
            </span>
          </div>

          {/* Local Expert Badge */}
          <div className="flex flex-col items-center p-3 rounded-2xl bg-slate-900/40 backdrop-blur-sm border border-slate-800/40">
            <div className="flex items-center gap-1.5 text-blue-400 mb-1">
              <MapPin className="w-5 h-5" />
              <span className="font-extrabold text-xl sm:text-2xl text-white">Bidar</span>
            </div>
            <span className="text-xs sm:text-sm text-slate-400 font-medium tracking-wide">
              Local Authority & Trust
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
