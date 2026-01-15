"use client";

import { Card } from "@/components/ui/card";

interface HubCardProps {
  title: string;
  description: string;
  icon: string;
  href: string;
}

export function HubCard({ title, description, icon, href }: HubCardProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group block w-full"
      id={title.toLowerCase().replace(/\s+/g, "-")}
    >
      <Card
        className="
          relative overflow-hidden
          flex items-center gap-4
          min-h-[72px] p-4 sm:p-5
          bg-gradient-to-br from-white/95 via-[#FFF5FA]/95 to-[#F5F0FF]/95
          backdrop-blur-sm
          rounded-2xl
          shadow-[0_4px_20px_rgba(93,90,109,0.08)]
          transition-all duration-300 ease-out
          hover:translate-y-[-4px] hover:scale-[1.01]
          hover:shadow-[0_12px_40px_rgba(201,177,255,0.25)]
          active:translate-y-[-2px] active:scale-[1.005]
          cursor-pointer
          touch-manipulation
          border-0
        "
      >
        {/* Rainbow gradient border */}
        <div
          className="
            absolute inset-0 rounded-2xl p-[2px]
            bg-gradient-to-r from-[#FFB5C5] via-[#C9B1FF] via-50% via-[#B5EAD7] to-[#FFDAB9]
            opacity-60 group-hover:opacity-100
            transition-opacity duration-300
            pointer-events-none
          "
          style={{
            WebkitMask:
              "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
            WebkitMaskComposite: "xor",
            maskComposite: "exclude",
          }}
        />

        {/* Glow effect on hover */}
        <div
          className="
            absolute inset-0
            bg-radial-gradient from-[#C9B1FF]/15 to-transparent
            opacity-0 group-hover:opacity-100
            transition-opacity duration-300
            pointer-events-none
          "
        />

        {/* Icon */}
        <span
          className="text-4xl sm:text-5xl flex-shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-[-5deg] relative z-10"
          role="img"
          aria-label={title}
        >
          {icon}
        </span>

        {/* Content */}
        <div className="flex-1 min-w-0 relative z-10">
          <h2 className="text-base sm:text-lg font-bold text-[#5D5A6D] truncate">
            {title}
          </h2>
          <p className="text-xs sm:text-sm font-semibold text-[#8E8A9D] truncate">
            {description}
          </p>
        </div>

        {/* Arrow */}
        <span className="text-xl sm:text-2xl font-bold text-[#C9B1FF] transition-transform duration-300 group-hover:translate-x-1 relative z-10">
          →
        </span>
      </Card>
    </a>
  );
}
