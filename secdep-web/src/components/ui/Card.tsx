import React from "react";

type CardVariant = "default" | "glass" | "elevated" | "bordered" | "gradient";

interface CardProps {
  children: React.ReactNode;
  variant?: CardVariant;
  className?: string;
  hover?: boolean;
  padding?: "sm" | "md" | "lg";
}

const variantClasses: Record<CardVariant, string> = {
  default: "bg-white border border-neutral-200",
  glass:
    "bg-white/60 backdrop-blur-xl border border-white/30 shadow-lg",
  elevated:
    "bg-white shadow-xl shadow-neutral-900/5 border border-neutral-100",
  bordered:
    "bg-white border-2 border-neutral-200",
  gradient:
    "bg-gradient-to-br from-primary/5 via-white to-secondary/5 border border-neutral-100 shadow-lg",
};

const paddingClasses = {
  sm: "p-4",
  md: "p-6",
  lg: "p-8",
};

export default function Card({
  children,
  variant = "default",
  className = "",
  hover = true,
  padding = "md",
}: CardProps) {
  return (
    <div
      className={`
        rounded-2xl
        transition-all duration-300 ease-out
        ${hover ? "hover:-translate-y-1 hover:shadow-2xl hover:shadow-neutral-900/10" : ""}
        ${variantClasses[variant]}
        ${paddingClasses[padding]}
        ${className}
      `}
    >
      {children}
    </div>
  );
}
