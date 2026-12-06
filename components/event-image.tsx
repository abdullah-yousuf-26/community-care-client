"use client";

import { useState } from "react";

export default function EventImage({ src }: { src: string }) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  if (failedSrc === src) {
    return (
      <div className="grid h-full place-items-center px-4 text-sm text-base-content/70">
        Image unavailable
      </div>
    );
  }


  return <img src={src} alt="" referrerPolicy="no-referrer" onError={() => setFailedSrc(src)} className="h-full w-full object-cover" />;
}
