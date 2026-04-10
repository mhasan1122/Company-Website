"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ReactNode } from "react";

interface GlowButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
  className?: string;
  external?: boolean;
  type?: "button" | "submit";
  disabled?: boolean;
}

export default function GlowButton({
  children,
  href,
  onClick,
  variant = "primary",
  size = "md",
  className = "",
  external = false,
  type = "button",
  disabled = false,
}: GlowButtonProps) {
  const sizeClasses = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base",
  };

  const variantClasses = {
    primary:
      "bg-accent text-white font-semibold hover:bg-accent/90 hover:shadow-[0_4px_20px_rgba(200,16,46,0.35)] hover:scale-105",
    ghost:
      "border border-gray-300 text-gray-700 hover:border-accent/50 hover:text-accent hover:bg-accent/5 hover:shadow-[0_4px_12px_rgba(200,16,46,0.10)]",
    outline:
      "relative border border-transparent bg-clip-padding text-gray-900 font-semibold",
  };

  const baseClasses = `inline-flex items-center gap-2 rounded-full font-body transition-all duration-300 cursor-pointer ${sizeClasses[size]} ${variantClasses[variant]} ${disabled ? "opacity-50 cursor-not-allowed" : ""} ${className}`;

  const content = (
    <motion.span
      className={`${baseClasses} ${variant === "outline" ? "border-gradient" : ""}`}
      whileHover={disabled ? {} : { scale: variant === "ghost" ? 1.02 : 1.05 }}
      whileTap={disabled ? {} : { scale: 0.97 }}
    >
      {variant === "outline" && (
        <span className="absolute inset-0 rounded-full bg-gradient-to-r from-accent to-violet opacity-0 hover:opacity-10 transition-opacity duration-300" />
      )}
      {children}
    </motion.span>
  );

  if (href) {
    if (external) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer">
          {content}
        </a>
      );
    }
    return <Link href={href}>{content}</Link>;
  }

  return (
    <button onClick={onClick} type={type} disabled={disabled}>
      {content}
    </button>
  );
}
