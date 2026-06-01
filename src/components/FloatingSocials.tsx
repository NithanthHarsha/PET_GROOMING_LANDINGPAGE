"use client";

export default function FloatingSocials() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3.5 select-none pointer-events-auto">
      
      {/* Pulsing ring style overrides */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes floatPulse {
          0% {
            box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.45);
          }
          70% {
            box-shadow: 0 0 0 10px rgba(16, 185, 129, 0);
          }
          100% {
            box-shadow: 0 0 0 0 rgba(16, 185, 129, 0);
          }
        }
        @keyframes floatPulseInsta {
          0% {
            box-shadow: 0 0 0 0 rgba(236, 72, 153, 0.45);
          }
          70% {
            box-shadow: 0 0 0 10px rgba(236, 72, 153, 0);
          }
          100% {
            box-shadow: 0 0 0 0 rgba(236, 72, 153, 0);
          }
        }
        .animate-float-pulse-wa {
          animation: floatPulse 2.2s infinite;
        }
        .animate-float-pulse-insta {
          animation: floatPulseInsta 2.2s infinite;
          animation-delay: 0.6s;
        }
      `}} />

      {/* INSTAGRAM BUTTON: Sunset Gradient */}
      <a
        href="https://instagram.com"
        target="_blank"
        rel="noopener noreferrer"
        className="w-12.5 h-12.5 rounded-full bg-gradient-to-tr from-[#833ab4] via-[#fd1d1d] to-[#fcb045] flex items-center justify-center text-white shadow-xl hover:-translate-y-1.5 hover:scale-105 active:scale-95 transition-all duration-300 animate-float-pulse-insta group cursor-pointer"
        aria-label="Direct Instagram Profile link"
      >
        <svg className="w-6 h-6 fill-none stroke-current stroke-[2.2] group-hover:rotate-[10deg] transition-transform duration-300" viewBox="0 0 24 24">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
        </svg>
      </a>

      {/* WHATSAPP BUTTON: Vibrant Emerald Green */}
      <a
        href="https://wa.me/15551234567"
        target="_blank"
        rel="noopener noreferrer"
        className="w-12.5 h-12.5 rounded-full bg-[#25D366] flex items-center justify-center text-white shadow-xl hover:-translate-y-1.5 hover:scale-105 active:scale-95 transition-all duration-300 animate-float-pulse-wa group cursor-pointer"
        aria-label="Direct WhatsApp Message chat link"
      >
        <svg className="w-6 h-6 fill-current group-hover:scale-110 transition-transform duration-300" viewBox="0 0 24 24">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.005 5.291 5.3 0 11.802 0c3.15.001 6.11 1.23 8.337 3.46C22.365 5.69 23.6 8.65 23.6 11.79c-.002 6.512-5.3 11.802-11.8 11.802-2.007-.001-3.97-.51-5.751-1.48L0 24zm6.59-4.846c1.785 1.062 3.67 1.599 5.61 1.601 5.485 0 9.948-4.464 9.95-9.95.002-2.657-1.03-5.155-2.905-7.03-1.875-1.875-4.375-2.907-7.03-2.909-5.485 0-9.95 4.46-9.952 9.948-.001 1.905.498 3.766 1.444 5.394l-.99 3.616 3.708-.973l.165.098z"/>
        </svg>
      </a>

    </div>
  );
}
