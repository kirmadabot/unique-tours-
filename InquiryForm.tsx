import React from "react";
import { Star, ShieldCheck, Banknote, Sparkles, PhoneCall } from "lucide-react";

export default function WhyChooseUs() {
  const points = [
    {
      title: "Trusted Local Agency",
      description: "Based in Bidar, Karnataka with a perfect 5.0★ rating from over 40 local and regional travelers. We stand by our name and reputation.",
      icon: <Star className="w-6 h-6 text-yellow-500" />,
      color: "bg-yellow-500/10"
    },
    {
      title: "Best Price Guarantee",
      description: "No hidden charges, no sudden surprises. We offer highly competitive consolidated flight, hotel, and transport packages.",
      icon: <Banknote className="w-6 h-6 text-emerald-500" />,
      color: "bg-emerald-500/10"
    },
    {
      title: "Personalized Itineraries",
      description: "We don't do cookie-cutter trips. Our expert consultants handcraft destinations, flight paths, and accommodation styles for you.",
      icon: <Sparkles className="w-6 h-6 text-teal-500" />,
      color: "bg-teal-500/10"
    },
    {
      title: "24/7 Direct Assistance",
      description: "Peace of mind is our priority. From instant flight rebooking to hotel support, our team is accessible by phone or WhatsApp anytime.",
      icon: <PhoneCall className="w-6 h-6 text-blue-500" />,
      color: "bg-blue-500/10"
    }
  ];

  return (
    <section id="why-us-section" className="py-20 sm:py-28 bg-white dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Upper Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold uppercase tracking-widest text-orange-500 dark:text-orange-400 mb-3">
            The Unique Difference
          </h2>
          <p className="font-sans font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-tight leading-none mb-4">
            Why Travelers Choose Unique Tours & Travels
          </p>
          <div className="h-1 w-20 bg-blue-600 mx-auto rounded-full mb-6" />
          <p className="font-sans text-base text-slate-600 dark:text-slate-400">
            For years, we have served as Bidar's signature travel counselor, transforming vacations into stress-free masterpieces.
          </p>
        </div>

        {/* Value Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {points.map((pt, i) => (
            <div
              key={i}
              className="group p-8 rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-200/40 dark:border-slate-800/40 hover:border-blue-500/20 shadow-sm hover:shadow-xl transition-all duration-300"
            >
              {/* Icon container */}
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${pt.color} mb-6 transform group-hover:scale-105 transition-transform`}>
                {pt.icon}
              </div>

              {/* Title */}
              <h3 className="font-sans font-extrabold text-lg sm:text-xl text-slate-900 dark:text-white mb-3">
                {pt.title}
              </h3>

              {/* Description */}
              <p className="font-sans text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {pt.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bold Statement Banner */}
        <div className="relative mt-16 p-8 sm:p-12 rounded-3xl overflow-hidden bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-950 text-white shadow-xl">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.2),transparent)]" />
          
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-500/30 text-blue-300 text-xs font-bold uppercase tracking-wider mb-4">
                <ShieldCheck className="w-3.5 h-3.5" />
                Durable Travel Guarantee
              </span>
              <h3 className="font-sans font-extrabold text-2xl sm:text-3xl tracking-tight text-white mb-3">
                Ready to Experience Stress-Free Travel Planning?
              </h3>
              <p className="font-sans text-sm sm:text-base text-blue-200 leading-relaxed">
                Skip the hours of endless online research. Let our local Bidar experts negotiate with flight carriers and verified 5-star properties to deliver absolute perfection.
              </p>
            </div>

            <button
              onClick={() => {
                const messageText = "Hello Unique Tours and Travels, I would like to get a quote for my upcoming vacation.";
                if (window.openWhatsAppModal) {
                  window.openWhatsAppModal(messageText);
                } else {
                  window.open(`https://wa.me/919113285982?text=${encodeURIComponent(messageText)}`, "_blank");
                }
              }}
              className="px-8 py-4 rounded-2xl bg-white text-blue-900 hover:bg-slate-100 font-extrabold text-sm sm:text-base shadow-lg transition-all transform hover:-translate-y-0.5 active:scale-95 shrink-0 cursor-pointer"
            >
              Get a Quote Now
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
