"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const links = [
    { name: "HOME", href: "/", active: pathname === "/" },
    { name: "SERVICES", href: "#services", active: pathname === "/services" },
    { name: "GALLERY", href: "#gallery" },
    { name: "PRICING", href: "#pricing" },
    { name: "BOOK NOW", href: "#" },
    { name: "REVIEWS", href: "#reviews" },
    { name: "ABOUT", href: "#about" },
    { name: "CONTACT", href: "#contact" },
  ];

  return (
    <header className="relative z-30">
      <nav className="flex justify-between items-center py-6 px-6 md:py-8 md:px-12 relative z-20 max-w-7xl mx-auto">
        {/* Logo Stacked */}
        <Link href="/" className="flex flex-col select-none group">
          <span className="font-serif text-2xl md:text-3xl font-bold text-[#113B40] tracking-wide transition-colors duration-300">
            Pure Joy
          </span>
          <span className="font-sans text-[9px] md:text-[10px] tracking-[0.25em] text-[#113B40]/80 font-bold uppercase transition-colors duration-300 -mt-1">
            PET SPA
          </span>
        </Link>

        {/* Desktop Links */}
        <ul className="hidden xl:flex items-center space-x-6 2xl:space-x-8">
          {links.map((link) => (
            <li key={link.name}>
              <Link
                href={link.href}
                className={`font-sans text-xs font-semibold tracking-[0.15em] transition-colors duration-300 uppercase py-1 relative block ${
                  link.active
                    ? "text-[#113B40] font-bold"
                    : "text-[#113B40]/60 hover:text-[#113B40]"
                }`}
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Trigger Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="xl:hidden text-[#113B40] p-2 focus:outline-none hover:bg-[#113B40]/5 rounded-full transition-colors z-30"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      <div
        className={`xl:hidden fixed inset-0 z-10 bg-[#F9F7F2]/98 backdrop-blur-md flex flex-col justify-center items-center transition-all duration-500 ease-in-out ${
          isOpen
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 -translate-y-10 pointer-events-none"
        }`}
      >
        <ul className="flex flex-col items-center space-y-6 text-center">
          {links.map((link) => (
            <li key={link.name}>
              <Link
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`font-sans text-base font-semibold tracking-[0.2em] transition-colors duration-300 uppercase block py-2 ${
                  link.active
                    ? "text-[#113B40] font-bold"
                    : "text-[#113B40]/60 hover:text-[#113B40]"
                }`}
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
