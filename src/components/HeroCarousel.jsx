import { useState, useEffect } from "react";

const sliderImages = ["https://images.unsplash.com/photo-1600585154340-be6161a56a0c", "https://images.unsplash.com/photo-1524758631624-e2822e304c36", "https://images.unsplash.com/photo-1586105251261-72a756497a11"];

export default function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const len = sliderImages.length;

  // Auto play (pauses when isPaused is true)
  useEffect(() => {
    if (isPaused) return;
    const auto = setInterval(() => {
      setIndex((prev) => (prev + 1) % len);
    }, 4000);
    return () => clearInterval(auto);
  }, [isPaused, len]);

  // Keyboard navigation
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowLeft") setIndex((prev) => (prev === 0 ? len - 1 : prev - 1));
      if (e.key === "ArrowRight") setIndex((prev) => (prev + 1) % len);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [len]);

  return (
    <div
      className="relative w-full max-w-4xl mx-auto 
  h-[260px] sm:h-[340px] md:h-[420px] lg:h-[480px]
  overflow-hidden rounded-lg shadow-lg"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      role="region"
      aria-roledescription="carousel"
      aria-label="Hero image carousel"
    >
      {/* Slides */}
      {sliderImages.map((img, i) => (
        <img key={i} src={img} alt={`Slide ${i + 1}`} draggable={false} className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-800 ease-in-out ${i === index ? "opacity-100 z-20" : "opacity-0 z-10 pointer-events-none"}`} />
      ))}

      {/* Gradient for better contrast with controls */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/10 to-black/30 z-15 pointer-events-none"></div>

      {/* Prev Button - Big */}
      <button aria-label="Previous slide" onClick={() => setIndex((prev) => (prev === 0 ? len - 1 : prev - 1))} className="absolute left-3 top-1/2 -translate-y-1/2 z-30 bg-white/10 hover:bg-white/20 text-white p-3 sm:p-4 rounded-full backdrop-blur-sm shadow-lg focus:outline-none focus:ring-2 focus:ring-white/60">
        <svg className="w-6 h-6 sm:w-7 sm:h-7" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M15 6L9 12L15 18" stroke="white" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {/* Next Button - Big */}
      <button aria-label="Next slide" onClick={() => setIndex((prev) => (prev + 1) % len)} className="absolute right-3 top-1/2 -translate-y-1/2 z-30 bg-white/10 hover:bg-white/20 text-white p-3 sm:p-4 rounded-full backdrop-blur-sm shadow-lg focus:outline-none focus:ring-2 focus:ring-white/60">
        <svg className="w-6 h-6 sm:w-7 sm:h-7" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M9 6L15 12L9 18" stroke="white" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {/* Dots */}
      <div className="absolute bottom-3 w-full flex justify-center items-center gap-3 z-30">
        {sliderImages.map((_, i) => (
          <button key={i} aria-label={`Go to slide ${i + 1}`} onClick={() => setIndex(i)} className={`w-3.5 h-3.5 sm:w-4.5 sm:h-4.5 rounded-full transition-all duration-200 focus:outline-none ${i === index ? "bg-white ring-2 ring-white/60 scale-110" : "bg-white/60 hover:bg-white/80"}`} />
        ))}
      </div>
    </div>
  );
}
