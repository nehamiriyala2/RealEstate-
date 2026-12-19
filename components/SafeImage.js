"use client";

import Image from "next/image";
import { useState } from "react";

/** next/image that falls back to a neutral warm-grey block if the file is missing, never a broken icon. */
export default function SafeImage({ alt, className = "", quality = 85, ...props }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return <div role="img" aria-label={alt} className="absolute inset-0 bg-[#d9d2c8]" />;
  }
  return <Image alt={alt} quality={quality} className={className} onError={() => setFailed(true)} {...props} />;
}
