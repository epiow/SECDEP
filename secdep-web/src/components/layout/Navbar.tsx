"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import { PAGE_VARIANTS, SITE_NAME } from "@/lib/constants";
import { useLanguage } from "@/lib/i18n/LanguageContext";

interface NavbarProps {
  variant?: "default" | "transparent";
  activeRoute?: string;
}

export default function Navbar({ variant = "default", activeRoute }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const { locale, setLocale, dict } = useLanguage();

  useEffect(() => {
    const sectionIds = ["hero", "mission", "services", "contact"];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Scroll to bottom fallback
      const scrollHeight = document.documentElement.scrollHeight;
      const clientHeight = document.documentElement.clientHeight;
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      
      if (scrollTop + clientHeight >= scrollHeight - 20) {
        const lastEl = elements[elements.length - 1];
        if (lastEl) {
          setActiveSection(lastEl.id);
        }
      } else if (scrollTop === 0) {
        const firstEl = elements[0];
        if (firstEl) {
          setActiveSection(firstEl.id);
        }
      }
    };

    const observerOptions = {
      root: null,
      rootMargin: "-25% 0px -55% 0px",
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      // Avoid overriding bottom-scrolled state if we are indeed near the bottom
      const scrollHeight = document.documentElement.scrollHeight;
      const clientHeight = document.documentElement.clientHeight;
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const isAtBottom = scrollTop + clientHeight >= scrollHeight - 20;

      if (isAtBottom) return;

      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    elements.forEach((el) => observer.observe(el));

    window.addEventListener("scroll", handleScroll, { passive: true });
    
    // Run once on mount to set initial states
    handleScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const navBg =
    variant === "transparent" && !isScrolled
      ? "bg-transparent"
      : "glass shadow-lg shadow-neutral-900/5";

  const textColor =
    variant === "transparent" && !isScrolled
      ? "text-white"
      : "text-neutral-700";

  const navLinks = [
    { label: dict.nav.home, href: "#hero" },
    { label: dict.nav.about, href: "#mission" },
    { label: dict.nav.services, href: "#services" },
    { label: dict.nav.contact, href: "#contact" },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${navBg} ${
          isScrolled ? "py-2" : "py-4"
        }`}
      >
        <Container>
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative w-10 h-10 md:w-12 md:h-12 rounded-xl overflow-hidden transition-transform duration-300 group-hover:scale-105">
                <Image
                  src="/images/secdep_actual_logo.jpg"
                  alt={`${SITE_NAME} Logo`}
                  fill
                  className="object-contain"
                  priority
                />
              </div>
              <div className="flex flex-col">
                <span
                  className={`font-heading font-bold text-lg md:text-xl transition-colors duration-300 ${
                    isScrolled || variant === "default"
                      ? "text-neutral-900"
                      : "text-white"
                  }`}
                >
                  {SITE_NAME}
                </span>
                <span
                  className={`text-[10px] font-medium tracking-wider uppercase hidden sm:block ${
                    isScrolled || variant === "default"
                      ? "text-neutral-400"
                      : "text-white/60"
                  }`}
                >
                  Community Development
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => {
                const targetId = link.href.replace("#", "");
                const isActive = activeSection === targetId;

                const activeStyle =
                  variant === "transparent" && !isScrolled
                    ? "text-white bg-white/20 font-semibold shadow-sm"
                    : "text-primary bg-primary/10 font-semibold";

                const inactiveStyle =
                  variant === "transparent" && !isScrolled
                    ? "text-white/80 hover:text-white hover:bg-white/10 font-medium"
                    : `${textColor} hover:text-primary hover:bg-primary/5 font-medium`;

                return (
                  <a
                    key={link.label}
                    href={link.href}
                    className={`px-4 py-2 rounded-lg text-sm transition-all duration-200 ${
                      isActive ? activeStyle : inactiveStyle
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}

              {/* Language Toggle */}
              <div className="ml-4 flex items-center gap-1 bg-neutral-100/50 backdrop-blur-md rounded-xl p-1 border border-white/20">
                <button
                  onClick={() => setLocale("en")}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all duration-200 ${
                    locale === "en"
                      ? "bg-white text-primary shadow-sm"
                      : "text-neutral-500 hover:text-primary"
                  }`}
                >
                  EN
                </button>
                <button
                  onClick={() => setLocale("hil")}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all duration-200 ${
                    locale === "hil"
                      ? "bg-white text-primary shadow-sm"
                      : "text-neutral-500 hover:text-primary"
                  }`}
                >
                  HIL
                </button>
              </div>

              {/* Version Toggle */}
              <div className="ml-4 flex items-center gap-1 bg-neutral-100 rounded-xl p-1">
                {PAGE_VARIANTS.map((v) => (
                  <Link
                    key={v.href}
                    href={v.href}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 ${
                      activeRoute === v.href
                        ? "bg-primary text-white shadow-md"
                        : "text-neutral-500 hover:text-primary"
                    }`}
                  >
                    {v.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`md:hidden p-2 rounded-lg transition-colors ${textColor} hover:bg-primary/10`}
              aria-label="Toggle navigation menu"
              aria-expanded={isMobileMenuOpen}
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {isMobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </Container>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-40 md:hidden transition-all duration-300 ${
          isMobileMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-neutral-900/50 backdrop-blur-sm"
          onClick={() => setIsMobileMenuOpen(false)}
        />

        {/* Drawer */}
        <div
          className={`absolute right-0 top-0 h-full w-72 bg-white shadow-2xl transition-transform duration-300 ${
            isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="p-6 pt-20 flex flex-col gap-2">
            {/* Mobile Language Toggle */}
            <div className="flex items-center justify-between px-4 py-3 mb-2 bg-neutral-50 rounded-xl">
              <span className="text-xs font-bold text-neutral-400 uppercase tracking-wider">Language</span>
              <div className="flex gap-1">
                <button
                  onClick={() => setLocale("en")}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                    locale === "en" ? "bg-primary text-white" : "text-neutral-400"
                  }`}
                >
                  EN
                </button>
                <button
                  onClick={() => setLocale("hil")}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                    locale === "hil" ? "bg-primary text-white" : "text-neutral-400"
                  }`}
                >
                  HIL
                </button>
              </div>
            </div>

            {navLinks.map((link) => {
              const targetId = link.href.replace("#", "");
              const isActive = activeSection === targetId;

              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`px-4 py-3 rounded-xl transition-all duration-200 ${
                    isActive
                      ? "text-primary bg-primary/10 font-bold shadow-sm"
                      : "text-neutral-700 font-medium hover:bg-primary/5 hover:text-primary"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}

            <hr className="my-4 border-neutral-200" />

            <p className="px-4 text-xs font-semibold text-neutral-400 uppercase tracking-wider">
              Page Version
            </p>
            {PAGE_VARIANTS.map((v) => (
              <Link
                key={v.href}
                href={v.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`px-4 py-3 rounded-xl font-medium transition-colors ${
                  activeRoute === v.href
                    ? "bg-primary/10 text-primary"
                    : "text-neutral-500 hover:text-primary"
                }`}
              >
                {v.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
