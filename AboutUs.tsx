import React, { useState } from "react";
import { Sparkles, Loader2, Calendar, Compass, Send, CheckCircle2, MapPin, Heart, AlertCircle, RefreshCw } from "lucide-react";
import { AIItinerary } from "../types";

export default function AITripPlanner() {
  const [destination, setDestination] = useState("");
  const [duration, setDuration] = useState("5");
  const [budget, setBudget] = useState("Mid-range");
  const [travelers, setTravelers] = useState("Family");
  const [interests, setInterests] = useState("Sightseeing & Leisure");
  
  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [itinerary, setItinerary] = useState<AIItinerary | null>(null);
  const [error, setError] = useState<string | null>(null);

  const loadingMessages = [
    "Consulting local guides & weather coordinates...",
    "Curating daily schedules and travel routes...",
    "Selecting hand-picked local food & cultural recommendations...",
    "Wrapping your luxury travel plan in a beautiful itinerary...",
  ];

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!destination.trim()) return;

    setLoading(true);
    setItinerary(null);
    setError(null);
    setLoadingStep(0);

    // Dynamic loading status simulation
    const interval = setInterval(() => {
      setLoadingStep((prev) => (prev < loadingMessages.length - 1 ? prev + 1 : prev));
    }, 2000);

    try {
      const response = await fetch("/api/gemini/plan-trip", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          destination,
          duration: parseInt(duration),
          budget,
          travelers,
          interests
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to generate travel plan.");
      }

      const data = await response.json();
      setItinerary(data);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "An unexpected error occurred. Please try again.");
    } finally {
      clearInterval(interval);
      setLoading(false);
    }
  };

  const handleSendToWhatsApp = () => {
    if (!itinerary) return;

    // Build elegant message
    let message = `*Unique Tours & Travels - AI Itinerary Inquiry*%0A%0A`;
    message += `*Destination:* ${destination}%0A`;
    message += `*Itinerary:* ${itinerary.title}%0A`;
    message += `*Tagline:* ${itinerary.tagline}%0A`;
    message += `*Duration:* ${duration} Days%0A`;
    message += `*Budget:* ${budget}%0A`;
    message += `*Travelers:* ${travelers}%0A%0A`;
    message += `*Highlights:*%0A`;
    itinerary.highlights.forEach((h) => {
      message += `- ${h}%0A`;
    });
    message += `%0AI generated this custom itinerary on your website. Please check availability and share a customized quote for this!`;

    const whatsappNumber = "919113285982"; // Bidar Unique Tours
    if (window.openWhatsAppModal) {
      // Decode message for a nice readable experience inside our modal
      const decodedMessage = decodeURIComponent(message.replace(/%0A/g, "\n"));
      window.openWhatsAppModal(decodedMessage);
    } else {
      window.open(`https://wa.me/${whatsappNumber}?text=${message}`, "_blank");
    }
  };

  return (
    <section id="ai-planner-section" className="py-20 sm:py-28 bg-slate-900 text-white transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            AI Travel Assistant
          </div>
          <h2 className="font-sans font-extrabold text-3xl sm:text-4xl text-white tracking-tight leading-none mb-4">
            Handcraft Your Dream Trip in 10 Seconds
          </h2>
          <div className="h-1 w-20 bg-blue-500 mx-auto rounded-full mb-6" />
          <p className="font-sans text-base text-slate-300 leading-relaxed">
            Specify your preferences, and our Gemini-powered engine will design a completely personalized day-by-day itinerary with local sights, packing tips, and local insider advice.
          </p>
        </div>

        {/* Grid: Form vs Output */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Form */}
          <div className="lg:col-span-5 bg-slate-950 p-6 sm:p-8 rounded-3xl border border-slate-800 shadow-xl">
            <h3 className="font-sans font-extrabold text-xl mb-6 flex items-center gap-2 text-white">
              <Compass className="w-5 h-5 text-blue-500" />
              Configure Preferences
            </h3>

            <form onSubmit={handleGenerate} className="space-y-6">
              {/* Destination Input */}
              <div>
                <label className="block text-xs font-bold uppercase text-slate-400 tracking-wider mb-2">
                  Where do you want to go?
                </label>
                <div className="relative">
                  <MapPin className="absolute left-3.5 top-3.5 w-5 h-5 text-slate-500" />
                  <input
                    type="text"
                    required
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    placeholder="e.g. Goa, Kashmir, Dubai, Bali"
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl py-3.5 pl-11 pr-4 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                  />
                </div>
              </div>

              {/* Grid: Duration & Budget */}
              <div className="grid grid-cols-2 gap-4">
                {/* Duration */}
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-400 tracking-wider mb-2">
                    Duration (Days)
                  </label>
                  <select
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl py-3 px-4 text-sm text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all cursor-pointer"
                  >
                    {[3, 4, 5, 6, 7, 10, 14].map((d) => (
                      <option key={d} value={d}>
                        {d} Days
                      </option>
                    ))}
                  </select>
                </div>

                {/* Budget */}
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-400 tracking-wider mb-2">
                    Budget Level
                  </label>
                  <select
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl py-3 px-4 text-sm text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all cursor-pointer"
                  >
                    {["Economy", "Mid-range", "Premium", "Ultra-Luxury"].map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Grid: Travelers & Interests */}
              <div className="grid grid-cols-2 gap-4">
                {/* Travelers */}
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-400 tracking-wider mb-2">
                    Travelers
                  </label>
                  <select
                    value={travelers}
                    onChange={(e) => setTravelers(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl py-3 px-4 text-sm text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all cursor-pointer"
                  >
                    {["Solo", "Couple", "Family", "Group of Friends", "Corporate"].map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Interests */}
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-400 tracking-wider mb-2">
                    Primary Vibe
                  </label>
                  <select
                    value={interests}
                    onChange={(e) => setInterests(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl py-3 px-4 text-sm text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all cursor-pointer"
                  >
                    {[
                      "Sightseeing & Leisure",
                      "Beaches & Relaxation",
                      "Adventure & Trekking",
                      "Spiritual Pilgrimage",
                      "Heritage & Culture",
                      "Culinary & Food Tour",
                    ].map((i) => (
                      <option key={i} value={i}>
                        {i}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading || !destination.trim()}
                className="w-full py-4 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:bg-slate-800 disabled:text-slate-500 text-white font-bold text-base shadow-xl shadow-blue-500/20 hover:shadow-blue-600/30 active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Planning Your Journey...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5 text-orange-400" />
                    <span>Generate AI Itinerary</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Output Display */}
          <div className="lg:col-span-7 min-h-[400px] flex flex-col justify-center rounded-3xl bg-slate-950 p-6 sm:p-8 border border-slate-800 shadow-xl relative overflow-hidden">
            {/* Ambient Background blur */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

            {/* State 1: Static Placeholder */}
            {!loading && !itinerary && !error && (
              <div className="text-center py-12 relative z-10">
                <div className="w-16 h-16 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center mx-auto mb-6 text-slate-500">
                  <Sparkles className="w-8 h-8 text-blue-500 animate-pulse" />
                </div>
                <h4 className="font-sans font-extrabold text-xl text-white mb-2">
                  No Active Itinerary
                </h4>
                <p className="font-sans text-sm text-slate-400 max-w-sm mx-auto">
                  Fill out the parameters on the left and tap generate to witness an all-inclusive custom schedule.
                </p>
              </div>
            )}

            {/* State 2: Loading State */}
            {loading && (
              <div className="text-center py-12 relative z-10">
                <div className="relative w-16 h-16 mx-auto mb-8">
                  <div className="absolute inset-0 rounded-full border-4 border-slate-800" />
                  <div className="absolute inset-0 rounded-full border-4 border-blue-500 border-t-transparent animate-spin" />
                  <Sparkles className="absolute inset-4 text-orange-400 animate-pulse" />
                </div>
                <h4 className="font-sans font-bold text-lg text-white mb-3 animate-pulse">
                  {loadingMessages[loadingStep]}
                </h4>
                <p className="text-xs text-slate-500 tracking-wider uppercase">
                  Powered by Gemini 3.5 Flash
                </p>
              </div>
            )}

            {/* State 3: Error */}
            {error && (
              <div className="text-center py-12 relative z-10">
                <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
                <h4 className="font-sans font-bold text-lg text-red-400 mb-2">
                  Generation Failed
                </h4>
                <p className="font-sans text-sm text-slate-400 max-w-md mx-auto mb-6">
                  {error}
                </p>
                <button
                  onClick={handleGenerate}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 hover:bg-slate-800 text-xs font-semibold"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Try Again
                </button>
              </div>
            )}

            {/* State 4: Formatted Result */}
            {itinerary && (
              <div className="relative z-10 space-y-6">
                
                {/* Itinerary Header */}
                <div className="border-b border-slate-800/80 pb-6">
                  <div className="flex items-center justify-between gap-4 mb-2">
                    <span className="px-3 py-1 text-[10px] font-bold tracking-widest text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-full uppercase">
                      Ready to Book
                    </span>
                    <span className="text-xs text-slate-400 font-semibold flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {duration} Days Itinerary
                    </span>
                  </div>
                  <h3 className="font-sans font-extrabold text-2xl sm:text-3xl text-white tracking-tight mb-2">
                    {itinerary.title}
                  </h3>
                  <p className="text-teal-400 font-medium italic text-sm mb-4">
                    "{itinerary.tagline}"
                  </p>
                  <p className="font-sans text-sm text-slate-300 leading-relaxed">
                    {itinerary.overview}
                  </p>
                </div>

                {/* Highlights */}
                <div>
                  <span className="block text-xs font-bold text-slate-400 tracking-wider uppercase mb-3">
                    Key Trip Highlights
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {itinerary.highlights.map((high, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                        <span>{high}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Day-by-Day Scrollable List */}
                <div>
                  <span className="block text-xs font-bold text-slate-400 tracking-wider uppercase mb-4">
                    Day-by-Day Schedule
                  </span>
                  <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                    {itinerary.days.map((d) => (
                      <div key={d.day} className="p-4 rounded-2xl bg-slate-900 border border-slate-800/60">
                        <span className="inline-block px-2.5 py-0.5 rounded-md bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold mb-2">
                          Day {d.day}
                        </span>
                        <h4 className="font-sans font-bold text-sm text-white mb-3">
                          {d.title}
                        </h4>
                        
                        <div className="space-y-3">
                          {d.activities.map((act, actIdx) => (
                            <div key={actIdx} className="pl-3 border-l-2 border-slate-800 text-xs">
                              <span className="block font-bold text-teal-400 mb-0.5 uppercase tracking-wide text-[10px]">
                                {act.time}
                              </span>
                              <span className="block font-bold text-slate-200 mb-1">
                                {act.title}
                              </span>
                              <p className="text-slate-400 leading-relaxed">
                                {act.description}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Local Tips */}
                <div className="bg-slate-900/40 border border-slate-800/60 p-4 rounded-2xl">
                  <span className="block text-xs font-bold text-orange-400 tracking-wider uppercase mb-2">
                    💡 Local Tips from Unique Travels
                  </span>
                  <ul className="space-y-1.5 text-xs text-slate-300 list-disc list-inside">
                    {itinerary.localTips.slice(0, 3).map((tip, idx) => (
                      <li key={idx} className="leading-relaxed">{tip}</li>
                    ))}
                  </ul>
                </div>

                {/* WhatsApp Action Wrapper */}
                <div className="pt-4 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <p className="text-xs text-slate-400 font-medium max-w-sm">
                    Love this itinerary? Contact us to lock down exact flight rates, premium hotels, and customized transfers.
                  </p>
                  
                  <button
                    onClick={handleSendToWhatsApp}
                    className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm shadow-xl shadow-emerald-500/20 hover:shadow-emerald-600/30 transition-all cursor-pointer group shrink-0"
                  >
                    <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    Book on WhatsApp
                  </button>
                </div>

              </div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
