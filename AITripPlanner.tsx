import React from "react";
import { Plane, Hotel, Bus, Train, Car, Compass, Globe, FileCheck, ArrowRight } from "lucide-react";
import { SERVICES_DATA } from "../data";
import { Service } from "../types";

interface ServicesProps {
  onInquire: (serviceName: string) => void;
}

export default function Services({ onInquire }: ServicesProps) {
  
  const getIcon = (name: string) => {
    const className = "w-7 h-7 text-blue-600 dark:text-blue-400 transition-transform duration-300 group-hover:scale-110";
    switch (name) {
      case "Plane": return <Plane className={className} />;
      case "Hotel": return <Hotel className={className} />;
      case "Bus": return <Bus className={className} />;
      case "Train": return <Train className={className} />;
      case "Car": return <Car className={className} />;
      case "Compass": return <Compass className={className} />;
      case "Globe": return <Globe className={className} />;
      case "FileCheck": return <FileCheck className={className} />;
      default: return <Compass className={className} />;
    }
  };

  return (
    <section id="services-section" className="py-20 sm:py-28 bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold uppercase tracking-widest text-orange-500 dark:text-orange-400 mb-3">
            What We Offer
          </h2>
          <p className="font-sans font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-tight leading-none mb-4">
            Comprehensive Travel Services Under One Roof
          </p>
          <div className="h-1 w-20 bg-blue-600 mx-auto rounded-full mb-6" />
          <p className="font-sans text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            As Bidar's premier travel operator, we combine local expertise with global standards to curate seamless journeys from start to finish.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {SERVICES_DATA.map((service: Service) => (
            <div
              key={service.id}
              className="group relative flex flex-col justify-between p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-950 border border-slate-200/50 dark:border-slate-800/50 hover:border-blue-500/30 dark:hover:border-blue-400/30 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 cursor-pointer"
              onClick={() => onInquire(service.title)}
            >
              <div>
                {/* Icon Wrapper */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center bg-blue-50 dark:bg-blue-950/40 border border-blue-100/30 dark:border-blue-900/30">
                    {getIcon(service.iconName)}
                  </div>
                  {service.badge && (
                    <span className="px-2.5 py-1 text-[10px] font-bold tracking-wider text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-950/40 rounded-full uppercase">
                      {service.badge}
                    </span>
                  )}
                </div>

                {/* Card Title */}
                <h3 className="font-sans font-bold text-lg sm:text-xl text-slate-900 dark:text-white mb-3 tracking-wide">
                  {service.title}
                </h3>

                {/* Card Description */}
                <p className="font-sans text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                  {service.description}
                </p>
              </div>

              {/* Action Prompt */}
              <div className="flex items-center gap-1.5 text-blue-600 dark:text-blue-400 font-bold text-sm select-none">
                <span>Inquire details</span>
                <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform duration-300" />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
