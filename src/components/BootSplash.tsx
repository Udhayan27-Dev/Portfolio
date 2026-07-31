"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

const BOOT_LOGS = [
  "Initializing hardware...",
  "CPU: Intel(R) Core(TM) i9 (Virt)",
  "Memory: 64GB DDR5 / OK",
  "Mounting root filesystem (ext4) /dev/sda1...",
  "Loading Rust services...",
  "Starting C systems interface...",
  "Starting UEFI handler...",
  "KVM: Virtualization extensions enabled (VT-x)",
  "Loading Hypervisor internal state...",
  "Loading bhyve/Propolis bindings...",
  "Setting up network interfaces (virtio-net)...",
  "Target Graphical Interface reached."
];

export function BootSplash({ onComplete }: { onComplete: () => void }) {
  const [loadedLines, setLoadedLines] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    // Disable scrolling while splash is active
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    
    // Type out logs fast
    const interval = setInterval(() => {
      setLoadedLines((prev) => {
        if (prev < BOOT_LOGS.length) return prev + 1;
        clearInterval(interval);
        setTimeout(() => {
          setIsFinished(true);
          // Handoff to main app after fade animation (800ms)
          setTimeout(() => {
            document.body.style.overflow = "";
            document.documentElement.style.overflow = "";
            onComplete();
          }, 800);
        }, 600); // Handoff delay
        return prev;
      });
    }, 60);

    return () => {
      clearInterval(interval);
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    };
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1, scale: 1 }}
      animate={{ 
        opacity: isFinished ? 0 : 1, 
        scale: isFinished ? (shouldReduceMotion ? 1 : 0.98) : 1 
      }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-near-black/95 backdrop-blur-md"
    >
      <div 
        className="bg-near-black border border-warm-white/10 p-6 md:p-8 font-mono text-xs md:text-sm w-full max-w-2xl h-[50vh] overflow-hidden relative shadow-[0_0_20px_rgba(255,255,255,0.03)]"
      >
        {/* CRT Flicker Box Shadow overlay */}
        <div className="absolute inset-0 pointer-events-none animate-pulse-fast shadow-[inset_0_0_50px_rgba(0,0,0,0.5)]"></div>
        
        {/* Scanlines just for the box */}
        <div className="absolute inset-0 pointer-events-none opacity-20 bg-[repeating-linear-gradient(0deg,transparent,transparent_1px,#fff_1px,#fff_2px)] bg-[length:100%_4px]"></div>

        <div className="text-slate-gray mb-4 relative z-10">
          U-Boot 2023.01 (Bootloader)<br/>
          Loading system image...
        </div>
        
        <div className="space-y-1 relative z-10 flex flex-col justify-end h-full pb-8">
          {BOOT_LOGS.slice(0, loadedLines).map((log, i) => (
            <div key={i} className="flex items-start gap-4 text-warm-white">
              <span className="text-accent-secondary font-bold shrink-0">{"[  OK  ]"}</span>
              <span>{log}</span>
            </div>
          ))}
          {loadedLines < BOOT_LOGS.length && (
            <div className="flex items-center gap-4 text-slate-gray animate-pulse">
              <span className="font-bold shrink-0">{"[ **** ]"}</span>
              <span>Processing...</span>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
