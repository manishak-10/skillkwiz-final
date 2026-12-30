"use client";

import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

interface CarouselSlide {
  title: string;
  image: string;
  alt: string;
  titlePosition: "left" | "center";
  imageFit?: "contain" | "cover";
  imagePosition?: string;
}

const slides: CarouselSlide[] = [
  {
    title: "Skill Assessment",
    image: "/images/homepage/Carousel/Drivers License.jpg",
    alt: "Skill Assessment verification credentials",
    titlePosition: "left",
    imageFit: "cover",
    imagePosition: "object-[50%_60%]",
  },
  {
    title: "Quiz Excellence",
    image: "/images/homepage/Carousel/Pick - Laptop.jpg",
    alt: "Quiz Excellence - identifying top verified talent",
    titlePosition: "left",
    imageFit: "contain",
    imagePosition: "object-center",
  },
  {
    title: "Learning Journey",
    image: "/images/homepage/Carousel/Secure Center.jpg",
    alt: "Learning Journey in secure proctored assessment centers",
    titlePosition: "left",
    imageFit: "contain",
    imagePosition: "object-center",
  },
  {
    title: "Hiring Simplified",
    image: "/images/homepage/Carousel/Skill Library.jpg",
    alt: "Hiring Simplified with tested and verified skills",
    titlePosition: "center",
    imageFit: "contain",
    imagePosition: "object-center",
  },
];

export default function LetterCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [isPaused, nextSlide]);

  return (
    <section
      aria-label="Featured SkillKwiz banners"
      className="w-full bg-white border-b border-gray-100"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="relative w-full h-[280px] sm:h-[360px] md:h-[420px] lg:h-[480px] overflow-hidden bg-white">
        {slides.map((slide, index) => {
          const isActive = index === currentSlide;
          return (
            <div
              key={slide.title}
              aria-hidden={!isActive}
              className={`absolute inset-0 w-full h-full transition-all duration-700 ease-in-out flex items-center justify-center ${
                isActive
                  ? "opacity-100 translate-x-0 z-10 pointer-events-auto"
                  : index < currentSlide
                  ? "opacity-0 -translate-x-full z-0 pointer-events-none"
                  : "opacity-0 translate-x-full z-0 pointer-events-none"
              }`}
            >
              {/* Banner image properly sized inside slide container without header overlap */}
              <div className="relative w-full h-full bg-white flex items-center justify-center">
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  fill
                  priority={index === 0}
                  sizes="100vw"
                  className={`${
                    slide.imageFit === "cover" ? "object-cover" : "object-contain"
                  } ${slide.imagePosition ?? "object-center"}`}
                />
              </div>

              {/* Slide Title matching Vercel reference gradient and alignment */}
              <div className="absolute inset-0 pointer-events-none">
                <div className="relative w-full max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8">
                  <div
                    className={`absolute z-20 ${
                      slide.titlePosition === "center"
                        ? "top-4 sm:top-6 md:top-8 left-1/2 -translate-x-1/2 lg:-translate-x-[56%] text-center whitespace-nowrap"
                        : "top-5 sm:top-8 md:top-10 left-10 sm:left-14 md:left-16 text-left max-w-[75%]"
                    }`}
                  >
                    <h2
                      className={`font-bold tracking-tight bg-gradient-to-r from-[#00418d] to-[#f6c648] bg-clip-text text-transparent drop-shadow-[0_1px_1px_rgba(255,255,255,0.9)] ${
                        slide.titlePosition === "center"
                          ? "text-xl sm:text-3xl md:text-4xl lg:text-[40px]"
                          : "text-2xl sm:text-3xl md:text-4xl lg:text-5xl"
                      }`}
                    >
                      {slide.title}
                    </h2>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {/* Previous / Next Controls */}
        <div className="absolute inset-0 pointer-events-none z-30">
          <div className="relative w-full max-w-7xl mx-auto h-full px-2 sm:px-4">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous slide"
              className="pointer-events-auto absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-[#00418d] border border-gray-200 p-2 sm:p-2.5 rounded-full shadow-md transition-transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[#00418d]"
            >
              <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next slide"
              className="pointer-events-auto absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-[#00418d] border border-gray-200 p-2 sm:p-2.5 rounded-full shadow-md transition-transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[#00418d]"
            >
              <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" />
            </button>
          </div>
        </div>

        {/* Pagination Indicators */}
        <div className="absolute bottom-3 sm:bottom-4 left-0 right-0 flex justify-center gap-2 z-30">
          {slides.map((slide, index) => (
            <button
              key={slide.title}
              type="button"
              onClick={() => setCurrentSlide(index)}
              aria-label={`Go to slide ${index + 1}: ${slide.title}`}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                index === currentSlide
                  ? "bg-[#f73e5d] w-8"
                  : "bg-[#00418d]/30 hover:bg-[#00418d]/60 w-2.5"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
