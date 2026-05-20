import React from "react";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center" | "right";
  variant?: "default" | "light" | "gradient";
  className?: string;
}

export default function SectionHeading({
  title,
  subtitle,
  align = "center",
  variant = "default",
  className = "",
}: SectionHeadingProps) {
  const alignClasses = {
    left: "text-left",
    center: "text-center mx-auto",
    right: "text-right ml-auto",
  };

  const titleClasses = {
    default: "text-neutral-900",
    light: "text-white",
    gradient: "text-gradient",
  };

  return (
    <div className={`max-w-3xl mb-12 md:mb-16 ${alignClasses[align]} ${className}`}>
      {/* Decorative line */}
      <div
        className={`w-12 h-1 rounded-full mb-4 ${
          align === "center" ? "mx-auto" : align === "right" ? "ml-auto" : ""
        } ${variant === "light" ? "bg-accent" : "bg-primary"}`}
      />

      <h2
        className={`font-heading text-3xl md:text-4xl lg:text-5xl font-bold leading-tight tracking-tight ${titleClasses[variant]}`}
      >
        {title}
      </h2>

      {subtitle && (
        <p
          className={`mt-4 text-lg md:text-xl leading-relaxed ${
            variant === "light" ? "text-white/80" : "text-neutral-500"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
