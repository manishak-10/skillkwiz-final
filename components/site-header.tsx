"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
];

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="w-full fixed top-0 left-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[72px] md:h-[80px] gap-4">
          {/* Official SkillKwiz Logo - preserved without cropping or distortion */}
          <Link
            href="/"
            className="flex items-center shrink-0 focus:outline-none"
            aria-label="SkillKwiz Home"
            onClick={() => setIsMenuOpen(false)}
          >
            <Image
              src="/images/skillkwiz-logo-full.png"
              alt="SkillKwiz - How much do you know?"
              width={643}
              height={285}
              priority
              className="h-[60px] sm:h-[66px] md:h-[72px] w-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden md:flex items-center gap-6 lg:gap-8"
          >
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`group relative py-2 text-sm lg:text-base font-medium transition-colors ${
                    isActive
                      ? "text-[#69226F] font-semibold"
                      : "text-gray-700 hover:text-[#00418d]"
                  }`}
                >
                  <span>{link.label}</span>
                  <span
                    className={`absolute left-0 bottom-0 w-full h-0.5 bg-gradient-to-r from-[#69226F] to-[#f73e5d] transform origin-left transition-transform duration-300 ${
                      isActive
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Desktop Auth Actions */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            <Link
              href="/services?mode=signin"
              className="px-4 py-2 text-sm font-semibold text-[#00418d] border border-[#00418d] rounded-full hover:bg-[#c3dfff]/40 transition-colors"
            >
              Sign In
            </Link>
            <Link
              href="/services?mode=signup"
              className="px-5 py-2 text-sm font-semibold text-white bg-[#f73e5d] rounded-full hover:bg-[#e03250] transition-colors shadow-sm"
            >
              Sign Up
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center p-2 rounded-md text-[#00418d] hover:bg-gray-100 focus:outline-none"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 shadow-lg px-4 pt-3 pb-5 space-y-2">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`px-3 py-2.5 rounded-lg text-base font-medium transition-colors ${
                    isActive
                      ? "bg-[#69226F]/10 text-[#69226F] font-semibold"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
          <div className="pt-3 border-t border-gray-100 flex flex-col sm:flex-row gap-2.5">
            <Link
              href="/services?mode=signin"
              onClick={() => setIsMenuOpen(false)}
              className="w-full text-center px-4 py-2.5 text-sm font-semibold text-[#00418d] border border-[#00418d] rounded-full hover:bg-[#c3dfff]/40 transition-colors"
            >
              Sign In
            </Link>
            <Link
              href="/services?mode=signup"
              onClick={() => setIsMenuOpen(false)}
              className="w-full text-center px-4 py-2.5 text-sm font-semibold text-white bg-[#f73e5d] rounded-full hover:bg-[#e03250] transition-colors"
            >
              Sign Up
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
