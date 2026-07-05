"use client";

import { useState } from "react";
import Image from "next/image";

export default function Gallery({ images, title }) {
  const [active, setActive] = useState(0);

  return (
    <div>
      <div className="relative h-[420px] border border-line">
        <Image
          src={images[active]}
          alt={`${title} — photo ${active + 1}`}
          fill
          sizes="(max-width: 768px) 100vw, 60vw"
          className="object-cover"
          priority
        />
      </div>
      {images.length > 1 && (
        <div className="flex gap-3 mt-3">
          {images.map((src, i) => (
            <button
              key={src}
              onClick={() => setActive(i)}
              className={`relative h-20 w-28 border focus-ring ${
                i === active ? "border-forest" : "border-line opacity-70 hover:opacity-100"
              }`}
              aria-label={`Show photo ${i + 1}`}
            >
              <Image src={src} alt="" fill sizes="112px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}