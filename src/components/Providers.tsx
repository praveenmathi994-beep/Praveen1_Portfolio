"use client";

import { useSmoothScroll } from "@/lib/smoothScroll";

export function Providers({ children }: { children: React.ReactNode }) {
  useSmoothScroll();
  return children;
}
