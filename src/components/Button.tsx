import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "outline";

const variantStyles: Record<Variant, string> = {
  primary:
    "bg-accent text-on-primary hover:bg-accent-dark shadow-card hover:shadow-glow-accent",
  secondary:
    "bg-primary text-on-primary hover:bg-primary-dark shadow-card hover:shadow-glow-primary",
  outline:
    "bg-transparent text-primary border border-primary/25 hover:border-primary/50 hover:bg-primary/5",
};

const baseStyles =
  "inline-flex items-center justify-center gap-2 rounded-button px-6 py-3 text-sm font-semibold tracking-wide transition-all duration-300 ease-premium hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] motion-reduce:transition-colors motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:pointer-events-none disabled:opacity-50 disabled:hover:translate-y-0 disabled:hover:shadow-card";

interface CommonProps {
  variant?: Variant;
  className?: string;
  children: ReactNode;
}

interface ButtonAsButton
  extends CommonProps,
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> {
  href?: undefined;
}

interface ButtonAsLink extends CommonProps {
  href: string;
}

type ButtonProps = ButtonAsButton | ButtonAsLink;

export default function Button({
  variant = "primary",
  className = "",
  children,
  ...props
}: ButtonProps) {
  const classes = `${baseStyles} ${variantStyles[variant]} ${className}`;

  if ("href" in props && props.href) {
    return (
      <Link href={props.href} className={classes}>
        {children}
      </Link>
    );
  }

  const buttonProps = props as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
