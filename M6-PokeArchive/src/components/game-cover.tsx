"use client";
import Image from "next/image";
import { useState } from "react";
const fallback = "/cover-placeholder.svg";
export function GameCover({ src, title }: { src?: string; title: string }) {
  const [failed, setFailed] = useState<string>();
  const image = !src || src === failed ? fallback : src;
  return (
    <Image
      src={image}
      alt={
        image === fallback
          ? "Poké Ball — artwork unavailable"
          : title + " cover art"
      }
      width={560}
      height={300}
      unoptimized
      className="w-full rounded-xl aspect-[28/15] object-contain bg-slate-50"
      onError={image === fallback ? undefined : () => setFailed(src)}
    />
  );
}
