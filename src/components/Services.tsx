"use client";

import Image from "next/image";

export default function Services() {
  const services = [
    {
      title: "THE ROYAL SPA TREATMENT",
      description: "Indulge your beloved companion in our ultimate signature experience, designed for complete rejuvenation and luxurious comfort.",
      includes: [
        "High-quality spa treatment",
        "Gentle body massage",
        "Soothing facial groom",
        "Premium therapeutic bath",
      ],
      price: "$210",
      image: "/service-royal.png",
    },
    {
      title: "FULL GROOM & STYLING",
      description: "A custom hand-crafted styling session designed to accentuate your pet's best features while ensuring coat vitality and health.",
      includes: [
        "Precision breed-specific cut",
        "Gentle blow-dry & style",
        "Premium leave-in conditioner",
        "Relaxing brush & detangle",
      ],
      price: "$145",
      image: "/service-groom.png",
    },
    {
      title: "PAWICURE & SOOTHING PADS",
      description: "Treat dry or cracked pads with our relaxing paw bath and soothing balm, finished with detailed nail care.",
      includes: [
        "Soothing warm water paw bath",
        "Organic pad hydration balm",
        "Gentle nail trim & filing",
        "Relaxing paw massage",
      ],
      price: "$145",
      image: "/service-pawicure.png",
    },
    {
      title: "NUTRITIONAL SPA MEAL & RELAX",
      description: "Pair premium relaxation sessions with a curated, nutritionally optimized gourmet bowl prepared fresh in our wellness kitchen.",
      includes: [
        "Curated wellness bowl",
        "Organic ingredient selection",
        "Post-meal massage session",
        "Calming aromatherapy experience",
      ],
      price: "$145",
      image: "/service-nutrition.png",
    },
  ];

  return (
    <section id="services" className="relative bg-[#F9F7F2] overflow-hidden py-16 lg:py-24 border-t border-[#113B40]/10 scroll-mt-12">
      {/* Decorative Ripples - Middle Left */}
      <div className="absolute top-[20%] left-0 w-[300px] h-[300px] sm:w-[450px] sm:h-[450px] lg:w-[650px] lg:h-[650px] -translate-x-1/3 pointer-events-none z-0">
        <div className="absolute inset-0 rounded-full border border-[#113B40]/[0.05]" />
        <div className="absolute inset-[15%] rounded-full border border-[#113B40]/[0.05]" />
        <div className="absolute inset-[30%] rounded-full border border-[#113B40]/[0.05]" />
        <div className="absolute inset-[45%] rounded-full border border-[#113B40]/[0.05]" />
      </div>

      {/* Decorative Ripples - Bottom Right */}
      <div className="absolute bottom-[10%] right-0 w-[250px] h-[250px] sm:w-[400px] sm:h-[400px] lg:w-[600px] lg:h-[600px] translate-x-1/4 translate-y-1/4 pointer-events-none z-0">
        <div className="absolute inset-0 rounded-full border border-[#113B40]/[0.05]" />
        <div className="absolute inset-[12%] rounded-full border border-[#113B40]/[0.05]" />
        <div className="absolute inset-[24%] rounded-full border border-[#113B40]/[0.05]" />
        <div className="absolute inset-[36%] rounded-full border border-[#113B40]/[0.05]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 text-center">
        {/* Section Heading */}
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-black text-[#113B40] uppercase tracking-wide mb-16">
          Our Luxury Spa Services
        </h2>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <div 
              key={service.title} 
              className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 border border-[#113B40]/5 flex flex-col justify-between"
            >
              <div>
                {/* Service Card Image */}
                <div className="relative w-full h-[220px] overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-center transition-transform duration-700 hover:scale-105"
                  />
                </div>

                {/* Card Description Block */}
                <div className="p-6 text-left flex flex-col">
                  <h3 className="font-sans text-sm sm:text-base font-extrabold text-[#113B40] uppercase tracking-wider mb-3 leading-snug">
                    {service.title}
                  </h3>
                  <p className="font-sans text-xs text-[#113B40]/70 font-semibold mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Includes Listing */}
                  <div className="flex flex-col items-start justify-center">
                    <span className="font-sans text-xs font-bold text-[#113B40]/80 uppercase tracking-widest mb-2.5">
                      Includes:
                    </span>
                    <ul className="flex flex-col space-y-1.5 text-xs text-[#113B40]/70 font-semibold pl-1">
                      {service.includes.map((item) => (
                        <li key={item} className="flex items-center">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#113B40]/60 mr-2.5 flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Card Footer: Price & CTA Button */}
              <div className="px-6 pb-6 pt-4 flex justify-between items-center border-t border-[#113B40]/5 bg-[#F9F7F2]/30 mt-auto">
                <span className="font-sans text-2xl font-black text-[#113B40]">
                  {service.price}
                </span>
                <button className="group relative font-sans text-[10px] sm:text-xs font-bold tracking-[0.2em] bg-[#113B40] text-white px-5 py-3 rounded-full overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer">
                  <span className="relative z-10">BOOK NOW</span>
                  <span className="absolute inset-0 bg-[#0d2f33] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </button>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
