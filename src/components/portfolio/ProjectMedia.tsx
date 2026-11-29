"use client";

import { useState } from "react";
import Image from "next/image";
import type { ProjectMedia as Media } from "@/data/portfolio";

type Props = {
  media: Media;
  alt: string;
};

export default function ProjectMedia({ media, alt }: Props) {
  const [loaded, setLoaded] = useState(false);

  if (media.type === "video") {
    // The poster is preloaded (see usePreloadPreviews), so the frame is
    // visible immediately and the video starts playing over it once buffered.
    return (
      <video
        src={media.src}
        poster={media.poster}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        aria-label={alt}
        className="absolute inset-0 h-full w-full object-cover"
      />
    );
  }

  return (
    <>
      {!loaded && <div className="absolute inset-0 animate-pulse bg-zinc-200 dark:bg-zinc-700" />}
      <Image
        src={media.src}
        alt={alt}
        fill
        priority
        sizes="(max-width: 640px) 100vw, 512px"
        onLoad={() => setLoaded(true)}
        style={{ objectPosition: media.position ?? "center" }}
        className={`object-cover transition-opacity duration-200 ${loaded ? "opacity-100" : "opacity-0"}`}
      />
    </>
  );
}
