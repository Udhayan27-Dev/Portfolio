"use client";

import { useState } from "react";
import { AboutSection } from "@/components/AboutSection";
import { DramaticHero } from "@/components/DramaticHero";
import { BootSplash } from "@/components/BootSplash";

export default function Home() {
  const [bootComplete, setBootComplete] = useState(false);

  return (
    <>
      {!bootComplete && <BootSplash onComplete={() => setBootComplete(true)} />}
      <DramaticHero bootComplete={bootComplete} />
      <AboutSection bootComplete={bootComplete} />
    </>
  );
}
