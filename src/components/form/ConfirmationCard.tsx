import { CheckCircle2 } from "lucide-react";

export default function ConfirmationCard({ message }: { message: string }) {
  return (
    <div
      data-aos="fade-up"
      className="flex flex-col items-center gap-4 rounded-card bg-surface p-10 text-center shadow-card sm:p-14"
    >
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
        <CheckCircle2 size={28} strokeWidth={1.75} aria-hidden />
      </span>
      <p className="max-w-md text-lg leading-relaxed text-text">{message}</p>
    </div>
  );
}
