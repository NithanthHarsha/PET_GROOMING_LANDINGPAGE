"use client";

import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-[calc(100vh-100px)] flex flex-col justify-between overflow-hidden bg-[#F9F7F2]">
      {/* Decorative Ripples - Top Right */}
      <div className="absolute top-0 right-0 w-[350px] h-[350px] sm:w-[500px] sm:h-[500px] lg:w-[700px] lg:h-[700px] translate-x-1/4 -translate-y-1/4 pointer-events-none z-0">
        <div className="absolute inset-0 rounded-full border border-[#113B40]/[0.06]" />
        <div className="absolute inset-[10%] rounded-full border border-[#113B40]/[0.06]" />
        <div className="absolute inset-[20%] rounded-full border border-[#113B40]/[0.06]" />
        <div className="absolute inset-[30%] rounded-full border border-[#113B40]/[0.06]" />
        <div className="absolute inset-[40%] rounded-full border border-[#113B40]/[0.06]" />
        <div className="absolute inset-[50%] rounded-full border border-[#113B40]/[0.06]" />
        <div className="absolute inset-[60%] rounded-full border border-[#113B40]/[0.06]" />
      </div>

      {/* Decorative Ripples - Middle Left */}
      <div className="absolute top-[25%] left-0 w-[250px] h-[250px] sm:w-[400px] sm:h-[400px] lg:w-[600px] lg:h-[600px] -translate-x-1/3 pointer-events-none z-0">
        <div className="absolute inset-0 rounded-full border border-[#113B40]/[0.06]" />
        <div className="absolute inset-[12%] rounded-full border border-[#113B40]/[0.06]" />
        <div className="absolute inset-[24%] rounded-full border border-[#113B40]/[0.06]" />
        <div className="absolute inset-[36%] rounded-full border border-[#113B40]/[0.06]" />
        <div className="absolute inset-[48%] rounded-full border border-[#113B40]/[0.06]" />
        <div className="absolute inset-[60%] rounded-full border border-[#113B40]/[0.06]" />
      </div>

      {/* Decorative Ripples - Bottom Right (overlapping footer) */}
      <div className="absolute bottom-[5%] right-0 w-[300px] h-[300px] sm:w-[450px] sm:h-[450px] lg:w-[650px] lg:h-[650px] translate-x-1/4 translate-y-1/4 pointer-events-none z-0">
        <div className="absolute inset-0 rounded-full border border-[#113B40]/[0.06]" />
        <div className="absolute inset-[12%] rounded-full border border-[#113B40]/[0.06]" />
        <div className="absolute inset-[24%] rounded-full border border-[#113B40]/[0.06]" />
        <div className="absolute inset-[36%] rounded-full border border-[#113B40]/[0.06]" />
        <div className="absolute inset-[48%] rounded-full border border-[#113B40]/[0.06]" />
        <div className="absolute inset-[60%] rounded-full border border-[#113B40]/[0.06]" />
      </div>

      {/* Main Container: Full-Width edge-to-edge layout */}
      <div className="relative z-10 w-full flex-grow flex flex-col lg:flex-row items-center pt-4 pb-16 lg:pt-6 lg:pb-20">
        
        {/* Left Side: Large Square-Cornered Image - Spans 60% Width, Flush with Left Viewport Boundary */}
        <div className="relative w-full lg:w-[60%] h-[350px] sm:h-[450px] md:h-[500px] lg:h-[580px] overflow-hidden z-10">
          <Image
            src="/hero-dog.png"
            alt="Smiling woman groomer blow-drying a happy golden retriever in a modern, luxury pet spa"
            fill
            sizes="(max-width: 1024px) 100vw, 60vw"
            className="object-cover object-center"
            priority
          />
          {/* Desktop Fade (Right Side) */}
          <div className="absolute inset-y-0 right-0 w-[45%] bg-gradient-to-r from-transparent to-[#F9F7F2] hidden lg:block pointer-events-none" />
          {/* Mobile Fade (Bottom Side) */}
          <div className="absolute inset-x-0 bottom-0 h-[35%] bg-gradient-to-t from-[#F9F7F2] to-transparent lg:hidden pointer-events-none" />
        </div>

        {/* Right Side: Text Content and CTA - Spans 40% Width, Parallel layout overlapping the fade */}
        <div className="relative z-20 w-full lg:w-[40%] px-6 md:px-12 lg:pl-0 lg:pr-24 flex flex-col items-start justify-center mt-8 lg:mt-0 lg:-ml-32">
          <div className="max-w-xl w-full">
            
            {/* Main Serif Heading: "Where your pet" (Line 1) / "is our priority" (Line 2) */}
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.25rem] xl:text-[4rem] font-bold text-[#113B40] uppercase tracking-tight leading-[1.1] mb-6">
              Where your pet <br />
              is our priority
            </h1>

            {/* Sans-Serif Subheading: "Experience the art of luxury" (Line 1) / "pet spa & grooming" (Line 2) */}
            <div className="font-sans text-[11px] sm:text-xs font-semibold tracking-[0.2em] text-[#113B40] uppercase mb-8 space-y-1">
              <p>Experience the art of luxury</p>
              <p>pet spa & grooming</p>
            </div>

            {/* Pill-shaped CTA Button with dark teal bg, white text: "BOOK YOUR EXPERIENCE" */}
            <button className="group relative font-sans text-xs md:text-sm font-bold tracking-[0.2em] bg-[#113B40] text-white px-8 py-4 rounded-full overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer">
              <span className="relative z-10">
                BOOK YOUR EXPERIENCE
              </span>
              <span className="absolute inset-0 bg-[#0d2f33] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </button>

          </div>
        </div>

      </div>

      {/* CSS Spin Animation for the sparkle */}
      <style jsx global>{`
        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        .animate-spin-slow {
          animation: spin-slow 25s linear infinite;
        }
      `}</style>
    </section>
  );
}
