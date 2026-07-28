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
      className={`group flex flex-col gap-4 rounded-card ${cardBg} p-8 shadow-card transition-all duration-300 ease-premium hover:-translate-y-1 hover:shadow-card-hover motion-reduce:transition-colors motion-reduce:hover:translate-y-0 ${className}`}
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-primary/12 to-accent/12 text-primary transition-colors duration-300 group-hover:from-primary/16 group-hover:to-accent/16">
        <Icon size={22} strokeWidth={1.75} aria-hidden />
      </div>
      <h3 className="font-heading text-lg font-semibold text-primary">
        {title}
      </h3>
      <p className="text-sm leading-relaxed text-text-muted">{description}</p>
    </Wrapper>
  );
}
