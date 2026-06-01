"use client";

import { useState } from "react";
import Image from "next/image";

interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  categories: string[];
  heightClass: string;
  sizes: string;
}

const galleryItems: GalleryItem[] = [
  {
    id: "g1",
    src: "/gallery-1.png",
    alt: "Fluffy white poodle with gold ribbon bow in pet spa",
    categories: ["Spa Treatments", "Happy Pets"],
    heightClass: "h-[220px]",
    sizes: "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
  },
  {
    id: "g2",
    src: "/gallery-2.png",
    alt: "Groomer massaging dog paw",
    categories: ["Spa Treatments", "Bath & Grooming"],
    heightClass: "h-[180px]",
    sizes: "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
  },
  {
    id: "g3",
    src: "/gallery-3.png",
    alt: "Groomed German Shepherd dog",
    categories: ["Happy Pets"],
    heightClass: "h-[320px]",
    sizes: "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
  },
  {
    id: "g4",
    src: "/gallery-4.png",
    alt: "Golden retriever dog enjoying a bubble bath",
    categories: ["Bath & Grooming", "Happy Pets"],
    heightClass: "h-[180px]",
    sizes: "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
  },
  {
    id: "g5",
    src: "/gallery-5.png",
    alt: "Fluffy Ragdoll cat in pet spa",
    categories: ["Spa Treatments", "Happy Pets"],
    heightClass: "h-[180px]",
    sizes: "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
  },
  {
    id: "g6",
    src: "/gallery-6.png",
    alt: "Golden retriever dog wrapped in a towel",
    categories: ["Bath & Grooming", "Happy Pets"],
    heightClass: "h-[320px]",
    sizes: "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
  },
  {
    id: "g7",
    src: "/gallery-7.png",
    alt: "Groomed clean dog paws",
    categories: ["Spa Treatments", "Bath & Grooming"],
    heightClass: "h-[180px]",
    sizes: "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
  },
  {
    id: "g8",
    src: "/gallery-8.png",
    alt: "Brown poodle dog getting face hair trimmed with scissors",
    categories: ["Bath & Grooming", "Before & After"],
    heightClass: "h-[360px]",
    sizes: "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
  }
];

export default function Gallery() {
  const [activeTab, setActiveTab] = useState("All");

  const tabs = [
    "All",
    "Spa Treatments",
    "Bath & Grooming",
    "Happy Pets",
    "Before & After"
  ];

  const filteredItems = activeTab === "All"
    ? galleryItems
    : galleryItems.filter(item => item.categories.includes(activeTab));

  return (
    <section id="gallery" className="relative bg-[#F9F7F2] overflow-hidden py-16 lg:py-24 border-t border-[#113B40]/10 scroll-mt-12">
      
      {/* Dynamic mounting animations */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes fadeInScale {
          from {
            opacity: 0;
            transform: scale(0.96);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-gallery-item {
          animation: fadeInScale 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}} />

      {/* Decorative Ripples - Middle Right */}
      <div className="absolute top-[30%] right-0 w-[300px] h-[300px] sm:w-[450px] sm:h-[450px] lg:w-[650px] lg:h-[650px] translate-x-1/3 pointer-events-none z-0">
        <div className="absolute inset-0 rounded-full border border-[#113B40]/[0.05]" />
        <div className="absolute inset-[15%] rounded-full border border-[#113B40]/[0.05]" />
        <div className="absolute inset-[30%] rounded-full border border-[#113B40]/[0.05]" />
        <div className="absolute inset-[45%] rounded-full border border-[#113B40]/[0.05]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 text-center">
        
        {/* Section Subheading */}
        <span className="font-sans text-[10px] sm:text-xs font-bold tracking-[0.3em] text-[#113B40]/60 uppercase mb-4 block">
          — Our Gallery —
        </span>

        {/* Serif Main Heading with Paw Print Icon */}
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-black text-[#113B40] uppercase tracking-wide mb-4">
          Moments 
          <svg viewBox="0 0 24 24" className="w-6 h-6 sm:w-8 sm:h-8 fill-[#b08d6d] inline-block mx-2 -mt-2 animate-pulse" aria-hidden="true">
            <path d="M12 14c-1.8 0-3.5 1.2-3.5 3 0 1.8 1.5 3.5 3.5 4s3.5-2.2 3.5-4c0-1.8-1.7-3-3.5-3z" />
            <circle cx="6.5" cy="11.5" r="2" />
            <circle cx="10" cy="7.5" r="2.2" />
            <circle cx="14" cy="7.5" r="2.2" />
            <circle cx="17.5" cy="11.5" r="2" />
          </svg>
          of Pure Joy
        </h2>

        {/* Section Description */}
        <p className="font-sans text-xs sm:text-sm font-semibold tracking-wider text-[#113B40]/75 max-w-2xl mx-auto mb-10 leading-relaxed">
          Explore happy tails and relaxed pets enjoying premium spa treatments at Pure Joy Pet Spa.
        </p>

        {/* Filter Tabs Capsules */}
        <div className="flex flex-wrap justify-center items-center gap-3 mb-12 sm:mb-16">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`font-sans text-[11px] sm:text-xs font-bold tracking-widest px-5 py-2.5 rounded-full transition-all duration-300 uppercase cursor-pointer border ${
                activeTab === tab
                  ? "bg-[#b08d6d] border-[#b08d6d] text-white shadow-md hover:scale-105"
                  : "bg-white border-[#113B40]/10 text-[#113B40]/70 hover:text-[#113B40] hover:border-[#113B40]/30 hover:scale-105"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Collage Masonry Grid (Matches reference layout perfectly) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
          {activeTab === "All" ? (
            <>
              {/* Handcrafted balanced original masonry for "All" view */}
              {/* Column 1 */}
              <div className="flex flex-col gap-4 lg:gap-6">
                <div key="all-g1" className="relative w-full h-[220px] rounded-3xl overflow-hidden shadow border border-white/20 group animate-gallery-item">
                  <Image
                    src="/gallery-1.png"
                    alt="Fluffy white poodle with gold ribbon bow in pet spa"
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div key="all-g2" className="relative w-full h-[180px] rounded-3xl overflow-hidden shadow border border-white/20 group animate-gallery-item">
                  <Image
                    src="/gallery-2.png"
                    alt="Groomer massaging dog paw"
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              </div>

              {/* Column 2 */}
              <div className="flex flex-col gap-4 lg:gap-6">
                <div key="all-g3" className="relative w-full h-[320px] rounded-3xl overflow-hidden shadow border border-white/20 group animate-gallery-item">
                  <Image
                    src="/gallery-3.png"
                    alt="Groomed German Shepherd dog"
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div key="all-g4" className="relative w-full h-[180px] rounded-3xl overflow-hidden shadow border border-white/20 group animate-gallery-item">
                  <Image
                    src="/gallery-4.png"
                    alt="Golden retriever dog enjoying a bubble bath"
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              </div>

              {/* Column 3 */}
              <div className="flex flex-col gap-4 lg:gap-6">
                <div key="all-g5" className="relative w-full h-[180px] rounded-3xl overflow-hidden shadow border border-white/20 group animate-gallery-item">
                  <Image
                    src="/gallery-5.png"
                    alt="Fluffy Ragdoll cat in pet spa"
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div key="all-g6" className="relative w-full h-[320px] rounded-3xl overflow-hidden shadow border border-white/20 group animate-gallery-item">
                  <Image
                    src="/gallery-6.png"
                    alt="Golden retriever dog wrapped in a towel"
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              </div>

              {/* Column 4 */}
              <div className="flex flex-col gap-4 lg:gap-6">
                <div className="grid grid-cols-2 gap-4 lg:gap-6">
                  <div key="all-g2-split" className="relative w-full h-[100px] sm:h-[120px] rounded-3xl overflow-hidden shadow border border-white/20 group animate-gallery-item">
                    <Image
                      src="/gallery-2.png"
                      alt="Dog paw grooming close-up"
                      fill
                      sizes="(max-width: 640px) 50vw, 12vw"
                      className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div key="all-g7-split" className="relative w-full h-[100px] sm:h-[120px] rounded-3xl overflow-hidden shadow border border-white/20 group animate-gallery-item">
                    <Image
                      src="/gallery-7.png"
                      alt="Groomed clean dog paws"
                      fill
                      sizes="(max-width: 640px) 50vw, 12vw"
                      className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                </div>
                <div key="all-g8" className="relative w-full h-[360px] rounded-3xl overflow-hidden shadow border border-white/20 group animate-gallery-item">
                  <Image
                    src="/gallery-8.png"
                    alt="Brown poodle dog getting face hair trimmed with scissors"
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              </div>
            </>
          ) : (
            <>
              {/* Dynamic filtered masonry layout */}
              {[0, 1, 2, 3].map((colIndex) => {
                const colItems = filteredItems.filter((_, i) => i % 4 === colIndex);
                return (
                  <div key={`col-${activeTab}-${colIndex}`} className="flex flex-col gap-4 lg:gap-6">
                    {colItems.map((item) => (
                      <div
                        key={`${activeTab}-${item.id}`}
                        className={`relative w-full ${item.heightClass} rounded-3xl overflow-hidden shadow border border-white/20 group animate-gallery-item`}
                      >
                        <Image
                          src={item.src}
                          alt={item.alt}
                          fill
                          sizes={item.sizes}
                          className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                        />
                      </div>
                    ))}
                  </div>
                );
              })}
            </>
          )}

        </div>

        {/* Bottom Booking Banner */}
        <div className="bg-white/85 backdrop-blur-md rounded-3xl border border-white/40 shadow-xl max-w-5xl mx-auto px-6 sm:px-10 py-6 sm:py-8 flex flex-col sm:flex-row justify-between items-center mt-16 lg:mt-24 gap-6 sm:gap-0 relative z-10 hover:shadow-2xl transition-all duration-300">
          
          {/* Left Block: Icon & Text */}
          <div className="flex items-center gap-4 text-left w-full sm:w-auto">
            <div className="w-12 h-12 rounded-full bg-[#113B40]/5 flex items-center justify-center text-[#113B40] flex-shrink-0">
              <svg viewBox="0 0 24 24" className="w-6 h-6 fill-none stroke-[#113B40]" strokeWidth="2">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
                <circle cx="9" cy="14" r="1" />
                <circle cx="15" cy="14" r="1" />
                <circle cx="9" cy="18" r="1" />
                <circle cx="15" cy="18" r="1" />
              </svg>
            </div>
            <div>
              <h4 className="font-sans text-sm sm:text-base font-extrabold text-[#113B40] uppercase tracking-wider mb-1">
                Ready to pamper your pet?
              </h4>
              <p className="font-sans text-[11px] sm:text-xs text-[#113B40]/75 font-semibold leading-relaxed">
                Book an appointment today and give your furry friend the care they deserve.
              </p>
            </div>
          </div>

          {/* Right Block: CTA Arrow Button */}
          <button className="group relative font-sans text-[10px] sm:text-xs font-bold tracking-[0.2em] bg-[#113B40] text-white px-7 py-3.5 rounded-full overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer flex items-center justify-center gap-2.5 w-full sm:w-auto">
            <span className="relative z-10">BOOK NOW</span>
            <svg viewBox="0 0 24 24" className="w-4 h-4 stroke-white fill-none relative z-10 transition-transform duration-300 group-hover:translate-x-1" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
            <span className="absolute inset-0 bg-[#0d2f33] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </button>

        </div>

      </div>
    </section>
  );
}
