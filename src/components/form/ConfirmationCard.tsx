import { CheckCircle2 } from "lucide-react";
import AmbientGlow from "@/components/AmbientGlow";

export default function ConfirmationCard({ message }: { message: string }) {
  return (
    <div className="relative">
      <AmbientGlow variant="warm" className="left-1/2 top-0 -translate-x-1/2 -translate-y-1/3" />
      <div
        data-aos="fade-up"
        className="relative flex flex-col items-center gap-4 rounded-card bg-surface p-10 text-center shadow-card sm:p-14"
      >
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-primary/14 to-accent/14 text-primary">
          <CheckCircle2 size={28} strokeWidth={1.75} aria-hidden />
        </span>
        <p className="max-w-md text-lg leading-relaxed text-text">{message}</p>
      </div>
    </div>
  );
}
