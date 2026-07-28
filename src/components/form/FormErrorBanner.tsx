import { AlertCircle } from "lucide-react";

export default function FormErrorBanner({ message }: { message: string }) {
  return (
    <div
      role="alert"
      className="flex items-start gap-2 rounded-card bg-accent/10 px-4 py-3 text-sm text-accent-dark motion-safe:animate-fade-in"
    >
      <AlertCircle size={16} className="mt-0.5 shrink-0" aria-hidden />
      {message}
    </div>
  );
}
