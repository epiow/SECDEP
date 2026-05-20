"use client";

import { useState, useEffect, useRef } from "react";

interface StatCounterProps {
  value: number;
  suffix?: string;
  label: string;
  duration?: number;
  variant?: "default" | "light" | "card";
  className?: string;
}

export default function StatCounter({
  value,
  suffix = "",
  label,
  duration = 2000,
  variant = "default",
  className = "",
}: StatCounterProps) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let startTime: number;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);

      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * value));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [isVisible, value, duration]);

  const variantStyles = {
    default: {
      value: "text-neutral-900",
      label: "text-neutral-500",
    },
    light: {
      value: "text-white",
      label: "text-white/70",
    },
    card: {
      value: "text-primary",
      label: "text-neutral-600",
    },
  };

  const styles = variantStyles[variant];

  return (
    <div
      ref={ref}
      className={`text-center transition-all duration-500 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      } ${className}`}
    >
      <div className={`font-heading text-4xl md:text-5xl lg:text-6xl font-bold ${styles.value}`}>
        {count.toLocaleString()}
        <span className="text-accent">{suffix}</span>
      </div>
      <div className={`mt-2 text-sm md:text-base font-medium uppercase tracking-wider ${styles.label}`}>
        {label}
      </div>
    </div>
  );
}
