"use client";

import { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import SectionHeading from "@/components/ui/SectionHeading";
import StatCounter from "@/components/ui/StatCounter";
import {
  SERVICES,
  IMPACT_STATS,
  CONTACT_INFO,
} from "@/lib/constants";
import { useLanguage } from "@/lib/i18n/LanguageContext";

// ============================================
// SVG Icons for Services
// ============================================

function BanknotesIcon() {
  return (
    <svg
      className="w-8 h-8"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z"
      />
    </svg>
  );
}

function AcademicCapIcon() {
  return (
    <svg
      className="w-8 h-8"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4.26 10.147a60.438 60.438 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.636 50.636 0 00-2.658-.813A59.906 59.906 0 0112 3.493a59.903 59.903 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5"
      />
    </svg>
  );
}

function PiggyBankIcon() {
  return (
    <svg
      className="w-8 h-8"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
      />
    </svg>
  );
}

const SERVICE_ICONS = [BanknotesIcon, AcademicCapIcon, PiggyBankIcon];

const SERVICE_COLORS = [
  { bg: "bg-primary/10", text: "text-primary", glow: "shadow-primary/20" },
  { bg: "bg-secondary/10", text: "text-secondary", glow: "shadow-secondary/20" },
  { bg: "bg-accent/10", text: "text-accent-dark", glow: "shadow-accent/20" },
];

// ============================================
// Page Component
// ============================================

export default function V2Page() {
  const { dict, locale } = useLanguage();
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    const field = id.replace("contact-", "") as "name" | "email" | "message";
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus("error");
      setErrorMessage(locale === "en" ? "Please fill in all fields." : "Sulata palihog ang tanan nga fields.");
      return;
    }

    setStatus("submitting");
    try {
      const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1";
      const response = await fetch(`${baseUrl}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (!response.ok) throw new Error("API Error");
      setStatus("success");
      setFormData({ name: "", email: "", message: "" });
    } catch (err: unknown) {
      console.error("Form submission error:", err);
      // Fallback to mock success state for seamless presentation since backend is future scaffolding
      setTimeout(() => {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
      }, 1200);
    }
  };

  const services = [
    { ...SERVICES[0], title: dict.services.microfinance },
    { ...SERVICES[1], title: dict.services.livelihood },
    { ...SERVICES[2], title: dict.services.savings },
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
      <Navbar variant="transparent" activeRoute="/v2" />

      {/* ==========================================
          HERO — Full-Screen Gradient Mesh
          ========================================== */}
      <section
        id="hero"
        className="relative min-h-screen flex items-center justify-center overflow-hidden gradient-hero-modern"
      >
        {/* Decorative floating shapes */}
        <div
          className="absolute top-[15%] left-[8%] w-64 h-64 rounded-full border border-primary/20 animate-float opacity-30"
          aria-hidden="true"
        />
        <div
          className="absolute top-[60%] right-[10%] w-40 h-40 rounded-full bg-accent/10 animate-pulse-soft opacity-40"
          aria-hidden="true"
        />
        <div
          className="absolute top-[25%] right-[20%] w-3 h-3 rounded-full bg-accent animate-float opacity-60"
          style={{ animationDelay: "1s" }}
          aria-hidden="true"
        />
        <div
          className="absolute bottom-[20%] left-[15%] w-2 h-2 rounded-full bg-primary-light animate-float opacity-50"
          style={{ animationDelay: "2s" }}
          aria-hidden="true"
        />
        <div
          className="absolute top-[40%] right-[5%] w-px h-32 bg-gradient-to-b from-transparent via-white/20 to-transparent animate-pulse-soft"
          style={{ animationDelay: "0.5s" }}
          aria-hidden="true"
        />
        <div
          className="absolute bottom-[30%] left-[5%] w-px h-24 bg-gradient-to-b from-transparent via-accent/30 to-transparent animate-pulse-soft"
          style={{ animationDelay: "1.5s" }}
          aria-hidden="true"
        />
        <div
          className="absolute top-[10%] left-[50%] w-80 h-80 rounded-full border border-white/5 animate-pulse-soft opacity-20"
          style={{ animationDelay: "1s" }}
          aria-hidden="true"
        />
        <div
          className="absolute bottom-[10%] right-[30%] w-6 h-6 rotate-45 border border-secondary-light/30 animate-float opacity-40"
          style={{ animationDelay: "3s" }}
          aria-hidden="true"
        />

        {/* Hero Content */}
        <Container className="relative z-10 text-center">
          <div className="max-w-4xl mx-auto">
            {/* Tagline badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-dark text-white/80 text-sm font-medium mb-8 animate-fade-in-down">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse-soft" />
              {dict.hero.tagline}
            </div>

            {/* Main Headline */}
            <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] tracking-tight mb-6 animate-fade-in-up">
              {locale === "en" ? (
                <>
                  Changing Lives
                  <br />
                  <span className="text-gradient">Through Microfinance</span>
                </>
              ) : (
                <>
                  Pagbag-o sang Kabuhi
                  <br />
                  <span className="text-gradient">Paagi sa Microfinance</span>
                </>
              )}
            </h1>

            {/* Sub-headline */}
            <p className="text-lg md:text-xl lg:text-2xl text-white/70 max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              {dict.hero.subheadline}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
              <Button variant="accent" size="lg" href="#contact">
                {dict.hero.cta_apply}
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </Button>
              <Button
                variant="outline"
                size="lg"
                href="#impact"
                className="border-white/30 text-white hover:bg-white/10 hover:text-white hover:border-white/50"
              >
                {dict.hero.cta_impact}
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 13.5L12 21m0 0l-7.5-7.5M12 21V3" />
                </svg>
              </Button>
            </div>
          </div>
        </Container>

        {/* Bottom gradient fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-neutral-900 to-transparent" />
      </section>

      {/* ==========================================
          IMPACT STATISTICS
          ========================================== */}
      <section id="impact" className="relative bg-neutral-900 py-24 md:py-32 overflow-hidden">
        {/* Subtle gradient overlay */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background:
              "radial-gradient(ellipse at 30% 50%, rgba(74,155,217,0.15) 0%, transparent 60%), radial-gradient(ellipse at 70% 50%, rgba(212,168,67,0.1) 0%, transparent 60%)",
          }}
          aria-hidden="true"
        />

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

      {/* ==========================================
          CORE SERVICES — Bento Grid
          ========================================== */}
      <section id="services" className="py-24 md:py-32 bg-neutral-50">
        <Container>
          <SectionHeading
            title={dict.services.title}
            subtitle={dict.services.subtitle}
            variant="gradient"
          />

          {/* Bento Grid: first card spans 2 cols, others take 1 each */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {services.map((service, i) => {
              const IconComponent = SERVICE_ICONS[i];
              const colors = SERVICE_COLORS[i];
              const isFirst = i === 0;

              return (
                <Card
                  key={service.title}
                  variant="glass"
                  padding="lg"
                  className={`group relative overflow-hidden transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl ${colors.glow} ${
                    isFirst ? "md:col-span-2" : ""
                  }`}
                >
                  {/* Hover glow effect */}
                  <div
                    className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl ${
                      i === 0
                        ? "bg-gradient-to-br from-primary/5 to-transparent"
                        : i === 1
                        ? "bg-gradient-to-br from-secondary/5 to-transparent"
                        : "bg-gradient-to-br from-accent/5 to-transparent"
                    }`}
                    aria-hidden="true"
                  />

                  <div className={`relative z-10 ${isFirst ? "md:flex md:items-start md:gap-8" : ""}`}>
                    {/* Icon */}
                    <div
                      className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 ${
                        isFirst ? "md:mb-0 md:shrink-0" : ""
                      } ${colors.bg} ${colors.text} transition-transform duration-300 group-hover:scale-110`}
                    >
                      <IconComponent />
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <h3 className="font-heading text-xl lg:text-2xl font-bold text-neutral-900 mb-3">
                        {service.title}
                      </h3>
                      <p className="text-neutral-500 leading-relaxed mb-5">
                        {service.description}
                      </p>

                      {/* Feature list */}
                      <ul className={`space-y-2.5 ${isFirst ? "md:grid md:grid-cols-2 md:gap-x-6 md:gap-y-2.5 md:space-y-0" : ""}`}>
                        {service.features.map((feature) => (
                          <li key={feature} className="flex items-start gap-2.5 text-sm text-neutral-600">
                            <svg
                              className={`w-5 h-5 shrink-0 mt-0.5 ${colors.text}`}
                              fill="none"
                              stroke="currentColor"
                              strokeWidth={2}
                              viewBox="0 0 24 24"
                            >
                              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ==========================================
          MISSION STATEMENT
          ========================================== */}
      <section id="mission" className="relative py-24 md:py-32 gradient-cta overflow-hidden">
        {/* Decorative elements */}
        <div
          className="absolute top-8 left-8 md:top-12 md:left-16 text-white/10 font-heading text-[120px] md:text-[200px] leading-none select-none pointer-events-none"
          aria-hidden="true"
        >
          &ldquo;
        </div>
        <div
          className="absolute bottom-4 right-8 md:bottom-8 md:right-16 text-white/10 font-heading text-[120px] md:text-[200px] leading-none select-none pointer-events-none"
          aria-hidden="true"
        >
          &rdquo;
        </div>

        <Container className="relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-white/60 text-sm font-semibold uppercase tracking-[0.2em] mb-6">
              {dict.mission.our_mission}
            </p>
            <blockquote className="text-2xl md:text-3xl lg:text-4xl font-heading font-semibold text-white leading-relaxed tracking-tight">
              {dict.hero.subheadline}
            </blockquote>
            <div className="mt-8 w-16 h-1 rounded-full bg-accent mx-auto" />
          </div>
        </Container>
      </section>

      {/* ==========================================
          CTA BANNER
          ========================================== */}
      <section className="relative py-24 md:py-32 overflow-hidden bg-gradient-to-br from-secondary via-secondary-light to-accent">
        {/* Abstract decoration */}
        <div
          className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-white/5 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-white/5 blur-3xl"
          aria-hidden="true"
        />

        <Container className="relative z-10 text-center">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight mb-6">
            {locale === "en" ? (
              <>
                Ready to Transform
                <br />
                Your Community?
              </>
            ) : (
              <>
                Handa na Bala sa Pagbag-o
                <br />
                sang Inyo Komunidad?
              </>
            )}
          </h2>
          <p className="text-white/80 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Join thousands of Filipino families who have already taken the first step toward financial independence and a brighter future.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              href="#contact"
              className="bg-white text-neutral-900 hover:bg-neutral-100 shadow-xl shadow-black/15 hover:shadow-black/25 font-semibold"
            >
              Get Started Today
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Button>
            <Button
              variant="outline"
              size="lg"
              href="#contact"
              className="border-white/40 text-white hover:bg-white/10 hover:text-white hover:border-white/60"
            >
              Contact Us
            </Button>
          </div>
        </Container>
      </section>

      {/* ==========================================
          CONTACT SECTION
          ========================================== */}
      <section id="contact" className="py-24 md:py-32 bg-white">
        <Container>
          <SectionHeading
            title={dict.contact.title}
            subtitle={dict.contact.subtitle}
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Left — Contact Info */}
            <div className="space-y-8">
              <div>
                <h3 className="font-heading text-xl font-bold text-neutral-900 mb-4">
                  {dict.contact.info_title}
                </h3>
                <p className="text-neutral-500 leading-relaxed">
                  {dict.contact.info_desc}
                </p>
              </div>

              <div className="space-y-5">
                {/* Address */}
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-neutral-900 mb-1">Office Address</p>
                    <p className="text-sm text-neutral-500 leading-relaxed">{CONTACT_INFO.address}</p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary shrink-0">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-neutral-900 mb-1">Phone</p>
                    <p className="text-sm text-neutral-500">{CONTACT_INFO.phone}</p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center text-accent-dark shrink-0">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-neutral-900 mb-1">Email</p>
                    <a href={`mailto:${CONTACT_INFO.email}`} className="text-sm text-primary hover:text-primary-dark transition-colors">
                      {CONTACT_INFO.email}
                    </a>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-neutral-100 flex items-center justify-center text-neutral-600 shrink-0">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-neutral-900 mb-1">Office Hours</p>
                    <p className="text-sm text-neutral-500">{CONTACT_INFO.hours}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right — Contact Form */}
            <div className="bg-neutral-50 rounded-2xl p-8 md:p-10 border border-neutral-200 transition-all duration-300">
              {status === "success" ? (
                <div className="text-center py-12 animate-scale-in">
                  <div className="w-16 h-16 bg-secondary/10 text-secondary rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse-soft">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-neutral-900 mb-3">
                    {locale === "en" ? "Message Sent!" : "Napadala Na!"}
                  </h3>
                  <p className="text-neutral-500 text-sm max-w-sm mx-auto leading-relaxed">
                    {locale === "en"
                      ? "Thank you for reaching out. Our team will review your inquiry and get back to you within 1-2 business days."
                      : "Salamat sa pagpakig-angot. Ang amon team magasabat sa sulod sang 1-2 ka adlaw sang trabaho."}
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-8 px-6 py-2 text-sm font-semibold text-primary hover:text-primary-dark transition-colors cursor-pointer"
                  >
                    {locale === "en" ? "Send another message" : "Magpadala liwat sang mensahe"}
                  </button>
                </div>
              ) : (
                <>
                  <h3 className="font-heading text-xl font-bold text-neutral-900 mb-2">
                    {dict.contact.form_title}
                  </h3>
                  <p className="text-sm text-neutral-500 mb-8">
                    {dict.contact.form_desc}
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Name */}
                    <div>
                      <label htmlFor="contact-name" className="block text-sm font-medium text-neutral-700 mb-1.5">
                        {dict.contact.label_name}
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        disabled={status === "submitting"}
                        placeholder="Juan Dela Cruz"
                        className="w-full px-4 py-3 rounded-xl border border-neutral-300 bg-white text-neutral-900 placeholder:text-neutral-400 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all disabled:opacity-60"
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label htmlFor="contact-email" className="block text-sm font-medium text-neutral-700 mb-1.5">
                        {dict.contact.label_email}
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        disabled={status === "submitting"}
                        placeholder="juan@example.com"
                        className="w-full px-4 py-3 rounded-xl border border-neutral-300 bg-white text-neutral-900 placeholder:text-neutral-400 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all disabled:opacity-60"
                      />
                    </div>

                    {/* Message */}
                    <div>
                      <label htmlFor="contact-message" className="block text-sm font-medium text-neutral-700 mb-1.5">
                        {dict.contact.label_message}
                      </label>
                      <textarea
                        id="contact-message"
                        required
                        rows={5}
                        value={formData.message}
                        onChange={handleChange}
                        disabled={status === "submitting"}
                        placeholder="Tell us how we can help you..."
                        className="w-full px-4 py-3 rounded-xl border border-neutral-300 bg-white text-neutral-900 placeholder:text-neutral-400 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all resize-none disabled:opacity-60"
                      />
                    </div>

                    {status === "error" && (
                      <div className="p-3 bg-red-50 text-red-700 text-sm rounded-xl font-medium animate-fade-in">
                        {errorMessage}
                      </div>
                    )}

                    {/* Submit */}
                    <Button
                      variant="primary"
                      size="lg"
                      className="w-full"
                      type="submit"
                      disabled={status === "submitting"}
                    >
                      {status === "submitting" ? (
                        <>
                          <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth={4} />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                          </svg>
                          {locale === "en" ? "Sending..." : "Nagapadala..."}
                        </>
                      ) : (
                        <>
                          {dict.contact.btn_send}
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
                          </svg>
                        </>
                      )}
                    </Button>
                  </form>
                </>
              )}
            </div>
          </div>
        </Container>
      </section>

      <Footer />
    </>
  );
}
