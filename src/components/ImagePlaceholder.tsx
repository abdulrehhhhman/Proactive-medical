import Image from "next/image";
import { Expand, ImageIcon } from "lucide-react";

interface ImagePlaceholderProps {
  label: string;
  src?: string;
  aspect?: string;
  hoverZoom?: boolean;
  className?: string;
  priority?: boolean;
  onClick?: () => void;
}

export default function ImagePlaceholder({
  label,
  src,
  aspect = "aspect-[4/3]",
  hoverZoom = false,
  className = "",
  priority = false,
  onClick,
}: ImagePlaceholderProps) {
  const Wrapper = onClick ? "button" : "div";

  return (
    <Wrapper
      type={onClick ? "button" : undefined}
      onClick={onClick}
      aria-label={onClick ? `View ${label} larger` : undefined}
      className={`group relative block w-full ${aspect} overflow-hidden rounded-card bg-gradient-to-br from-surface via-bg to-primary/10 ${
        onClick ? "cursor-zoom-in focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent" : ""
      } ${className}`}
    >
      {src ? (
        <Image
          src={src}
          alt={label}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 33vw, 100vw"
          className={`object-cover transition-transform duration-700 ease-premium motion-reduce:transition-none ${
            hoverZoom ? "group-hover:scale-105" : ""
          }`}
        />
      ) : (
        <div
          className={`flex h-full w-full flex-col items-center justify-center gap-2 text-primary/40 transition-transform duration-700 ease-premium motion-reduce:transition-none ${
            hoverZoom ? "group-hover:scale-105" : ""
          }`}
        >
          <ImageIcon size={28} strokeWidth={1.5} aria-hidden />
          <span className="px-4 text-center text-xs font-medium uppercase tracking-wide text-text-muted">
            {label}
          </span>
        </div>
      )}
      {onClick && (
        <span className="absolute inset-0 flex items-center justify-center bg-primary/0 opacity-0 transition-all duration-300 group-hover:bg-primary/20 group-hover:opacity-100">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-bg/90 text-primary shadow-card">
            <Expand size={18} strokeWidth={1.75} aria-hidden />
          </span>
        </span>
      )}
    </Wrapper>
  );
}
