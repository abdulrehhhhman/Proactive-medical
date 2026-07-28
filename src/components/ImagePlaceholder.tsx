import Image from "next/image";
import { ImageIcon } from "lucide-react";

interface ImagePlaceholderProps {
  label: string;
  src?: string;
  aspect?: string;
  hoverZoom?: boolean;
  className?: string;
  priority?: boolean;
}

export default function ImagePlaceholder({
  label,
  src,
  aspect = "aspect-[4/3]",
  hoverZoom = false,
  className = "",
  priority = false,
}: ImagePlaceholderProps) {
  return (
    <div
      className={`group relative ${aspect} overflow-hidden rounded-card bg-gradient-to-br from-surface via-bg to-primary/10 ${className}`}
    >
      {src ? (
        <Image
          src={src}
          alt={label}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 33vw, 100vw"
          className={`object-cover transition-transform duration-500 ease-out ${
            hoverZoom ? "group-hover:scale-105" : ""
          }`}
        />
      ) : (
        <div
          className={`flex h-full w-full flex-col items-center justify-center gap-2 text-primary/40 transition-transform duration-500 ease-out ${
            hoverZoom ? "group-hover:scale-105" : ""
          }`}
        >
          <ImageIcon size={28} strokeWidth={1.5} aria-hidden />
          <span className="px-4 text-center text-xs font-medium uppercase tracking-wide text-text-muted">
            {label}
          </span>
        </div>
      )}
    </div>
  );
}
