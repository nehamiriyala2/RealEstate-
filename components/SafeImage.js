"use client";

import Image from "next/image";
import { useState } from "react";

// Tiny warm-grey placeholder shown while an image loads (shared by every image).
export const BLUR =
  "data:image/svg+xml;base64," +
  "PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjUiPjxyZWN0IHdpZHRoPSI4IiBoZWlnaHQ9IjUiIGZpbGw9IiNkOWQyYzgiLz48L3N2Zz4=";

/**
 * next/image with a blur placeholder and a neutral warm-grey fallback if the file is missing.
 * Defaults: quality 90, blur placeholder. Pass `sizes` and a fixed-aspect wrapper when using `fill`.
 */
export default function SafeImage({ alt, className = "", quality = 90, ...props }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return <div role="img" aria-label={alt} className="absolute inset-0 bg-[#d9d2c8]" />;
  }
  return (
    <Image
      alt={alt}
      quality={quality}
      placeholder="blur"
      blurDataURL={BLUR}
      className={className}
      onError={() => setFailed(true)}
      {...props}
    />
  );
}
