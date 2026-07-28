"use client";

import { useState } from "react";
import ImagePlaceholder from "@/components/ImagePlaceholder";
import Lightbox from "@/components/Lightbox";

interface GalleryItem {
  label: string;
  span: string;
  aspect: string;
  src: string;
}

export default function PhotoGallery({ items }: { items: GalleryItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <>
      <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 md:grid-rows-2">
        {items.map((item, i) => (
          <div
            key={item.label}
            data-aos="fade-up"
            data-aos-delay={i * 80}
            className={item.span}
          >
            <ImagePlaceholder
              label={item.label}
              src={item.src}
              aspect={item.aspect}
              hoverZoom
              className="h-full"
              onClick={() => setOpenIndex(i)}
            />
          </div>
        ))}
      </div>

      <Lightbox
        images={items}
        openIndex={openIndex}
        onClose={() => setOpenIndex(null)}
        onNavigate={setOpenIndex}
      />
    </>
  );
}
