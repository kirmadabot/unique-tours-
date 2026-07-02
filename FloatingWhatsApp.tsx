import React, { useState } from "react";
import { MessageSquare, PhoneCall, Send, CheckCircle2, Sparkles, MapPin } from "lucide-react";

interface InquiryFormProps {
  prefilledDestination?: string;
}

export default function InquiryForm({ prefilledDestination = "" }: InquiryFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [dest, setDest] = useState(prefilledDestination);
  const [date, setDate] = useState("");
  const [budget, setBudget] = useState("Mid-range");
  const [msg, setMsg] = useState("");
  
  const [submitted, setSubmitted] = useState(false);
  const [submittedType, setSubmittedType] = useState<"whatsapp" | "callback" | null>(null);

  // Sync prop changes
  React.useEffect(() => {
    if (prefilledDestination) {
      setDest(prefilledDestination);
    }
  }, [prefilledDestination]);

  const handleWhatsAppInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !dest.trim()) return;

    // Compose a highly professional structured message
    let message = `*Unique Tours & Travels - Website Inquiry*%0A%0A`;
    message += `*Name:* ${name}%0A`;
    message += `*Contact Phone:* ${phone}%0A`;
    message += `*Destination:* ${dest}%0A`;
    if (date) message += `*Travel Date:* ${date}%0A`;
    message += `*Approx Budget:* ${budget}%0A`;
    if (msg.trim()) message += `*Requirements:* ${msg}%0A`;
    message += `%0APlease check availability and share a customized quote for me!`;

    const whatsappNumber = "919113285982"; // Bidar Unique Tours Justdial listing reference
    if (window.openWhatsAppModal) {
      const decodedMessage = decodeURIComponent(message.replace(/%0A/g, "\n"));
      window.openWhatsAppModal(decodedMessage);
    } else {
      window.open(`https://wa.me/${whatsappNumber}?text=${message}`, "_blank");
    }

    setSubmittedType("whatsapp");
    setSubmitted(true);
  };

  const handleCallbackRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !dest.trim()) return;

    setSubmittedType("callback");
    setSubmitted(true);
  };

  const resetForm = () => {
    setName("");
    setPhone("");
    setDest("");
    setDate("");
    setBudget("Mid-range");
    setMsg("");
    setSubmitted(false);
    setSubmittedType(null);
  };

  return (
    <section id="inquiry-form-section" className="py-20 sm:py-28 bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Form Left Side Copywriting */}
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs font-bold uppercase tracking-widest text-orange-500 dark:text-orange-400">
              Inquire Instantly
            </span>
            <h2 className="font-sans font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-tight leading-tight">
              Let's Customize Your Ultimate Holiday Itinerary
            </h2>
            <div className="h-1 w-20 bg-blue-600 rounded-full" />
            <p className="font-sans text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Don't stress over complex travel bookings. Fill out this quick inquiry card and our expert consultants will compile real-time quotes, routing paths, and flight schedules.
            </p>

            {/* Quick trust metrics lists */}
            <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500 shrink-0">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-sans font-bold text-sm text-slate-900 dark:text-white">
                    Instant WhatsApp Routing
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Bypasses manual forms, linking you directly to our active Bidar agent.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-500 shrink-0">
                  <PhoneCall className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-sans font-bold text-sm text-slate-900 dark:text-white">
                    Free Expert Consultation
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    No upfront charges, no commitment required for customized quotes.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-teal-500/10 flex items-center justify-center text-teal-500 shrink-0">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-sans font-bold text-sm text-slate-900 dark:text-white">
                    Verified Accommodation Partnerships
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    We secure custom blocks at top-rated resorts and boutique stays.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Card */}
          <div className="lg:col-span-7">
            <div className="bg-white dark:bg-slate-950 p-6 sm:p-10 rounded-3xl border border-slate-200/50 dark:border-slate-800/50 shadow-md relative min-h-[500px] flex flex-col justify-center">
              
              {!submitted ? (
                <form className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div>
                      <label className="block text-xs font-bold text-slate-400 tracking-wider uppercase mb-1.5">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Sameer Patel"
                        className="w-full bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl py-2.5 px-4 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 transition-all"
                      />
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="block text-xs font-bold text-slate-400 tracking-wider uppercase mb-1.5">
                        Mobile / WhatsApp Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="e.g. +91 98765 43210"
                        className="w-full bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl py-2.5 px-4 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Destination */}
                    <div>
                      <label className="block text-xs font-bold text-slate-400 tracking-wider uppercase mb-1.5">
                        Destination *
                      </label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                        <input
                          type="text"
                          required
                          value={dest}
                          onChange={(e) => setDest(e.target.value)}
                          placeholder="e.g. Kerala, Dubai, Thailand"
                          className="w-full bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl py-2.5 pl-9 pr-4 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 transition-all"
                        />
                      </div>
                    </div>

                    {/* Travel Date */}
                    <div>
                      <label className="block text-xs font-bold text-slate-400 tracking-wider uppercase mb-1.5">
                        Tentative Travel Date
                      </label>
                      <input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl py-2.5 px-4 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 transition-all cursor-pointer"
                      />
                    </div>
                  </div>

                  {/* Approximate Budget */}
                  <div>
                    <label className="block text-xs font-bold text-slate-400 tracking-wider uppercase mb-1.5">
                      Approximate Budget
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {["Economy", "Mid-range", "Premium / Luxury"].map((lvl) => (
                        <button
                          key={lvl}
                          type="button"
                          onClick={() => setBudget(lvl)}
                          className={`py-2 rounded-xl text-xs font-bold tracking-wide transition-all ${
                            budget === lvl
                              ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                              : "bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                          }`}
                        >
                          {lvl}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Requirements Textarea */}
                  <div>
                    <label className="block text-xs font-bold text-slate-400 tracking-wider uppercase mb-1.5">
                      Special Requirements / Message
                    </label>
                    <textarea
                      rows={3}
                      value={msg}
                      onChange={(e) => setMsg(e.target.value)}
                      placeholder="Share details like room preferences, travelers count, or specific places you'd love to visit."
                      className="w-full bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl py-2.5 px-4 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 transition-all resize-none"
                    />
                  </div>

                  {/* CTA Dual Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-100 dark:border-slate-800/85">
                    {/* WhatsApp button */}
                    <button
                      onClick={handleWhatsAppInquiry}
                      disabled={!name.trim() || !phone.trim() || !dest.trim()}
                      className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-100 dark:disabled:bg-slate-900 disabled:text-slate-400 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/10 hover:shadow-emerald-600/20 transition-all cursor-pointer"
                    >
                      <MessageSquare className="w-4.5 h-4.5" />
                      Inquire on WhatsApp
                    </button>

                    {/* Callback button */}
                    <button
                      onClick={handleCallbackRequest}
                      disabled={!name.trim() || !phone.trim() || !dest.trim()}
                      className="w-full py-3 px-4 rounded-xl bg-slate-900 dark:bg-blue-600/10 hover:bg-slate-800 dark:hover:bg-blue-600/20 border border-slate-800 dark:border-blue-500/20 text-slate-200 dark:text-blue-400 font-bold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
                    >
                      <PhoneCall className="w-4.5 h-4.5" />
                      Request Call Back
                    </button>
                  </div>
                </form>
              ) : (
                <div className="text-center py-8">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-500 mx-auto mb-6">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  
                  {submittedType === "whatsapp" ? (
                    <>
                      <h3 className="font-sans font-extrabold text-2xl text-slate-900 dark:text-white mb-2">
                        WhatsApp Sent Successfully!
                      </h3>
                      <p className="font-sans text-sm text-slate-500 dark:text-slate-400 max-w-sm mx-auto mb-8">
                        Your structured inquiry details have been forwarded to our WhatsApp agent. We will respond within minutes!
                      </p>
                    </>
                  ) : (
                    <>
                      <h3 className="font-sans font-extrabold text-2xl text-slate-900 dark:text-white mb-2">
                        Callback Requested!
                      </h3>
                      <p className="font-sans text-sm text-slate-500 dark:text-slate-400 max-w-sm mx-auto mb-8">
                        Thank you, {name}! Our travel consultant in Bidar will call you shortly at <strong>{phone}</strong> to plan your trip.
                      </p>
                    </>
                  )}

                  <button
                    onClick={resetForm}
                    className="px-6 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 text-xs font-bold text-slate-600 dark:text-slate-300 transition-all cursor-pointer"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
