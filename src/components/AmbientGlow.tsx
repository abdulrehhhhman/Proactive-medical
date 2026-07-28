interface AmbientGlowProps {
  variant?: "warm" | "teal";
  className?: string;
}

export default function AmbientGlow({
  variant = "warm",
  className = "",
}: AmbientGlowProps) {
  const gradient =
    variant === "warm"
      ? "radial-gradient(closest-side, rgba(214,122,76,0.20), rgba(214,122,76,0) 70%)"
      : "radial-gradient(closest-side, rgba(15,74,73,0.16), rgba(15,74,73,0) 70%)";

  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute -z-10 h-[36rem] w-[36rem] rounded-full blur-3xl motion-safe:animate-ambient-pulse ${className}`}
      style={{ background: gradient }}
    />
  );
}
