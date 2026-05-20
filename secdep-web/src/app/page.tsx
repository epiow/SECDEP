"use client";

import Link from "next/link";
import Image from "next/image";
import { SITE_NAME, SITE_FULL_NAME } from "@/lib/constants";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export default function HomePage() {
  const { dict, locale, setLocale } = useLanguage();

  return (
    <main className="min-h-screen gradient-hero-modern flex flex-col items-center justify-center p-4">
      {/* Top Language Toggle */}
      <div className="absolute top-6 right-6 z-10">
        <div className="flex items-center gap-1 bg-white/5 backdrop-blur-md rounded-xl p-1 border border-white/10 shadow-xl">
          <button
            onClick={() => setLocale("en")}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-200 ${
              locale === "en"
                ? "bg-white text-primary shadow-sm"
                : "text-white/40 hover:text-white"
            }`}
          >
            EN
          </button>
          <button
            onClick={() => setLocale("hil")}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-200 ${
              locale === "hil"
                ? "bg-white text-primary shadow-sm"
                : "text-white/40 hover:text-white"
            }`}
          >
            HIL
          </button>
        </div>
      </div>

      <div className="text-center max-w-2xl mx-auto animate-fade-in">
        {/* Logo */}
        <div className="mb-8 flex justify-center">
          <div className="relative w-24 h-24 md:w-32 md:h-32 rounded-2xl overflow-hidden shadow-2xl shadow-primary/30 animate-float">
            <Image
              src="/images/secdep_actual_logo.jpg"
              alt={`${SITE_NAME} Logo`}
              fill
              className="object-contain bg-white/90 p-2"
              priority
            />
          </div>
        </div>

        {/* Title */}
        <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
          {SITE_NAME}
        </h1>
        <p className="text-primary-light text-lg md:text-xl font-medium mb-2">
          {SITE_FULL_NAME}
        </p>
        <p className="text-white/60 text-base md:text-lg mb-12">{dict.hero.tagline}</p>

        {/* Version Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-lg mx-auto">
          <Link
            href="/v1"
            className="group block p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md hover:bg-white/10 hover:border-accent/30 transition-all duration-300 hover:-translate-y-1"
          >
            <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-secondary/20 flex items-center justify-center group-hover:bg-secondary/30 transition-colors">
              <svg
                className="w-6 h-6 text-secondary-light"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                />
              </svg>
            </div>
            <h2 className="font-heading text-xl font-bold text-white mb-2">
              Traditional
            </h2>
            <p className="text-white/50 text-sm leading-relaxed">
              {locale === "en" 
                ? "Trust-building layout with warmth, history, and community focus"
                : "Masaligan nga disenyo nga may kainit, kasaysayan, kag pagtalupangod sa komunidad"}
            </p>
          </Link>

          <Link
            href="/v2"
            className="group block p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md hover:bg-white/10 hover:border-accent/30 transition-all duration-300 hover:-translate-y-1"
          >
            <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-accent/20 flex items-center justify-center group-hover:bg-accent/30 transition-colors">
              <svg
                className="w-6 h-6 text-accent"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
            </div>
            <h2 className="font-heading text-xl font-bold text-white mb-2">
              Modern
            </h2>
            <p className="text-white/50 text-sm leading-relaxed">
              {locale === "en"
                ? "Dynamic layout with impact metrics, animations, and bold design"
                : "Madasig nga disenyo nga may mga numero sang epekto, animasyon, kag maisog nga porma"}
            </p>
          </Link>
        </div>

        <p className="mt-8 text-white/30 text-xs">
          {locale === "en" 
            ? "Select a layout to preview — both deploy from the same codebase"
            : "Pumili sang disenyo para makita — lunsay nagahalin sa amo man nga codebase"}
        </p>
      </div>
    </main>
  );
}
