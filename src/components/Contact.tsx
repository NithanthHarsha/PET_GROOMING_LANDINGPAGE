"use client";

import { useState } from "react";

export default function Contact() {
  // Form submission states
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [petDetails, setPetDetails] = useState("");
  const [service, setService] = useState("Spa Treatment");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSuccess(true);

      // Clear states after success message
      setTimeout(() => {
        setSuccess(false);
        setName("");
        setEmail("");
        setPetDetails("");
        setService("Spa Treatment");
        setMessage("");
      }, 1500);
    }, 1000);
  };

  return (
    <section id="contact" className="relative bg-[#F9F7F2] py-16 lg:py-24 border-t border-[#113B40]/10 overflow-hidden scroll-mt-12">
      
      {/* Dynamic animations */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes pulseLocation {
          0%, 100% {
            transform: scale(1);
            opacity: 0.3;
          }
          50% {
            transform: scale(1.4);
            opacity: 0.7;
          }
        }
        .animate-location-pulse {
          animation: pulseLocation 2.5s infinite ease-in-out;
        }
      `}} />

      {/* Background Decorative Rings */}
      <div className="absolute top-[40%] right-0 w-[250px] h-[250px] sm:w-[450px] sm:h-[450px] lg:w-[550px] lg:h-[550px] translate-x-1/3 pointer-events-none z-0">
        <div className="absolute inset-0 rounded-full border border-[#113B40]/[0.04]" />
        <div className="absolute inset-[20%] rounded-full border border-[#113B40]/[0.04]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Heading */}
        <div className="text-center mb-12 sm:mb-16">
          <span className="font-sans text-[10px] sm:text-xs font-bold tracking-[0.3em] text-[#b08d6d] uppercase mb-4 block">
            — Get In Touch —
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-black text-[#113B40] uppercase tracking-wide mb-4">
            Contact Pure Joy
          </h2>
          <p className="font-sans text-xs sm:text-sm font-semibold tracking-wider text-[#113B40]/75 max-w-2xl mx-auto leading-relaxed">
            Have a question or ready to pamper your furry family member?<br className="hidden sm:inline" />
            Send us a message below and our luxury care team will reach out to you shortly.
          </p>
        </div>

        {/* Contact Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-5xl mx-auto">
          
          {/* LEFT COLUMN: Get In Touch Info & Map Grid (lg:span-5) */}
          <div className="lg:col-span-5 flex flex-col gap-8 text-left">
            
            {/* Info Cards */}
            <div className="flex flex-col gap-6">
              
              {/* Location */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#113B40]/5 flex items-center justify-center text-[#113B40] flex-shrink-0">
                  <svg className="w-5 h-5 fill-none stroke-current" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M12 2a8 8 0 0 0-8 8c0 5.25 8 12 8 12s8-6.75 8-12a8 8 0 0 0-8-8z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                </div>
                <div>
                  <h4 className="font-sans text-[11px] sm:text-xs font-extrabold text-[#113B40] uppercase tracking-widest mb-1">
                    Spa Location
                  </h4>
                  <p className="font-sans text-xs font-semibold text-[#113B40]/75 tracking-wider leading-relaxed">
                    123 Wellness Way, Luxury Pet District,<br />New York, NY 10023
                  </p>
                </div>
              </div>

              {/* Call/Message */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#113B40]/5 flex items-center justify-center text-[#113B40] flex-shrink-0">
                  <svg className="w-5 h-5 fill-none stroke-current" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                  </svg>
                </div>
                <div>
                  <h4 className="font-sans text-[11px] sm:text-xs font-extrabold text-[#113B40] uppercase tracking-widest mb-1">
                    Direct Contact
                  </h4>
                  <p className="font-sans text-xs font-semibold text-[#113B40]/75 tracking-wider leading-relaxed">
                    <a href="tel:+15551234567" className="hover:text-[#b08d6d] transition-colors block">
                      Phone: +1 (555) 123-4567
                    </a>
                    <a href="mailto:hello@purejoypetspa.com" className="hover:text-[#b08d6d] transition-colors block">
                      Email: hello@purejoypetspa.com
                    </a>
                  </p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#113B40]/5 flex items-center justify-center text-[#113B40] flex-shrink-0">
                  <svg className="w-5 h-5 fill-none stroke-current" strokeWidth="2" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10"/>
                    <polyline points="12 6 12 12 16 14"/>
                  </svg>
                </div>
                <div>
                  <h4 className="font-sans text-[11px] sm:text-xs font-extrabold text-[#113B40] uppercase tracking-widest mb-1">
                    Spa Hours
                  </h4>
                  <p className="font-sans text-xs font-semibold text-[#113B40]/75 tracking-wider leading-relaxed">
                    Monday - Saturday: 8:00 AM - 7:00 PM<br />
                    Sunday: Closed (Available for Private VIP Bookings)
                  </p>
                </div>
              </div>

            </div>

            {/* Custom Modern Glassmorphic Mock Map (Absolute masterpiece) */}
            <div className="relative w-full h-[230px] rounded-3xl border border-[#113B40]/10 overflow-hidden bg-white/70 shadow-sm flex items-center justify-center select-none group">
              
              {/* Map grid lines */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#113B40/[0.03]_1px,transparent_1px),linear-gradient(to_bottom,#113B40/[0.03]_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
              
              {/* Diagonal mockup streets */}
              <div className="absolute top-[20%] left-[-10%] w-[120%] h-[16px] bg-[#113B40]/[0.04] rotate-[12deg] pointer-events-none" />
              <div className="absolute top-0 left-[35%] w-[18px] h-[120%] bg-[#113B40]/[0.04] rotate-[-25deg] pointer-events-none" />
              <div className="absolute bottom-[20%] left-[-10%] w-[120%] h-[12px] bg-[#113B40]/[0.04] rotate-[-5deg] pointer-events-none" />
              
              {/* Green Park Area */}
              <div className="absolute top-[10%] right-[10%] w-[110px] h-[80px] rounded-2xl bg-emerald-500/[0.04] border border-emerald-500/[0.08] flex items-center justify-center font-sans text-[9px] font-bold tracking-widest text-[#113B40]/40 uppercase pointer-events-none">
                Wellness Park
              </div>

              {/* Pulsing Coordinates Ring */}
              <div className="absolute w-14 h-14 rounded-full border border-[#b08d6d]/45 animate-location-pulse" />
              <div className="absolute w-22 h-22 rounded-full border border-[#b08d6d]/20 animate-location-pulse" style={{ animationDelay: '0.8s' }} />

              {/* Gold Marker Pin */}
              <div className="relative flex flex-col items-center justify-center transform -translate-y-2 group-hover:scale-110 transition-transform duration-300 pointer-events-none">
                <div className="w-7 h-7 rounded-full bg-[#b08d6d] flex items-center justify-center border-[3.5px] border-white shadow-md z-10">
                  <svg className="w-3.5 h-3.5 fill-none stroke-white" strokeWidth="3.5" viewBox="0 0 24 24">
                    <path d="M12 14c-1.8 0-3.5 1.2-3.5 3 0 1.8 1.5 3.5 3.5 4s3.5-2.2 3.5-4c0-1.8-1.7-3-3.5-3z" fill="currentColor"/>
                  </svg>
                </div>
                <div className="w-2.5 h-2.5 bg-[#b08d6d] rotate-45 -mt-1.5 shadow-md border-r border-b border-white z-0" />
              </div>

              {/* Floating Address Tag */}
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md border border-white/60 shadow rounded-xl px-3 py-1.5 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="font-sans text-[9px] font-bold text-[#113B40] uppercase tracking-wider">
                  📍 Wellness Way District
                </span>
              </div>

            </div>

          </div>

          {/* RIGHT COLUMN: Contact Form Card (lg:span-7) */}
          <div className="lg:col-span-7 bg-white rounded-[32px] border border-[#113B40]/5 shadow-lg p-6 sm:p-10 text-left relative overflow-hidden">
            
            {success ? (
              <div className="text-center py-20 flex flex-col items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mb-6">
                  <svg className="w-8 h-8 fill-none stroke-current" strokeWidth="3" viewBox="0 0 24 24">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-black text-[#113B40] uppercase tracking-wide mb-3">
                  Message Sent!
                </h3>
                <p className="font-sans text-xs sm:text-sm text-[#113B40]/75 font-semibold leading-relaxed max-w-sm">
                  Thank you for reaching out to us. We have received your message and our team will get in touch with you very shortly!
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                
                <h3 className="font-serif text-xl sm:text-2xl font-black text-[#113B40] uppercase tracking-wide mb-2 border-b border-[#113B40]/10 pb-4">
                  Send Us A Message
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  
                  {/* Field: Parent Name */}
                  <div className="flex flex-col">
                    <label className="font-sans text-[10px] font-bold text-[#113B40]/65 uppercase tracking-widest mb-1.5">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Charlotte W."
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-[#F9F7F2]/50 border border-[#113B40]/10 rounded-2xl px-4 py-3.5 font-sans text-sm font-semibold text-[#113B40] placeholder-[#113B40]/40 focus:outline-none focus:border-[#113B40]/30 transition-all duration-300 focus:bg-white"
                    />
                  </div>

                  {/* Field: Email */}
                  <div className="flex flex-col">
                    <label className="font-sans text-[10px] font-bold text-[#113B40]/65 uppercase tracking-widest mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. charlotte@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-[#F9F7F2]/50 border border-[#113B40]/10 rounded-2xl px-4 py-3.5 font-sans text-sm font-semibold text-[#113B40] placeholder-[#113B40]/40 focus:outline-none focus:border-[#113B40]/30 transition-all duration-300 focus:bg-white"
                    />
                  </div>

                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                  {/* Field: Pet Details */}
                  <div className="flex flex-col">
                    <label className="font-sans text-[10px] font-bold text-[#113B40]/65 uppercase tracking-widest mb-1.5">
                      Pet Name & Breed
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Max (Golden Retriever)"
                      value={petDetails}
                      onChange={(e) => setPetDetails(e.target.value)}
                      className="w-full bg-[#F9F7F2]/50 border border-[#113B40]/10 rounded-2xl px-4 py-3.5 font-sans text-sm font-semibold text-[#113B40] placeholder-[#113B40]/40 focus:outline-none focus:border-[#113B40]/30 transition-all duration-300 focus:bg-white"
                    />
                  </div>

                  {/* Field: Service Required */}
                  <div className="flex flex-col">
                    <label className="font-sans text-[10px] font-bold text-[#113B40]/65 uppercase tracking-widest mb-1.5">
                      Service Interested In
                    </label>
                    <select
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full bg-[#F9F7F2]/50 border border-[#113B40]/10 rounded-2xl px-4 py-3.5 font-sans text-sm font-semibold text-[#113B40] focus:outline-none focus:border-[#113B40]/30 transition-all duration-300 focus:bg-white cursor-pointer"
                    >
                      <option value="Spa Treatment">🐾 Royal Spa Treatment</option>
                      <option value="Groom & Style">🐾 Groom & Style</option>
                      <option value="Pawicure & Massage">🐾 Pawicure & Massage</option>
                      <option value="Nutritional Consult">🐾 Nutritional Consult</option>
                      <option value="Other">🐾 General Inquiry / Other</option>
                    </select>
                  </div>

                </div>

                {/* Field: Message */}
                <div className="flex flex-col">
                  <label className="font-sans text-[10px] font-bold text-[#113B40]/65 uppercase tracking-widest mb-1.5">
                    Your Message
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Tell us how we can pamper your pet, or any special requests..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full bg-[#F9F7F2]/50 border border-[#113B40]/10 rounded-2xl px-4 py-3.5 font-sans text-sm font-semibold text-[#113B40] placeholder-[#113B40]/40 focus:outline-none focus:border-[#113B40]/30 transition-all duration-300 focus:bg-white resize-none"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group relative font-sans text-xs font-bold tracking-[0.2em] bg-[#113B40] text-white py-4 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 hover:scale-[1.01] active:scale-95 cursor-pointer flex items-center justify-center gap-2.5 mt-2"
                >
                  <span className="relative z-10 uppercase">
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </span>
                  <svg viewBox="0 0 24 24" className="w-4 h-4 stroke-white fill-none relative z-10 transition-transform duration-300 group-hover:translate-x-1" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                  <span className="absolute inset-0 bg-[#0d2f33] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </button>

              </form>
            )}

          </div>

        </div>

      </div>

    </section>
  );
}
