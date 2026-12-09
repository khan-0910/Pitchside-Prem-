import { lazy, Suspense, useCallback, useEffect, useState } from "react";

import { SiteFooter } from "@/components/layout/SiteFooter";
import { LedBoards } from "@/features/home/LedBoards";
import { PackWalkout } from "@/features/home/PackWalkout";

const Journey = lazy(() => import("@/features/home/Journey"));

export default function Home() {
  // The sections below wait for the walk-out to finish (or a scroll, or eight seconds), so their
  // rendering never competes with the reveal for the same frames.
  const [below, setBelow] = useState(false);
  const settle = useCallback(() => setBelow(true), []);
  useEffect(() => {
    const timer = window.setTimeout(settle, 8000);
    window.addEventListener("scroll", settle, { once: true, passive: true });
    return () => { window.clearTimeout(timer); window.removeEventListener("scroll", settle); };
  }, [settle]);
  return (
    <main>
      <PackWalkout onSettled={settle} />
      <LedBoards />
      <Suspense fallback={<div className="min-h-dvh" />}>
        {below ? <Journey /> : <div className="min-h-dvh" />}
      </Suspense>
      <SiteFooter className="bg-[#0f1512] px-5 py-6 text-white/75 sm:px-[5.5vw]" />
    </main>
  );
}
