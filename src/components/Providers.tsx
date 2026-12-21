"use client";

import { useSmoothScroll } from "@/lib/smoothScroll";
import { ScrollAudio } from "@/components/ui/ScrollAudio";

export function Providers({ children }: { children: React.ReactNode }) {
  useSmoothScroll();
  return (
    <>
      <ScrollAudio />
      {children}
    </>
  );
}
