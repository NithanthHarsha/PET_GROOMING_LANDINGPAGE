"use client";

import { useState } from "react";
import Image from "next/image";

export default function Pricing() {
  const [isWellnessPlan, setIsWellnessPlan] = useState(false);

  // Dynamic pricing values
  const plans = [
    {
      id: "p1",
      tier: "TIER 1",
      title: "Essential Care",
      desc: "Perfect for regular grooming & hygiene.",
      priceSingle: 130,
      priceWellness: 99,
      image: "/reviewer-1.png",
      alt: "Happy toy poodle dog",
      badgeColor: "bg-[#113B40]",
      badgeIcon: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white">
          <path d="M12 14c-1.8 0-3.5 1.2-3.5 3 0 1.8 1.5 3.5 3.5 4s3.5-2.2 3.5-4c0-1.8-1.7-3-3.5-3z" />
          <circle cx="6.5" cy="11.5" r="1.5" />
          <circle cx="10" cy="7.5" r="1.7" />
          <circle cx="14" cy="7.5" r="1.7" />
          <circle cx="17.5" cy="11.5" r="1.5" />
        </svg>
      ),
      features: [
        "Hydrotherapy Bath",
        "Aromatherapy Massage",
        "Precision Style Trim",
        "Hand Dry & Fluff",
        "Grooming Sensifine"
      ]
    },
    {
      id: "p2",
      tier: "TIER 2",
      title: "Deluxe Refresh",
      desc: "Deep relaxation & luxurious care.",
      priceSingle: 195,
      priceWellness: 149,
      image: "/reviewer-3.png",
      alt: "Beautiful Ragdoll cat",
      badgeColor: "bg-[#b08d6d]",
      badgeIcon: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zM19.88 9c.08.32.12.66.12 1 0 4.08-3.05 7.44-7 7.93v-1.93c1.1 0 2-.9 2-2v-1l4.88-4z"/>
        </svg>
      ),
      features: [
        "Hydrotherapy Bath",
        "Aromatherapy Massage",
        "Precision Style Trim",
        "Hand Dry & Fluff",
        "SDA Treats"
      ]
    },
    {
      id: "p3",
      tier: "TIER 3",
      title: "The Royal Spa Treatment",
      desc: "The ultimate spa experience.",
      priceSingle: 280,
      priceWellness: 219,
      image: "/reviewer-2.png",
      alt: "Smiling golden retriever dog",
      badgeColor: "bg-[#113B40]",
      badgeIcon: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-white" strokeWidth="2.5">
          <path d="M2 4l3 12h14l3-12-6 7-4-7-4 7-6-7z" fill="currentColor"/>
          <rect x="3" y="18" width="18" height="2" fill="currentColor"/>
        </svg>
      ),
      features: [
        "Hydrotherapy Bath",
        "Aromatherapy Massage",
        "Precision Style Trim",
        "Grooming Sensifine",
        "Custom Enrichment",
        "Premium Finishing Touch"
      ]
    }
  ];

  return (
    <section id="pricing" className="relative bg-[#F9F7F2] py-16 lg:py-24 border-t border-[#113B40]/10 overflow-hidden scroll-mt-12">
      
      {/* Decorative Ripples - Middle Left */}
      <div className="absolute top-[20%] left-0 w-[200px] h-[200px] sm:w-[350px] sm:h-[350px] lg:w-[450px] lg:h-[450px] -translate-x-1/3 pointer-events-none z-0">
        <div className="absolute inset-0 rounded-full border border-[#113B40]/[0.04]" />
        <div className="absolute inset-[25%] rounded-full border border-[#113B40]/[0.04]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 text-center">
        
        {/* Section Heading */}
        <div className="mb-10 sm:mb-12">
          <span className="font-sans text-[10px] sm:text-xs font-bold tracking-[0.3em] text-[#b08d6d] uppercase mb-4 block">
            — Pricing & Packages —
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-black text-[#113B40] uppercase tracking-wide mb-4">
            Premium Spa Treatments
          </h2>
          <p className="font-sans text-xs sm:text-sm font-semibold tracking-wider text-[#113B40]/75 max-w-2xl mx-auto leading-relaxed">
            Choose the perfect spa experience for your beloved pet.<br className="hidden sm:inline" />
            All packages include love, care & premium products.
          </p>
        </div>

        {/* Dynamic sliding session toggle */}
        <div className="flex justify-center mb-10">
          <div className="bg-white/80 border border-[#113B40]/10 p-1.5 rounded-full shadow-sm flex items-center gap-1">
            <button
              onClick={() => setIsWellnessPlan(false)}
              className={`font-sans text-[11px] sm:text-xs font-bold tracking-widest px-6 py-2.5 rounded-full transition-all duration-300 uppercase cursor-pointer ${
                !isWellnessPlan
                  ? "bg-[#113B40] text-white shadow-sm"
                  : "text-[#113B40]/60 hover:text-[#113B40]"
              }`}
            >
              Single Session
            </button>
            <button
              onClick={() => setIsWellnessPlan(true)}
              className={`font-sans text-[11px] sm:text-xs font-bold tracking-widest px-6 py-2.5 rounded-full transition-all duration-300 uppercase cursor-pointer ${
                isWellnessPlan
                  ? "bg-[#113B40] text-white shadow-sm"
                  : "text-[#113B40]/60 hover:text-[#113B40]"
              }`}
            >
              Wellness Plans
            </button>
          </div>
        </div>

        {/* Feature badges row */}
        <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-6 mb-12 lg:mb-16">
          {[
            { label: "Premium Products", icon: "🧴" },
            { label: "Expert Groomers", icon: "👤" },
            { label: "Safe & Gentle", icon: "🛡️" },
            { label: "Clean & Hygienic", icon: "✨" }
          ].map((badge) => (
            <div
              key={badge.label}
              className="bg-white/80 border border-[#113B40]/5 shadow-sm rounded-full px-5 py-2 flex items-center gap-2 font-sans text-[10px] sm:text-xs font-bold tracking-wider text-[#113B40] uppercase"
            >
              <span className="text-sm sm:text-base leading-none">{badge.icon}</span>
              <span>{badge.label}</span>
            </div>
          ))}
        </div>

        {/* Three Tier Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-6 max-w-6xl mx-auto mb-16 lg:mb-24">
          {plans.map((plan) => {
            const price = isWellnessPlan ? plan.priceWellness : plan.priceSingle;
            return (
              <div
                key={plan.id}
                className="bg-white rounded-[36px] border border-[#113B40]/5 shadow-sm overflow-hidden flex flex-col justify-between hover:shadow-lg transition-all duration-300 hover:scale-[1.01] relative"
              >
                {/* Wellness Plan Discount Badge */}
                {isWellnessPlan && (
                  <span className="absolute top-4 right-4 bg-emerald-500 text-white font-sans text-[9px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-full z-20 shadow-sm">
                    Save ~25%
                  </span>
                )}

                {/* Card Top: Gradient Header with Pet Image and Title */}
                <div className="relative bg-[#113B40]/[0.02] border-b border-[#113B40]/5 p-6 flex items-center gap-4.5">
                  <div className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-white shadow bg-brand-cream flex-shrink-0">
                    <Image
                      src={plan.image}
                      alt={plan.alt}
                      fill
                      sizes="80px"
                      className="object-cover object-center"
                    />
                  </div>
                  <div className="text-left">
                    <span className="font-sans text-[10px] font-extrabold text-[#b08d6d] uppercase tracking-widest block mb-0.5">
                      {plan.tier}
                    </span>
                    <h3 className="font-serif text-lg sm:text-xl font-black text-[#113B40] uppercase tracking-wide leading-tight mb-1">
                      {plan.title}
                    </h3>
                    <p className="font-sans text-[10px] sm:text-[11px] text-[#113B40]/65 font-bold leading-normal tracking-wide">
                      {plan.desc}
                    </p>
                  </div>

                  {/* Circular Floating Badge Right at Divider */}
                  <div className={`absolute bottom-[-18px] right-6 w-9 h-9 rounded-full ${plan.badgeColor} flex items-center justify-center shadow-md z-10 border-2 border-white`}>
                    {plan.badgeIcon}
                  </div>
                </div>

                {/* Card Bottom: Features List, Price and Action */}
                <div className="p-6 sm:p-8 flex-grow flex flex-col justify-between text-left">
                  
                  {/* Features Checklist */}
                  <ul className="flex flex-col gap-3 mb-8 pl-1">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-3 font-sans text-xs sm:text-[13px] font-semibold text-[#113B40]/75 tracking-wider">
                        <div className="w-4.5 h-4.5 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0 border border-emerald-100">
                          <svg className="w-2.5 h-2.5 fill-none stroke-current" strokeWidth="3" viewBox="0 0 24 24">
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                        </div>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Price & CTA Action */}
                  <div className="flex items-center justify-between border-t border-[#113B40]/10 pt-6">
                    <div>
                      <div className="flex items-baseline text-[#113B40]">
                        <span className="font-sans text-2xl font-black -mt-2.5">$</span>
                        <span className="font-serif text-4xl sm:text-[42px] font-black tracking-tighter transition-all duration-300">
                          {price}
                        </span>
                        <span className="font-sans text-xs text-[#113B40]/60 font-bold ml-1 tracking-wider">
                          {isWellnessPlan ? "/mo" : ""}
                        </span>
                      </div>
                    </div>

                    <button className="group relative font-sans text-[10px] sm:text-xs font-bold tracking-[0.2em] bg-[#113B40] text-white px-5 py-3 rounded-full overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer flex items-center justify-center gap-1.5">
                      <span className="relative z-10">SELECT</span>
                      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 stroke-white fill-none relative z-10 transition-transform duration-300 group-hover:translate-x-0.5" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="5" y1="12" x2="19" y2="12" />
                        <polyline points="12 5 19 12 12 19" />
                      </svg>
                      <span className="absolute inset-0 bg-[#0d2f33] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </button>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Features Banner */}
        <div className="bg-white/85 backdrop-blur-md rounded-3xl border border-white/40 shadow-xl max-w-5xl mx-auto px-6 sm:px-10 py-6 flex flex-col sm:flex-row justify-between items-center mt-12 gap-6 sm:gap-0 relative z-10 hover:shadow-2xl transition-all duration-300">
          
          {[
            {
              title: "Easy Booking",
              desc: "Book online in minutes",
              icon: (
                <svg className="w-5 h-5 fill-none stroke-current" strokeWidth="2" viewBox="0 0 24 24">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                  <line x1="16" y1="2" x2="16" y2="6"/>
                  <line x1="8" y1="2" x2="8" y2="6"/>
                  <line x1="3" y1="10" x2="21" y2="10"/>
                </svg>
              )
            },
            {
              title: "Pet Safety First",
              desc: "Gentle & stress-free care",
              icon: (
                <svg className="w-5 h-5 fill-none stroke-current" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                </svg>
              )
            },
            {
              title: "Premium Quality",
              desc: "Top products & equipment",
              icon: (
                <svg className="w-5 h-5 fill-none stroke-current" strokeWidth="2" viewBox="0 0 24 24">
                  <circle cx="12" cy="8" r="7"/>
                  <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>
                </svg>
              )
            },
            {
              title: "Satisfaction Guarantee",
              desc: "Happy pets, happy parents",
              icon: (
                <svg className="w-5 h-5 fill-none stroke-current" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                  <polyline points="22 4 12 14.01 9 11.01"/>
                </svg>
              )
            }
          ].map((item, idx) => (
            <div key={item.title} className="flex items-center gap-3.5 text-left w-full sm:w-auto sm:px-4 border-r border-[#113B40]/10 last:border-0 last:pr-0">
              <div className="w-10 h-10 rounded-full bg-[#113B40]/5 flex items-center justify-center text-[#113B40] flex-shrink-0">
                {item.icon}
              </div>
              <div>
                <h4 className="font-sans text-[11px] sm:text-xs font-extrabold text-[#113B40] uppercase tracking-wider mb-0.5">
                  {item.title}
                </h4>
                <p className="font-sans text-[10px] text-[#113B40]/65 font-bold">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}

        </div>

      </div>

    </section>
  );
}
