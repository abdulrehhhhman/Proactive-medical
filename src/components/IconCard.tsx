import type { ElementType } from "react";
import type { LucideIcon } from "lucide-react";

interface IconCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  tone?: "onBg" | "onSurface";
  href?: string;
  className?: string;
}

export default function IconCard({
  icon: Icon,
  title,
  description,
  tone = "onBg",
  href,
  className = "",
}: IconCardProps) {
  const cardBg = tone === "onSurface" ? "bg-bg" : "bg-surface";
  const Wrapper = (href ? "a" : "div") as ElementType;
  const wrapperProps = href ? { href } : {};

  return (
    <Wrapper
      {...wrapperProps}
      className={`flex flex-col gap-4 rounded-card ${cardBg} p-8 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover ${className}`}
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
        <Icon size={22} strokeWidth={1.75} aria-hidden />
      </div>
      <h3 className="font-heading text-lg font-semibold text-primary">
        {title}
      </h3>
      <p className="text-sm leading-relaxed text-text-muted">{description}</p>
    </Wrapper>
  );
}
