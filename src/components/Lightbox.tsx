"use client";

import * as Dialog from "@radix-ui/react-dialog";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export interface LightboxImage {
  src: string;
  label: string;
}

interface LightboxProps {
  images: LightboxImage[];
  openIndex: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export default function Lightbox({
  images,
  openIndex,
  onClose,
  onNavigate,
}: LightboxProps) {
  const isOpen = openIndex !== null;
  const current = isOpen ? images[openIndex] : null;

  function goTo(delta: number) {
    if (openIndex === null) return;
    const next = (openIndex + delta + images.length) % images.length;
    onNavigate(next);
  }

  return (
    <Dialog.Root open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[60] bg-primary-dark/90 backdrop-blur-sm data-[state=open]:motion-safe:animate-fade-in" />
        <Dialog.Content
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 focus:outline-none sm:p-10"
          onOpenAutoFocus={(e) => e.preventDefault()}
        >
          <Dialog.Title className="sr-only">
            {current?.label ?? "Photo"}
          </Dialog.Title>
          <Dialog.Description className="sr-only">
            Enlarged view of {current?.label ?? "a photo"} from Proactive
            Recovery Living.
          </Dialog.Description>

          {current && (
            <div className="relative aspect-[4/3] w-full max-w-3xl overflow-hidden rounded-card shadow-card-hover">
              <Image
                src={current.src}
                alt={current.label}
                fill
                sizes="(min-width: 768px) 768px, 100vw"
                className="object-cover"
              />
            </div>
          )}

          <Dialog.Close
            aria-label="Close"
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-bg/90 text-primary shadow-card transition-colors hover:bg-bg sm:right-8 sm:top-8"
          >
            <X size={20} aria-hidden />
          </Dialog.Close>

          {images.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous photo"
                onClick={() => goTo(-1)}
                className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-bg/90 text-primary shadow-card transition-colors hover:bg-bg sm:left-8"
              >
                <ChevronLeft size={20} aria-hidden />
              </button>
              <button
                type="button"
                aria-label="Next photo"
                onClick={() => goTo(1)}
                className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-bg/90 text-primary shadow-card transition-colors hover:bg-bg sm:right-8"
              >
                <ChevronRight size={20} aria-hidden />
              </button>
            </>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
