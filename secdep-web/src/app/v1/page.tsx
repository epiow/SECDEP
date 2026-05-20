"use client";

import Image from "next/image";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import SectionHeading from "@/components/ui/SectionHeading";
import StatCounter from "@/components/ui/StatCounter";
import {
  SERVICES,
  MISSION,
  VISION,
  VALUES,
  TIMELINE_EVENTS,
  IMPACT_STATS,
  SITE_FULL_NAME,
  SITE_NAME,
} from "@/lib/constants";
import { useLanguage } from "@/lib/i18n/LanguageContext";

// ============================================
// Inline SVG Icon Components
// ============================================

function MissionIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="2" />
    </svg>
  );
}

function VisionIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
      <circle cx="12" cy="12" r="3" />
      <path d="M12 5l1-2" />
      <path d="M12 5l-1-2" />
      <path d="M17 7l1.5-1.5" />
      <path d="M7 7L5.5 5.5" />
    </svg>
  );
}

function UsersIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 00-3-3.87" />
      <path d="M16 3.13a4 4 0 010 7.75" />
    </svg>
  );
}

function ShieldIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

function HeartIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0016.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 002 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
  );
}

function BanknotesIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2" y="6" width="20" height="12" rx="2" />
      <circle cx="12" cy="12" r="3" />
      <path d="M6 12h.01M18 12h.01" />
    </svg>
  );
}

function AcademicCapIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
      <path d="M6 12v5c0 1.657 2.686 3 6 3s6-1.343 6-3v-5" />
    </svg>
  );
}

function PiggyBankIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M19 5c-1.5 0-2.8 1.4-3 2-3.5-1.5-11-.3-11 5 0 1.8 0 3 2 4.5V20h4v-2h3v2h4v-4c1-.5 1.7-1 2-2h2v-4h-2c0-1-.5-1.5-1-2" />
      <path d="M2 9.5a1 1 0 100 3" />
      <circle cx="15.5" cy="9.5" r="0.5" fill="currentColor" />
    </svg>
  );
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 13l4 4L19 7" />
    </svg>
  );
}

// ============================================
// Icon mapping helpers
// ============================================

const VALUE_ICONS: Record<string, React.FC<{ className?: string }>> = {
  users: UsersIcon,
  shield: ShieldIcon,
  heart: HeartIcon,
};

const SERVICE_ICONS: Record<string, React.FC<{ className?: string }>> = {
  banknotes: BanknotesIcon,
  "academic-cap": AcademicCapIcon,
  "piggy-bank": PiggyBankIcon,
};

// ============================================
// Page Component
// ============================================

export default function V1Page() {
  const { dict } = useLanguage();

  const services = [
    { ...SERVICES[0], title: dict.services.microfinance },
    { ...SERVICES[1], title: dict.services.livelihood },
    { ...SERVICES[2], title: dict.services.savings },
  ];

  const values = [
    { ...VALUES[0], title: dict.values.community },
    { ...VALUES[1], title: dict.values.integrity },
    { ...VALUES[2], title: dict.values.inclusive },
  ];

  const stats = IMPACT_STATS.map((stat, i) => ({
    ...stat,
    label: [
      dict.impact.families,
      dict.impact.disbursed,
      dict.impact.communities,
      dict.impact.years
    ][i] || stat.label
  }));

  return (
    <>
      <Navbar variant="transparent" activeRoute="/v1" />

      {/* ========== HERO BANNER ========== */}
      <section id="hero" className="relative min-h-[85vh] flex items-center overflow-hidden">
        {/* Background Image */}
        <Image
          src="/images/hero-traditional.png"
          alt="SECDEP community empowerment"
          fill
          className="object-cover"
          priority
          quality={90}
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 gradient-hero opacity-85" />

        {/* Warm overlay for depth */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20" />

        {/* Content */}
        <Container className="relative z-10 py-32 md:py-40">
          <div className="max-w-3xl animate-fade-in-up">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full bg-white/10 backdrop-blur-sm border border-white/20">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse-soft" />
              <span className="text-white/90 text-sm font-medium tracking-wide">
                Est. 1997 • Iloilo City, Philippines
              </span>
            </div>

            {/* Tagline */}
            <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] tracking-tight mb-6">
              {dict.hero.tagline}
            </h1>

            {/* Subtitle */}
            <p className="text-lg md:text-xl text-white/85 leading-relaxed max-w-2xl mb-10">
              {dict.hero.subheadline}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <Button variant="accent" size="lg" href="#mission">
                {dict.hero.cta_primary}
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </Button>
              <Button variant="outline" size="lg" href="#services" className="border-white/40 text-white hover:bg-white/10 hover:text-white hover:border-white/60">
                {dict.hero.cta_secondary}
              </Button>
            </div>
          </div>

          {/* Decorative bottom fade */}
          <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent" />
        </Container>
      </section>

      {/* ========== MISSION & VISION ========== */}
      <section id="mission" className="py-20 md:py-28 bg-white">
        <Container>
          <SectionHeading
            title={dict.mission.title}
            subtitle={dict.mission.subtitle}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {/* Mission Card */}
            <Card variant="elevated" padding="lg" className="animate-slide-in-left">
              <div className="flex items-start gap-5">
                <div className="shrink-0 w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center">
                  <MissionIcon className="w-7 h-7 text-primary" />
                </div>
                <div>
                  <h3 className="font-heading text-xl md:text-2xl font-bold text-neutral-900 mb-3">
                    {dict.mission.our_mission}
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    {MISSION}
                  </p>
                </div>
              </div>
            </Card>

            {/* Vision Card */}
            <Card variant="elevated" padding="lg" className="animate-slide-in-right">
              <div className="flex items-start gap-5">
                <div className="shrink-0 w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center">
                  <VisionIcon className="w-7 h-7 text-accent" />
                </div>
                <div>
                  <h3 className="font-heading text-xl md:text-2xl font-bold text-neutral-900 mb-3">
                    {dict.mission.our_vision}
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    {VISION}
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </Container>
      </section>

      {/* ========== VALUES ========== */}
      <section className="py-20 md:py-28 bg-neutral-50">
        <Container>
          <SectionHeading
            title={dict.values.title}
            subtitle={dict.values.subtitle}
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => {
              const IconComponent = VALUE_ICONS[value.icon] || UsersIcon;
              return (
                <Card
                  key={value.title}
                  variant="gradient"
                  padding="lg"
                  className={`text-center animate-fade-in-up`}
                  hover
                >
                  <div
                    className="mx-auto w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6"
                    style={{ animationDelay: `${index * 150}ms` }}
                  >
                    <IconComponent className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-heading text-xl font-bold text-neutral-900 mb-3">
                    {value.title}
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    {value.description}
                  </p>
                </Card>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ========== CORE SERVICES ========== */}
      <section id="services" className="py-20 md:py-28 bg-white">
        <Container>
          <SectionHeading
            title={dict.services.title}
            subtitle={dict.services.subtitle}
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service) => {
              const IconComponent = SERVICE_ICONS[service.icon] || BanknotesIcon;
              return (
                <Card
                  key={service.title}
                  variant="elevated"
                  padding="lg"
                  hover
                >
                  {/* Icon */}
                  <div className="w-14 h-14 rounded-xl bg-secondary/10 flex items-center justify-center mb-6">
                    <IconComponent className="w-7 h-7 text-secondary" />
                  </div>

                  {/* Title & Description */}
                  <h3 className="font-heading text-xl font-bold text-neutral-900 mb-3">
                    {service.title}
                  </h3>
                  <p className="text-neutral-600 leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Features List */}
                  <ul className="space-y-3">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <div className="shrink-0 w-5 h-5 mt-0.5 rounded-full bg-secondary/10 flex items-center justify-center">
                          <CheckIcon className="w-3 h-3 text-secondary" />
                        </div>
                        <span className="text-neutral-600 text-sm leading-relaxed">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </Card>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ========== HISTORY TIMELINE ========== */}
      <section className="py-20 md:py-28 bg-neutral-50">
        <Container>
          <SectionHeading
            title="Our Journey"
            subtitle="From humble beginnings in Iloilo City to serving thousands of families across the region."
          />

          <div className="relative max-w-4xl mx-auto">
            {/* Vertical Line */}
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-neutral-200 md:-translate-x-px" />

            {TIMELINE_EVENTS.map((event, index) => {
              const isEven = index % 2 === 0;
              return (
                <div
                  key={event.year}
                  className={`relative flex items-start mb-12 last:mb-0 ${
                    isEven
                      ? "md:flex-row"
                      : "md:flex-row-reverse"
                  }`}
                >
                  {/* Year Badge (Mobile: left-aligned; Desktop: centered on line) */}
                  <div className="absolute left-6 md:left-1/2 -translate-x-1/2 z-10">
                    <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center shadow-lg shadow-accent/30 border-4 border-white">
                      <span className="text-[10px] font-heading font-bold text-neutral-900">
                        {event.year.slice(2)}
                      </span>
                    </div>
                  </div>

                  {/* Content Card */}
                  <div
                    className={`ml-20 md:ml-0 md:w-[calc(50%-2rem)] ${
                      isEven
                        ? "md:pr-8 md:text-right"
                        : "md:pl-8 md:text-left md:ml-auto"
                    }`}
                  >
                    <div className="bg-white rounded-2xl p-6 shadow-lg shadow-neutral-900/5 border border-neutral-100 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                      <span className="inline-block px-3 py-1 text-xs font-bold font-heading text-accent bg-accent/10 rounded-full mb-3">
                        {event.year}
                      </span>
                      <h3 className="font-heading text-lg font-bold text-neutral-900 mb-2">
                        {event.title}
                      </h3>
                      <p className="text-neutral-600 text-sm leading-relaxed">
                        {event.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ========== IMPACT STATS STRIP ========== */}
      <section className="py-20 md:py-28 bg-secondary relative overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-1/4 w-64 h-64 rounded-full bg-white blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-accent blur-3xl" />
        </div>

        <Container className="relative z-10">
          <SectionHeading
            title={dict.impact.title}
            subtitle={dict.impact.subtitle}
            variant="light"
          />

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
            {stats.map((stat) => (
              <StatCounter
                key={stat.label}
                value={stat.value}
                suffix={stat.suffix}
                label={stat.label}
                variant="light"
              />
            ))}
          </div>
        </Container>
      </section>

      <Footer />
    </>
  );
}
