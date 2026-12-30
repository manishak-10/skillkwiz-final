"use client";

import AuthenticateSkillsSection from "@/components/authenticate-skills-section";
import WhyChooseSection from "@/components/why-choose-section";
import LoginSection from "@/components/login-section";
import TestimonialsSection from "@/components/testimonials-section";
import LetterCarousel from "@/components/letter-carousel";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* 4-Slide Banner Carousel positioned cleanly below fixed header */}
      <LetterCarousel />

      {/* SkillKwiz Tagline Ribbon */}
      <div className="bg-white pt-6 pb-2 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#f6c648] text-[#00418d] py-3 px-6 sm:px-8 inline-block transform skew-x-12">
            <div className="transform -skew-x-12">
              <h1 className="text-base sm:text-lg md:text-xl font-bold">
                SkillKwiz – Verified Skills, Simplified Hiring
              </h1>
            </div>
          </div>
        </div>
      </div>

      {/* Main Homepage Sections */}
      <AuthenticateSkillsSection />
      <WhyChooseSection />
      <TestimonialsSection />
      <LoginSection />
    </div>
  );
}
