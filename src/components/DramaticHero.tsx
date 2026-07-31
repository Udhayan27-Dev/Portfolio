"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { getStaggerContainer, getFadeUpVariant } from "@/lib/motion";
import { Typewriter } from "./Typewriter";

export function DramaticHero({ bootComplete = true }: { bootComplete?: boolean }) {
  const [mounted, setMounted] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  useEffect(() => {
    setMounted(true);
  }, []);

  const stagger = getStaggerContainer(0.08, 0.2); // slight delay after boot
  const fadeUp = getFadeUpVariant(shouldReduceMotion || false, 16, 0.6);

  return (
    <section className="relative w-full h-screen overflow-hidden bg-[#16181C] flex items-center justify-center">
      
      {/* Scanline Overlay */}
      <div 
        className="absolute inset-0 pointer-events-none z-20 mix-blend-overlay opacity-30"
        style={{
          backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 1px, #000 1px, #000 2px)",
          backgroundSize: "100% 2px"
        }}
      />
      
      {/* Overlay Text Content */}
      <div className="absolute inset-0 flex flex-col justify-center items-start px-6 md:px-24 z-30 pointer-events-none">
        <motion.div 
          variants={stagger}
          initial="hidden"
          animate={bootComplete ? "visible" : "hidden"}
          className="max-w-4xl pointer-events-auto" 
        >
          <motion.div variants={fadeUp} className="font-mono text-accent-primary mb-6 flex items-center gap-2 text-sm uppercase tracking-widest">
            <span className="w-8 h-[1px] bg-accent-primary"></span>
            Systems Programmer & OS Virtualization Engineer
          </motion.div>
          
          <motion.h1 variants={fadeUp} className="text-6xl md:text-8xl lg:text-9xl font-black leading-none mb-6 tracking-tighter text-warm-white">
            <span className="block text-2xl md:text-3xl lg:text-4xl text-warm-white/60 mb-2 md:mb-4 font-mono font-medium tracking-tight">Hello, this is</span>
            UDHAYAN K<span className="text-accent-primary">.</span>
          </motion.h1>
          
          <motion.p variants={fadeUp} className="text-lg md:text-xl text-warm-white/80 max-w-2xl leading-relaxed mb-12 font-mono border-l-2 border-accent-secondary pl-6 py-2 bg-gradient-to-r from-accent-secondary/10 to-transparent">
            Hi, I'm Udhayan. I am a passionate Rustacean. I learn by building — crafting bare-metal systems in Rust, from the ground up.
          </motion.p>
          
          <motion.div variants={fadeUp} className="flex gap-4">
            <a 
              href="/Udhayan_resume.docx" 
              download="Udhayan_resume.docx"
              className="inline-flex items-center justify-center px-8 py-4 bg-accent-primary text-warm-white font-mono font-bold tracking-widest uppercase text-sm hover:bg-accent-primary/90 transition-colors shadow-[0_0_20px_rgba(206,66,43,0.4)]"
            >
              Download Resume
            </a>
          </motion.div>
        </motion.div>
      </div>



      {/* Mascot */}
      <div className="absolute inset-0 flex items-center justify-end z-10 w-full h-full overflow-hidden pointer-events-none">
        {mounted && (
          <motion.div 
            className="w-[120vmin] h-[120vmin] max-w-[1200px] max-h-[1200px] relative origin-center drop-shadow-[0_0_60px_rgba(255,0,0,0.2)] opacity-50 translate-x-1/4 md:translate-x-[20%]"
          >
            <Image 
              src="/ferris-final.png" 
              alt="Ferris the Rust Crab Doodle (Rustic Red with Lightning)" 
              fill
              className="object-contain mix-blend-screen" 
              priority
            />
          </motion.div>
        )}
      </div>

      {/* Massive Typography - Diagonal Layout */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden flex flex-col justify-between py-16 md:py-24 px-8 md:px-32 select-none opacity-40 mix-blend-screen">
        <h1 className="text-[15vw] md:text-[12vw] font-black uppercase tracking-tighter text-warm-white/10 leading-none self-start">
          BUILD
        </h1>
        <h1 className="text-[15vw] md:text-[12vw] font-black uppercase tracking-tighter text-warm-white/10 leading-none self-center">
          DECODE
        </h1>
        <h1 className="text-[15vw] md:text-[12vw] font-black uppercase tracking-tighter text-warm-white/10 leading-none self-end">
          EXECUTE
        </h1>
      </div>
      
      {/* Typewriter Skill Display */}
      <div className="absolute bottom-4 md:bottom-8 left-0 w-full flex justify-center z-40 px-4 pointer-events-none">
        <div className="bg-near-black/80 backdrop-blur-md border border-warm-white/10 px-6 md:px-8 py-3 md:py-4 rounded-sm font-mono text-base md:text-xl shadow-2xl flex items-center">
          <span className="text-slate-gray mr-3 font-bold">{">_"}</span>
          <Typewriter 
            words={[
              { text: "Writing Bootloader Assembly", colorClass: "text-warm-white" },
              { text: "Debugging Kernel Panics", colorClass: "text-accent-primary" },
              { text: "Mastering Rust Systems", colorClass: "text-accent-secondary" },
              { text: "Building Hypervisors & VMs", colorClass: "text-amber-500" },
              { text: "Developing Bare Metal C", colorClass: "text-warm-white" },
              { text: "Exploring OS Internals", colorClass: "text-pink-400" },
            ]}
          />
        </div>
      </div>

    </section>
  );
}
