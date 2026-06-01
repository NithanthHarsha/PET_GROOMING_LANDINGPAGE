"use client";

import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="relative bg-[#F9F7F2] py-16 lg:py-24 border-t border-[#113B40]/10 overflow-hidden scroll-mt-12">
      
      {/* Load dynamic handwritten font for signature */}
      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Great+Vibes&display=swap');
        .font-signature {
          font-family: 'Great Vibes', cursive;
        }
      `}} />

      {/* Decorative Ripples & Paw Background Elements */}
      <div className="absolute top-[10%] right-0 w-[200px] h-[200px] sm:w-[350px] sm:h-[350px] lg:w-[450px] lg:h-[450px] translate-x-1/4 pointer-events-none z-0">
        <div className="absolute inset-0 rounded-full border border-[#113B40]/[0.03]" />
        <div className="absolute inset-[25%] rounded-full border border-[#113B40]/[0.03]" />
      </div>
      <div className="absolute bottom-[20%] left-0 w-[250px] h-[250px] sm:w-[350px] sm:h-[350px] -translate-x-1/4 pointer-events-none z-0">
        <div className="absolute inset-0 rounded-full border border-[#113B40]/[0.03]" />
        <div className="absolute inset-[30%] rounded-full border border-[#113B40]/[0.03]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        
        {/* TOP BLOCK: Three-Column Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center mb-20 lg:mb-24">
          
          {/* Left Column: Founders Image Container (lg:span-4) */}
          <div className="lg:col-span-4 relative flex justify-center">
            <div className="relative w-full max-w-[340px] sm:max-w-[360px] h-[380px] sm:h-[420px] rounded-[36px] overflow-hidden shadow-lg border border-white/30 group">
              <Image
                src="/hero-dog.png"
                alt="Groomer blow-drying a happy golden retriever in a modern, luxury pet spa bathroom setting"
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            
            {/* Floating Left Badge: Trusted by */}
            <div className="absolute bottom-6 -left-2 sm:-left-4 bg-white/95 backdrop-blur-md border border-white/60 shadow-xl rounded-2xl p-4.5 flex items-center gap-3.5 max-w-[210px] hover:shadow-2xl transition-all duration-300 hover:scale-105 z-20">
              <div className="w-10 h-10 rounded-full bg-[#b08d6d]/10 flex items-center justify-center text-[#b08d6d] flex-shrink-0">
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                  <path d="M12 14c-1.8 0-3.5 1.2-3.5 3 0 1.8 1.5 3.5 3.5 4s3.5-2.2 3.5-4c0-1.8-1.7-3-3.5-3z" />
                  <circle cx="6.5" cy="11.5" r="1.5" />
                  <circle cx="10" cy="7.5" r="1.7" />
                  <circle cx="14" cy="7.5" r="1.7" />
                  <circle cx="17.5" cy="11.5" r="1.5" />
                </svg>
              </div>
              <div className="text-left">
                <span className="font-sans text-[10px] text-[#113B40]/55 font-bold uppercase tracking-wider block">
                  Trusted by
                </span>
                <span className="font-serif text-lg font-black text-[#113B40] leading-none block my-0.5">
                  1,000+
                </span>
                <span className="font-sans text-[10px] text-[#113B40]/75 font-semibold block tracking-wide">
                  Happy Pet Parents
                </span>
              </div>
            </div>
          </div>

          {/* Middle Column: Story Content (lg:span-5) */}
          <div className="lg:col-span-5 text-left lg:px-4">
            <span className="font-sans text-[10px] sm:text-xs font-bold tracking-[0.3em] text-[#b08d6d] uppercase mb-4 block">
              🐾 Our Story
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-black text-[#113B40] uppercase tracking-wide leading-tight mb-4">
              The Founders' Journey
            </h2>
            <h3 className="font-sans text-xs sm:text-sm font-extrabold text-[#b08d6d] uppercase tracking-wider mb-6">
              Built on love. Driven by passion.
            </h3>
            
            <p className="font-sans text-xs sm:text-[13px] font-semibold tracking-wider text-[#113B40]/75 leading-relaxed mb-6">
              Pure Joy Pet Spa was born from a simple idea — pets deserve the same love, care, and luxury as family. As pet parents ourselves, we noticed the need for a grooming experience that was more than just a service — it should be a spa day filled with comfort, trust, and joy.
            </p>
            <p className="font-sans text-xs sm:text-[13px] font-semibold tracking-wider text-[#113B40]/75 leading-relaxed mb-8">
              Today, we're proud to be a trusted destination for pet grooming and wellness, combining <strong className="font-extrabold text-[#113B40]">expert care</strong>, premium products, and a whole lot of heart.
            </p>

            <span className="font-signature text-3xl sm:text-[38px] text-[#b08d6d] tracking-wide block mt-4 select-none">
              — The Pure Joy Team ♡
            </span>
          </div>

          {/* Right Column: Interior Image Container (lg:span-3) */}
          <div className="lg:col-span-3 relative flex justify-center lg:justify-end mt-8 lg:mt-0">
            <div className="relative w-full max-w-[280px] sm:max-w-[300px] h-[340px] sm:h-[380px] rounded-[36px] overflow-hidden shadow-lg border border-white/30 group">
              <Image
                src="/service-royal.png"
                alt="Modern luxury stone bathroom architecture inside Pure Joy Pet Spa with beautiful golden retriever enjoying a head massage"
                fill
                sizes="(max-width: 1024px) 100vw, 25vw"
                className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            {/* Floating Right Overlay Badge */}
            <div className="absolute -bottom-6 -right-2 sm:-right-4 bg-[#113B40] text-white shadow-xl rounded-2xl p-5 max-w-[230px] hover:shadow-2xl transition-all duration-300 hover:scale-105 z-20 text-left border border-white/5">
              <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-[#b08d6d] mb-3.5 flex-shrink-0">
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-current" strokeWidth="2.5">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
              </div>
              <p className="font-sans text-[11px] sm:text-xs text-white/90 font-bold leading-relaxed tracking-wider">
                Where pets feel loved, parents feel confident, and tails never stop wagging.
              </p>
            </div>
          </div>

        </div>

        {/* BOTTOM BLOCK: Our Mission & Values Card */}
        <div className="bg-white/80 backdrop-blur-md rounded-[32px] border border-[#113B40]/5 shadow-xl max-w-6xl mx-auto p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center hover:shadow-2xl transition-shadow duration-300">
          
          {/* Mission Block (Left 40% - lg:span-5) */}
          <div className="lg:col-span-5 text-left md:border-r border-[#113B40]/10 lg:pr-10">
            <span className="font-sans text-[10px] sm:text-xs font-bold tracking-[0.25em] text-[#b08d6d] uppercase mb-4 block">
              🐾 Our Mission —
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-black text-[#113B40] uppercase tracking-wide mb-4">
              Excellence in Every Detail
            </h3>
            <p className="font-sans text-xs sm:text-[13px] font-semibold tracking-wider text-[#113B40]/75 leading-relaxed mb-8">
              Our mission is to provide exceptional grooming and wellness experiences in a <strong className="font-extrabold text-[#113B40]">safe, clean, and loving</strong> environment. We treat every pet like our own and every visit like a special occasion.
            </p>
            <button className="group relative font-sans text-[10px] sm:text-xs font-bold tracking-[0.2em] bg-[#113B40] text-white px-7 py-3.5 rounded-full overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer flex items-center justify-center gap-2.5 w-full sm:w-auto">
              <span className="relative z-10">BOOK AN APPOINTMENT</span>
              <svg viewBox="0 0 24 24" className="w-4 h-4 stroke-white fill-none relative z-10 transition-transform duration-300 group-hover:translate-x-1" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
              <span className="absolute inset-0 bg-[#0d2f33] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </button>
          </div>

          {/* Values Block (Right 60% - lg:span-7) */}
          <div className="lg:col-span-7 text-left lg:pl-4">
            <span className="font-sans text-[10px] sm:text-xs font-bold tracking-[0.25em] text-[#b08d6d] uppercase mb-8 block text-center lg:text-left">
              🐾 Our Values —
            </span>
            
            {/* Grid of 4 columns */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
              
              {/* Value 1: Compassion */}
              <div className="flex flex-col items-center group">
                <div className="w-14 h-14 rounded-full bg-[#F9F7F2] border border-[#113B40]/10 flex items-center justify-center text-[#113B40] mb-4.5 shadow-sm group-hover:border-[#b08d6d]/40 transition-colors duration-300">
                  <svg viewBox="0 0 24 24" className="w-6 h-6 fill-none stroke-[#b08d6d] stroke-[2.2]">
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                    <circle cx="12" cy="11" r="2.2" fill="#b08d6d" stroke="none" />
                  </svg>
                </div>
                <h4 className="font-sans text-[11px] sm:text-xs font-extrabold text-[#113B40] uppercase tracking-wider mb-2">
                  Compassion
                </h4>
                <p className="font-sans text-[10px] text-[#113B40]/70 font-semibold leading-relaxed px-1">
                  We treat every pet with kindness, patience, and genuine love.
                </p>
              </div>

              {/* Value 2: Safety First */}
              <div className="flex flex-col items-center group">
                <div className="w-14 h-14 rounded-full bg-[#F9F7F2] border border-[#113B40]/10 flex items-center justify-center text-[#113B40] mb-4.5 shadow-sm group-hover:border-[#b08d6d]/40 transition-colors duration-300">
                  <svg viewBox="0 0 24 24" className="w-6 h-6 fill-none stroke-[#b08d6d] stroke-[2.2]">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                    <polyline points="9 11 11 13 15 9" />
                  </svg>
                </div>
                <h4 className="font-sans text-[11px] sm:text-xs font-extrabold text-[#113B40] uppercase tracking-wider mb-2">
                  Safety First
                </h4>
                <p className="font-sans text-[10px] text-[#113B40]/70 font-semibold leading-relaxed px-1">
                  Your pet's safety and well-being are our top priorities.
                </p>
              </div>

              {/* Value 3: Quality Care */}
              <div className="flex flex-col items-center group">
                <div className="w-14 h-14 rounded-full bg-[#F9F7F2] border border-[#113B40]/10 flex items-center justify-center text-[#113B40] mb-4.5 shadow-sm group-hover:border-[#b08d6d]/40 transition-colors duration-300">
                  <svg viewBox="0 0 24 24" className="w-6 h-6 fill-none stroke-[#b08d6d] stroke-[2.2]">
                    <circle cx="12" cy="8" r="7"/>
                    <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>
                  </svg>
                </div>
                <h4 className="font-sans text-[11px] sm:text-xs font-extrabold text-[#113B40] uppercase tracking-wider mb-2">
                  Quality Care
                </h4>
                <p className="font-sans text-[10px] text-[#113B40]/70 font-semibold leading-relaxed px-1">
                  We use premium products and professional techniques for the best results.
                </p>
              </div>

              {/* Value 4: Trust & Transparency */}
              <div className="flex flex-col items-center group">
                <div className="w-14 h-14 rounded-full bg-[#F9F7F2] border border-[#113B40]/10 flex items-center justify-center text-[#113B40] mb-4.5 shadow-sm group-hover:border-[#b08d6d]/40 transition-colors duration-300">
                  <svg viewBox="0 0 24 24" className="w-6 h-6 fill-none stroke-[#b08d6d] stroke-[2.2]">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                    <circle cx="9" cy="7" r="4"/>
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                  </svg>
                </div>
                <h4 className="font-sans text-[11px] sm:text-xs font-extrabold text-[#113B40] uppercase tracking-wider mb-2">
                  Trust
                </h4>
                <p className="font-sans text-[10px] text-[#113B40]/70 font-semibold leading-relaxed px-1">
                  We believe in honest communication and building lasting relationships.
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}
