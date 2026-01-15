"use client";

interface StatusIndicatorProps {
  status?: "online" | "offline";
  text?: string;
}

export function StatusIndicator({
  status = "online",
  text = "System Online",
}: StatusIndicatorProps) {
  const isOnline = status === "online";

  return (
    <div
      className="
        inline-flex items-center gap-3
        bg-white/95 backdrop-blur-sm
        px-5 py-3
        rounded-full
        shadow-[0_2px_12px_rgba(93,90,109,0.08)]
        font-semibold text-[#8E8A9D]
      "
      role="status"
      aria-live="polite"
    >
      {/* Pulsing dot */}
      <span
        className={`
          w-3 h-3 rounded-full
          ${isOnline ? "bg-[#B5EAD7]" : "bg-[#FF6B6B]"}
          ${isOnline ? "shadow-[0_0_10px_#B5EAD7]" : "shadow-[0_0_10px_#FF6B6B]"}
          animate-pulse-glow
        `}
        aria-hidden="true"
      />

      {/* Status text */}
      <span className="text-sm">{text}</span>
    </div>
  );
}
