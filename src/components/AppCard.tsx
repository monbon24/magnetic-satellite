"use client";

import { Card } from "@/components/ui/card";
import Link from "next/link";

interface AppCardProps {
  title: string;
  description: string;
  icon: string;
  href: string;
  accentColor: "pink" | "lavender" | "mint" | "peach" | "rainbow";
  external?: boolean;
}

const accentStyles = {
  pink: {
    border: "border-t-4 border-t-[#FFB5C5]",
    hover: "hover:shadow-[0_20px_40px_rgba(255,181,197,0.3)]",
    glow: "bg-gradient-to-r from-[#FFB5C5] to-[#C9B1FF]",
  },
  lavender: {
    border: "border-t-4 border-t-[#C9B1FF]",
    hover: "hover:shadow-[0_20px_40px_rgba(201,177,255,0.3)]",
    glow: "bg-gradient-to-r from-[#C9B1FF] to-[#B5D8EB]",
  },
  mint: {
    border: "border-t-4 border-t-[#B5EAD7]",
    hover: "hover:shadow-[0_20px_40px_rgba(181,234,215,0.3)]",
    glow: "bg-gradient-to-r from-[#B5EAD7] to-[#B5D8EB]",
  },
  peach: {
    border: "border-t-4 border-t-[#FFDAB9]",
    hover: "hover:shadow-[0_20px_40px_rgba(255,218,185,0.3)]",
    glow: "bg-gradient-to-r from-[#FFDAB9] to-[#FFB5C5]",
  },
  rainbow: {
    border: "border-2 border-transparent bg-clip-padding",
    hover: "hover:shadow-[0_12px_40px_rgba(201,177,255,0.25)]",
    glow: "bg-gradient-to-r from-[#FFB5C5] via-[#C9B1FF] via-[#B5EAD7] to-[#FFDAB9]",
  },
};

export function AppCard({
  title,
  description,
  icon,
  href,
  accentColor,
  external = false,
}: AppCardProps) {
  const styles = accentStyles[accentColor];
  const isRainbow = accentColor === "rainbow";

  const CardContent = (
    <Card
      className={`
        relative overflow-hidden
        flex flex-col items-center justify-center
        min-h-[160px] p-6
        bg-white/95 backdrop-blur-sm
        rounded-3xl
        shadow-[0_4px_20px_rgba(93,90,109,0.08)]
        transition-all duration-300 ease-out
        hover:translate-y-[-8px] hover:scale-[1.02]
        active:translate-y-[-4px] active:scale-[1.01]
        cursor-pointer
        touch-manipulation
        ${styles.border}
        ${styles.hover}
        ${isRainbow ? "border-0" : ""}
      `}
    >
      {/* Rainbow border effect for hub card */}
      {isRainbow && (
        <div
          className={`
            absolute inset-0 rounded-3xl p-[2px]
            ${styles.glow}
            opacity-60 hover:opacity-100
            transition-opacity duration-300
            -z-10
          `}
          style={{
            WebkitMask:
              "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
            WebkitMaskComposite: "xor",
            maskComposite: "exclude",
          }}
        />
      )}

      {/* Icon */}
      <span
        className="text-5xl mb-3 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-[-5deg]"
        role="img"
        aria-label={title}
      >
        {icon}
      </span>

      {/* Title */}
      <h2 className="text-lg font-bold text-[#5D5A6D] text-center mb-1">
        {title}
      </h2>

      {/* Description */}
      <p className="text-sm font-semibold text-[#8E8A9D] text-center">
        {description}
      </p>
    </Card>
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="group block"
        id={title.toLowerCase().replace(/\s+/g, "-")}
      >
        {CardContent}
      </a>
    );
  }

  return (
    <Link
      href={href}
      className="group block"
      id={title.toLowerCase().replace(/\s+/g, "-")}
    >
      {CardContent}
    </Link>
  );
}
