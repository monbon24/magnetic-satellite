"use client";

export function FloatingShapes() {
  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden -z-10"
      aria-hidden="true"
    >
      {/* Background gradient blobs */}
      <div
        className="
          absolute -top-[100px] -right-[100px]
          w-[300px] h-[300px]
          rounded-full opacity-30
          bg-gradient-to-br from-[#FFB5C5] to-[#C9B1FF]
          animate-float
        "
        style={{ animationDelay: "0s" }}
      />

      <div
        className="
          absolute -bottom-[50px] -left-[50px]
          w-[200px] h-[200px]
          rounded-full opacity-30
          bg-gradient-to-br from-[#B5EAD7] to-[#B5D8EB]
          animate-float
        "
        style={{ animationDelay: "-5s" }}
      />

      <div
        className="
          absolute top-1/2 left-[10%]
          w-[150px] h-[150px]
          rounded-full opacity-30
          bg-gradient-to-br from-[#FFDAB9] to-[#FFB5C5]
          animate-float
        "
        style={{ animationDelay: "-10s" }}
      />

      {/* Subtle gradient overlay */}
      <div
        className="
          absolute inset-0
          bg-[radial-gradient(circle_at_20%_20%,rgba(255,181,197,0.15)_0%,transparent_25%),radial-gradient(circle_at_80%_80%,rgba(201,177,255,0.15)_0%,transparent_25%),radial-gradient(circle_at_80%_20%,rgba(181,234,215,0.1)_0%,transparent_20%),radial-gradient(circle_at_20%_80%,rgba(255,218,185,0.1)_0%,transparent_20%)]
        "
      />
    </div>
  );
}
