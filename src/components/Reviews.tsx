"use client";

import { useState } from "react";
import Image from "next/image";

interface Review {
  id: string;
  name: string;
  date: string;
  rating: number;
  text: string;
  category: "Dog Spa" | "Cat Spa" | "Grooming" | "Massage";
  avatar: string;
}

const initialReviews: Review[] = [
  {
    id: "r1",
    name: "Jessica M.",
    date: "April 28, 2025",
    rating: 5,
    text: "Absolutely the best grooming experience! My dog looks so happy and fluffy. The staff is incredibly kind and professional.",
    category: "Dog Spa",
    avatar: "/reviewer-1.png"
  },
  {
    id: "r2",
    name: "Michael T.",
    date: "April 24, 2025",
    rating: 5,
    text: "The Deluxe Refresh package is worth every penny. My dog came home relaxed and smelling amazing!",
    category: "Dog Spa",
    avatar: "/reviewer-2.png"
  },
  {
    id: "r3",
    name: "Sophia L.",
    date: "April 20, 2025",
    rating: 5,
    text: "My cat usually gets stressed at new places, but the team was so gentle and patient. Highly recommend!",
    category: "Cat Spa",
    avatar: "/reviewer-3.png"
  },
  {
    id: "r4",
    name: "Amanda P.",
    date: "April 18, 2025",
    rating: 5,
    text: "Amazing service and such attention to detail. I love the photo update they send after the spa!",
    category: "Grooming",
    avatar: ""
  },
  {
    id: "r5",
    name: "Daniel K.",
    date: "April 15, 2025",
    rating: 5,
    text: "The aromatherapy massage is a game changer. My dog was so calm and happy afterwards.",
    category: "Massage",
    avatar: ""
  },
  {
    id: "r6",
    name: "Rachel S.",
    date: "April 12, 2025",
    rating: 5,
    text: "Clean facility, friendly staff, and top-notch care. We'll be coming back for sure!",
    category: "Dog Spa",
    avatar: ""
  }
];

// Baseline counts from the mockup to ensure mathematical accuracy on initial load
const baselineCounts = {
  5: 333,
  4: 22,
  3: 4,
  2: 3,
  1: 0
};

export default function Reviews() {
  const [reviews, setReviews] = useState<Review[]>(initialReviews);
  const [activeFilter, setActiveFilter] = useState("All");
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form States for adding a review
  const [newName, setNewName] = useState("");
  const [newRating, setNewRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [newCategory, setNewCategory] = useState<"Dog Spa" | "Cat Spa" | "Grooming" | "Massage">("Dog Spa");
  const [newText, setNewText] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Dynamic calculations factoring in both baseline counts and user submitted reviews
  const customReviewsCount = reviews.length - initialReviews.length;
  
  // Calculate total counts per category (baseline + custom additions)
  const getCategoryCount = (category: string) => {
    const customCount = reviews.filter(r => r.category === category).length - initialReviews.filter(r => r.category === category).length;
    if (category === "All") return 362 + customReviewsCount;
    if (category === "Dog Spa") return 245 + customCount;
    if (category === "Cat Spa") return 68 + customCount;
    if (category === "Grooming") return 31 + customCount;
    if (category === "Massage") return 18 + customCount;
    return 0;
  };

  const totalReviews = getCategoryCount("All");

  // Calculate dynamic average rating
  const baseRatingsSum = (5 * 333) + (4 * 22) + (3 * 4) + (2 * 3) + (1 * 0);
  const customRatingsSum = reviews.reduce((sum, r) => sum + r.rating, 0) - initialReviews.reduce((sum, r) => sum + r.rating, 0);
  const averageRating = totalReviews > 0 
    ? ((baseRatingsSum + customRatingsSum) / totalReviews).toFixed(1)
    : "4.9";

  // Calculate dynamic star percentages
  const getStarPercentage = (stars: number) => {
    const baseCount = baselineCounts[stars as keyof typeof baselineCounts] || 0;
    const customCount = reviews.filter(r => Math.round(r.rating) === stars).length - initialReviews.filter(r => Math.round(r.rating) === stars).length;
    const totalCountForStar = baseCount + customCount;
    return totalReviews > 0 ? Math.round((totalCountForStar / totalReviews) * 100) : 0;
  };

  // Filter reviews to display in the grid
  const filteredReviews = activeFilter === "All"
    ? reviews
    : reviews.filter(r => r.category === activeFilter);

  // Handle Review Submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newText.trim()) return;

    setIsSubmitting(true);

    const newReviewItem: Review = {
      id: `custom-r-${Date.now()}`,
      name: newName,
      date: new Date().toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric"
      }),
      rating: newRating,
      text: newText,
      category: newCategory,
      avatar: "" // Fallback initials avatar
    };

    setTimeout(() => {
      setReviews([newReviewItem, ...reviews]);
      setIsSubmitting(false);
      setSubmitSuccess(true);

      // Reset form states
      setTimeout(() => {
        setSubmitSuccess(false);
        setIsModalOpen(false);
        setNewName("");
        setNewRating(5);
        setNewText("");
      }, 1200);
    }, 800);
  };

  // Helper for rendering initials
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
  };

  return (
    <section id="reviews" className="relative bg-[#F9F7F2] py-16 lg:py-24 border-t border-[#113B40]/10 overflow-hidden scroll-mt-12">
      
      {/* Dynamic mounting animations */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes fadeInScaleReview {
          from {
            opacity: 0;
            transform: scale(0.96);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-review-card {
          animation: fadeInScaleReview 0.45s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}} />

      {/* Decorative Ripples - Left Side */}
      <div className="absolute top-[20%] left-0 w-[250px] h-[250px] sm:w-[400px] sm:h-[400px] lg:w-[550px] lg:h-[550px] -translate-x-1/3 pointer-events-none z-0">
        <div className="absolute inset-0 rounded-full border border-[#113B40]/[0.05]" />
        <div className="absolute inset-[20%] rounded-full border border-[#113B40]/[0.05]" />
        <div className="absolute inset-[40%] rounded-full border border-[#113B40]/[0.05]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Heading */}
        <div className="text-center mb-12 sm:mb-16">
          <span className="font-sans text-[10px] sm:text-xs font-bold tracking-[0.3em] text-[#113B40]/60 uppercase mb-4 block">
            🐾 Customer Reviews
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-black text-[#113B40] uppercase tracking-wide mb-4">
            Heartfelt Words from Our Clients
          </h2>
          <p className="font-sans text-xs sm:text-sm font-semibold tracking-wider text-[#113B40]/75 max-w-2xl mx-auto leading-relaxed">
            We're grateful for the love and trust our clients place in us.<br className="hidden sm:inline" />
            Here's what pet parents have to say about their experience.
          </p>
        </div>

        {/* Top Stats Overview Card */}
        <div className="bg-white rounded-[32px] border border-[#113B40]/5 shadow-lg p-6 sm:p-10 mb-12 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          
          {/* Col 1: Rating summary (md:span-3) */}
          <div className="md:col-span-3 text-center md:border-r border-[#113B40]/10 md:pr-6">
            <span className="font-sans text-[11px] font-bold text-[#113B40]/50 tracking-widest uppercase mb-1 block">
              Overall Rating
            </span>
            <div className="font-serif text-5xl sm:text-6xl font-black text-[#113B40] tracking-tight mb-2">
              {averageRating}
            </div>
            <div className="flex justify-center gap-1 mb-2 text-[#b08d6d]">
              {[1, 2, 3, 4, 5].map((s) => (
                <svg key={s} className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
                </svg>
              ))}
            </div>
            <span className="font-sans text-xs text-[#113B40]/60 font-semibold tracking-wide block">
              Based on {totalReviews} reviews
            </span>
          </div>

          {/* Col 2: Star breakdown bars (md:span-5) */}
          <div className="md:col-span-5 flex flex-col gap-2.5 md:px-4">
            {[5, 4, 3, 2, 1].map((stars) => {
              const pct = getStarPercentage(stars);
              return (
                <div key={stars} className="flex items-center gap-3 font-sans text-xs font-bold text-[#113B40]/70">
                  <span className="w-12 text-right tracking-wide">{stars} Stars</span>
                  <div className="flex-grow h-2 bg-[#113B40]/5 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-[#113B40] rounded-full transition-all duration-750 ease-out" 
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="w-8 text-left tracking-wide">{pct}%</span>
                </div>
              );
            })}
          </div>

          {/* Col 3: Highlighted quote (md:span-4) */}
          <div className="md:col-span-4 bg-[#113B40]/[0.02] border border-[#113B40]/5 rounded-2xl p-5 relative overflow-hidden">
            <div className="absolute top-2 left-2 text-[#113B40]/5 text-6xl font-serif leading-none pointer-events-none select-none">
              “
            </div>
            <p className="font-sans text-xs sm:text-[13px] font-semibold italic text-[#113B40]/80 leading-relaxed relative z-10 mb-4">
              "Highly recommended! My pup came out looking and smelling amazing."
            </p>
            <div className="flex items-center gap-3 relative z-10">
              <div className="w-9 h-9 rounded-full bg-[#113B40]/10 flex items-center justify-center font-sans font-bold text-xs text-[#113B40]">
                ER
              </div>
              <div>
                <span className="font-sans text-xs font-extrabold text-[#113B40] block tracking-wide">
                  Emily R.
                </span>
                <span className="font-sans text-[10px] text-emerald-600 font-bold flex items-center gap-1">
                  Verified Customer 
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* Filter Pills row */}
        <div className="flex flex-wrap justify-center items-center gap-3 mb-10">
          {[
            { label: "All Reviews", val: "All" },
            { label: "Dog Spa", val: "Dog Spa" },
            { label: "Cat Spa", val: "Cat Spa" },
            { label: "Grooming", val: "Grooming" },
            { label: "Massage", val: "Massage" }
          ].map((item) => {
            const isActive = activeFilter === item.val;
            const count = getCategoryCount(item.val);
            return (
              <button
                key={item.val}
                onClick={() => setActiveFilter(item.val)}
                className={`font-sans text-[10px] sm:text-xs font-bold tracking-widest px-4.5 py-2.5 rounded-full transition-all duration-300 uppercase cursor-pointer border ${
                  isActive
                    ? "bg-[#113B40] border-[#113B40] text-white shadow-md hover:scale-105"
                    : "bg-white border-[#113B40]/10 text-[#113B40]/70 hover:text-[#113B40] hover:border-[#113B40]/30 hover:scale-105"
                }`}
              >
                {item.label} ({count})
              </button>
            );
          })}
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {filteredReviews.map((item, idx) => (
            <div
              key={`${activeFilter}-${item.id}`}
              style={{ animationDelay: `${idx * 80}ms` }}
              className="bg-white rounded-3xl border border-[#113B40]/5 shadow-sm p-6 flex flex-col justify-between hover:shadow-md transition-shadow duration-300 animate-review-card relative z-10"
            >
              <div>
                
                {/* Card Top: Avatar, Name, Date, Google Logo */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    {item.avatar ? (
                      <div className="relative w-12 h-12 rounded-full overflow-hidden bg-brand-cream border border-[#113B40]/5 flex-shrink-0">
                        <Image
                          src={item.avatar}
                          alt={item.name}
                          fill
                          sizes="48px"
                          className="object-cover"
                        />
                      </div>
                    ) : (
                      <div className="w-12 h-12 rounded-full bg-[#113B40]/5 flex items-center justify-center font-sans font-bold text-sm text-[#113B40] border border-[#113B40]/10 flex-shrink-0">
                        {getInitials(item.name)}
                      </div>
                    )}
                    <div>
                      <h4 className="font-sans text-[13px] font-extrabold text-[#113B40] tracking-wide">
                        {item.name}
                      </h4>
                      <span className="font-sans text-[10px] text-[#113B40]/50 font-bold block -mt-0.5">
                        {item.date}
                      </span>
                    </div>
                  </div>

                  {/* Dynamic clean SVG Google Logo */}
                  <div className="w-5 h-5 flex-shrink-0 pointer-events-none" aria-hidden="true">
                    <svg viewBox="0 0 24 24" className="w-full h-full">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.85z" />
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 6.31l3.66 2.85c.87-2.6 3.3-4.53 6.16-4.53z" />
                    </svg>
                  </div>
                </div>

                {/* Rating Stars row */}
                <div className="flex gap-0.5 text-[#b08d6d] mb-3.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg
                      key={i}
                      className={`w-4 h-4 ${i < item.rating ? "fill-current" : "fill-[#113B40]/10 text-transparent"}`}
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                    </svg>
                  ))}
                </div>

                {/* Review Text */}
                <p className="font-sans text-xs sm:text-[13px] font-semibold text-[#113B40]/75 leading-relaxed mb-6">
                  "{item.text}"
                </p>

              </div>

              {/* Service capsule badge bottom */}
              <div>
                <span className="inline-flex items-center gap-1.5 font-sans text-[10px] font-bold bg-[#113B40]/5 text-[#113B40] uppercase tracking-widest px-3 py-1.5 rounded-full">
                  🐾 {item.category}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="bg-[#113B40]/[0.02] backdrop-blur-md rounded-3xl border border-[#113B40]/5 shadow-sm max-w-5xl mx-auto px-6 sm:px-10 py-6 sm:py-8 flex flex-col sm:flex-row justify-between items-center mt-16 gap-6 sm:gap-0 relative z-10 hover:shadow transition-all duration-300">
          
          {/* Left Block: Icon & Text */}
          <div className="flex items-center gap-4 text-left w-full sm:w-auto">
            <div className="w-12 h-12 rounded-full bg-[#113B40]/5 flex items-center justify-center text-[#113B40] flex-shrink-0">
              <svg viewBox="0 0 24 24" className="w-6 h-6 fill-none stroke-[#113B40]" strokeWidth="2">
                <path d="M12 14c-1.8 0-3.5 1.2-3.5 3 0 1.8 1.5 3.5 3.5 4s3.5-2.2 3.5-4c0-1.8-1.7-3-3.5-3z" fill="currentColor"/>
                <circle cx="6.5" cy="11.5" r="1.5" fill="currentColor" />
                <circle cx="10" cy="7.5" r="1.7" fill="currentColor" />
                <circle cx="14" cy="7.5" r="1.7" fill="currentColor" />
                <circle cx="17.5" cy="11.5" r="1.5" fill="currentColor" />
              </svg>
            </div>
            <div>
              <h4 className="font-sans text-sm sm:text-base font-extrabold text-[#113B40] uppercase tracking-wider mb-1">
                We love making pets happy!
              </h4>
              <p className="font-sans text-[11px] sm:text-xs text-[#113B40]/75 font-semibold leading-relaxed">
                Share your experience and help other pet parents discover Pure Joy Pet Spa.
              </p>
            </div>
          </div>

          {/* Right Block: CTA Modal Button */}
          <button 
            onClick={() => setIsModalOpen(true)}
            className="group relative font-sans text-[10px] sm:text-xs font-bold tracking-[0.2em] bg-[#113B40] text-white px-7 py-3.5 rounded-full overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer flex items-center justify-center gap-2.5 w-full sm:w-auto"
          >
            <span className="relative z-10 uppercase">Write a Review</span>
            <svg viewBox="0 0 24 24" className="w-4 h-4 stroke-white fill-none relative z-10 transition-transform duration-300 group-hover:translate-x-1" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 20h9M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>
            </svg>
            <span className="absolute inset-0 bg-[#0d2f33] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </button>

        </div>

      </div>

      {/* "Write a Review" Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-[#113B40]/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div 
            className="bg-[#F9F7F2] rounded-[32px] p-6 sm:p-8 max-w-lg w-full border border-white/60 shadow-2xl relative max-h-[90vh] overflow-y-auto"
            style={{ animation: "fadeInScaleReview 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards" }}
          >
            
            {/* Modal Close Button */}
            <button 
              onClick={() => setIsModalOpen(false)}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-[#113B40]/5 text-[#113B40]/55 hover:text-[#113B40] hover:bg-[#113B40]/10 flex items-center justify-center transition-all duration-300 cursor-pointer"
            >
              <svg className="w-4 h-4 fill-none stroke-current" strokeWidth="2.5" viewBox="0 0 24 24">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>

            {/* Success Notification Banner */}
            {submitSuccess ? (
              <div className="text-center py-10 flex flex-col items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 fill-none stroke-current" strokeWidth="3" viewBox="0 0 24 24">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <h3 className="font-serif text-2xl font-black text-[#113B40] uppercase tracking-wide mb-2">
                  Review Submitted!
                </h3>
                <p className="font-sans text-xs text-[#113B40]/75 font-semibold leading-relaxed max-w-xs">
                  Thank you for sharing your feedback. Your review will appear instantly in the dashboard!
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <h3 className="font-serif text-2xl font-black text-[#113B40] uppercase tracking-wide mb-6">
                  Share Your Experience
                </h3>

                {/* Form Field: Name */}
                <div className="mb-4">
                  <label className="font-sans text-[10px] font-bold text-[#113B40]/60 uppercase tracking-widest mb-1.5 block">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Eleanor P."
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    className="w-full bg-white border border-[#113B40]/10 rounded-2xl px-4 py-3 font-sans text-sm font-semibold text-[#113B40] placeholder-[#113B40]/40 focus:outline-none focus:border-[#113B40]/30 focus:ring-1 focus:ring-[#113B40]/30 transition-all duration-300"
                  />
                </div>

                {/* Form Field: Rating stars selector */}
                <div className="mb-4">
                  <label className="font-sans text-[10px] font-bold text-[#113B40]/60 uppercase tracking-widest mb-1.5 block">
                    Rating
                  </label>
                  <div className="flex gap-2 items-center text-[#b08d6d]">
                    {[1, 2, 3, 4, 5].map((star) => {
                      const isGold = hoverRating ? star <= hoverRating : star <= newRating;
                      return (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setNewRating(star)}
                          onMouseEnter={() => setHoverRating(star)}
                          onMouseLeave={() => setHoverRating(0)}
                          className="p-1 focus:outline-none cursor-pointer transform hover:scale-125 transition-transform duration-200"
                        >
                          <svg
                            className={`w-7 h-7 ${isGold ? "fill-current" : "fill-[#113B40]/10 text-transparent"}`}
                            viewBox="0 0 24 24"
                          >
                            <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                          </svg>
                        </button>
                      );
                    })}
                    <span className="font-sans text-xs font-bold text-[#113B40]/50 ml-2">
                      ({hoverRating || newRating} / 5)
                    </span>
                  </div>
                </div>

                {/* Form Field: Category */}
                <div className="mb-4">
                  <label className="font-sans text-[10px] font-bold text-[#113B40]/60 uppercase tracking-widest mb-1.5 block">
                    Service Experience
                  </label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as any)}
                    className="w-full bg-white border border-[#113B40]/10 rounded-2xl px-4 py-3 font-sans text-sm font-semibold text-[#113B40] focus:outline-none focus:border-[#113B40]/30 transition-all duration-300"
                  >
                    <option value="Dog Spa">🐾 Dog Spa</option>
                    <option value="Cat Spa">🐾 Cat Spa</option>
                    <option value="Grooming">🐾 Grooming</option>
                    <option value="Massage">🐾 Massage</option>
                  </select>
                </div>

                {/* Form Field: Text */}
                <div className="mb-6">
                  <label className="font-sans text-[10px] font-bold text-[#113B40]/60 uppercase tracking-widest mb-1.5 block">
                    Your Review
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Tell us about your experience..."
                    value={newText}
                    onChange={(e) => setNewText(e.target.value)}
                    className="w-full bg-white border border-[#113B40]/10 rounded-2xl px-4 py-3 font-sans text-sm font-semibold text-[#113B40] placeholder-[#113B40]/40 focus:outline-none focus:border-[#113B40]/30 focus:ring-1 focus:ring-[#113B40]/30 transition-all duration-300 resize-none"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full group relative font-sans text-xs font-bold tracking-[0.2em] bg-[#113B40] text-white py-4 rounded-full overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 hover:scale-[1.02] active:scale-95 cursor-pointer flex items-center justify-center gap-2.5"
                >
                  <span className="relative z-10 uppercase">
                    {isSubmitting ? "Submitting..." : "Submit Review"}
                  </span>
                  <span className="absolute inset-0 bg-[#0d2f33] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </button>
              </form>
            )}

          </div>
        </div>
      )}

    </section>
  );
}
