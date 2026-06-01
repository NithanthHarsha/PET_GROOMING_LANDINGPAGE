"use client";

import { useState } from "react";
import Link from "next/link";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setSubscribed(true);
    setTimeout(() => {
      setEmail("");
      setSubscribed(false);
    }, 2000);
  };

  return (
    <footer className="relative bg-[#113B40] text-[#F9F7F2] py-16 lg:py-20 overflow-hidden border-t border-white/5">
      
      {/* Slower rotation animation for the sparkle */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes slowSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-slow-spin {
          animation: slowSpin 12s infinite linear;
        }
      `}} />

      {/* Decorative concentric background circle inside footer - Bottom Left */}
      <div className="absolute bottom-[-100px] left-[-100px] w-[350px] h-[350px] rounded-full border border-white/[0.03] pointer-events-none z-0">
        <div className="absolute inset-[15%] rounded-full border border-white/[0.03]" />
        <div className="absolute inset-[30%] rounded-full border border-white/[0.03]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Main Footer Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 pb-12 border-b border-white/10 mb-10 text-left">
          
          {/* Column 1: Brand details (lg:span-4) */}
          <div className="lg:col-span-4 flex flex-col gap-5">
            <Link href="/" className="flex flex-col select-none group w-fit">
              <span className="font-serif text-2xl sm:text-3xl font-bold tracking-wide transition-colors duration-300">
                Pure Joy
              </span>
              <span className="font-sans text-[9px] tracking-[0.25em] text-[#F9F7F2]/80 font-bold uppercase transition-colors duration-300 -mt-1">
                PET SPA
              </span>
            </Link>
            <p className="font-sans text-xs sm:text-[13px] text-[#F9F7F2]/75 font-medium leading-relaxed max-w-sm tracking-wide">
              Experience the art of luxury pet spa & grooming. We provide elite, relaxing spa treatments in a safe, clean, and warm environment because your pets deserve the best.
            </p>
            
            {/* Social Icons row */}
            <div className="flex gap-3.5 mt-2">
              
              {/* WhatsApp */}
              <a 
                href="https://wa.me/15551234567" 
                target="_blank" 
                rel="noreferrer"
                className="w-8.5 h-8.5 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#F9F7F2]/75 hover:text-[#b08d6d] hover:bg-white/10 hover:border-white/20 transition-all duration-300 hover:scale-110"
                aria-label="Contact via WhatsApp"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.005 5.291 5.3 0 11.802 0c3.15.001 6.11 1.23 8.337 3.46C22.365 5.69 23.6 8.65 23.6 11.79c-.002 6.512-5.3 11.802-11.8 11.802-2.007-.001-3.97-.51-5.751-1.48L0 24zm6.59-4.846c1.785 1.062 3.67 1.599 5.61 1.601 5.485 0 9.948-4.464 9.95-9.95.002-2.657-1.03-5.155-2.905-7.03-1.875-1.875-4.375-2.907-7.03-2.909-5.485 0-9.95 4.46-9.952 9.948-.001 1.905.498 3.766 1.444 5.394l-.99 3.616 3.708-.973l.165.098z"/>
                </svg>
              </a>

              {/* Instagram */}
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-8.5 h-8.5 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#F9F7F2]/75 hover:text-[#b08d6d] hover:bg-white/10 hover:border-white/20 transition-all duration-300 hover:scale-110"
                aria-label="Follow us on Instagram"
              >
                <svg className="w-4 h-4 fill-none stroke-current" strokeWidth="2" viewBox="0 0 24 24">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                </svg>
              </a>

              {/* Facebook */}
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-8.5 h-8.5 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#F9F7F2]/75 hover:text-[#b08d6d] hover:bg-white/10 hover:border-white/20 transition-all duration-300 hover:scale-110"
                aria-label="Follow us on Facebook"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z"/>
                </svg>
              </a>

              {/* Email */}
              <a 
                href="mailto:hello@purejoypetspa.com" 
                className="w-8.5 h-8.5 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#F9F7F2]/75 hover:text-[#b08d6d] hover:bg-white/10 hover:border-white/20 transition-all duration-300 hover:scale-110"
                aria-label="Send us an email"
              >
                <svg className="w-4 h-4 fill-none stroke-current" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
              </a>

            </div>
          </div>

          {/* Column 2: Navigation Links (lg:span-2) */}
          <div className="lg:col-span-2 flex flex-col gap-4 lg:pl-4">
            <h4 className="font-sans text-[11px] sm:text-xs font-bold tracking-[0.2em] text-[#b08d6d] uppercase mb-1">
              Explore
            </h4>
            <ul className="flex flex-col gap-2.5">
              {[
                { name: "Home", href: "/" },
                { name: "Services", href: "#services" },
                { name: "Gallery", href: "#gallery" },
                { name: "Reviews", href: "#reviews" },
                { name: "About Spa", href: "#about" },
                { name: "Contact", href: "#contact" }
              ].map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href}
                    className="font-sans text-xs text-[#F9F7F2]/70 font-semibold tracking-wider hover:text-white transition-colors duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Spa Services List (lg:span-3) */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            <h4 className="font-sans text-[11px] sm:text-xs font-bold tracking-[0.2em] text-[#b08d6d] uppercase mb-1">
              Spa Services
            </h4>
            <ul className="flex flex-col gap-2.5 font-sans text-xs text-[#F9F7F2]/70 font-semibold tracking-wider">
              <li>Royal Spa Treatment</li>
              <li>Groom & Style Trim</li>
              <li>Pawicure & Massage</li>
              <li>Aromatherapy Wash</li>
              <li>Nutritional Counseling</li>
              <li>VIP Weekend Retreat</li>
            </ul>
          </div>

          {/* Column 4: Newsletter Box (lg:span-3) */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            <h4 className="font-sans text-[11px] sm:text-xs font-bold tracking-[0.2em] text-[#b08d6d] uppercase mb-1">
              Newsletter
            </h4>
            <p className="font-sans text-xs text-[#F9F7F2]/75 font-semibold tracking-wide leading-relaxed mb-1">
              Join our newsletter for luxury pet care tips, trends, and seasonal VIP promotions.
            </p>
            {subscribed ? (
              <div className="flex items-center gap-2 font-sans text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-4.5 py-3 rounded-2xl">
                <svg className="w-4 h-4 fill-none stroke-current" strokeWidth="2.5" viewBox="0 0 24 24">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                Subscribed Successfully!
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2">
                <input
                  type="email"
                  required
                  placeholder="Your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 font-sans text-xs font-semibold text-white placeholder-white/35 focus:outline-none focus:border-white/20 transition-all duration-300 focus:bg-white/10 text-left"
                />
                <button
                  type="submit"
                  className="bg-[#b08d6d] hover:bg-[#a07d5d] active:scale-95 text-white font-sans text-[11px] font-bold tracking-widest uppercase px-5 py-3 rounded-2xl shadow-sm transition-all duration-300 flex items-center justify-center cursor-pointer"
                >
                  Join
                </button>
              </form>
            )}
          </div>

        </div>

        {/* BOTTOM COPYRIGHT BAR */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 sm:gap-0 font-sans text-[11px] text-[#F9F7F2]/55 font-bold tracking-widest relative">
          
          <div className="text-center sm:text-left uppercase">
            © 2026 Pure Joy Pet Spa. All rights reserved.
          </div>

          <div className="flex items-center gap-5 uppercase">
            <span className="hover:text-white cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-white cursor-pointer transition-colors">Terms of Service</span>
          </div>

          {/* Minimal 4-Point Star Sparkle in bottom-right corner (Mandatory) */}
          <div className="absolute -bottom-2 -right-4 sm:right-[-24px] pointer-events-none select-none z-20">
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-[#F9F7F2] opacity-60 animate-slow-spin" aria-hidden="true">
              <path d="M12 2L14.83 9.17L22 12L14.83 14.83L12 22L9.17 14.83L2 12L9.17 9.17L12 2Z" />
            </svg>
          </div>

        </div>

      </div>

    </footer>
  );
}
