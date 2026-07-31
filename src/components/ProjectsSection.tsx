"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { FaGithub } from "react-icons/fa";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion, useReducedMotion, useInView } from "framer-motion";
import { getFadeUpVariant, getStaggerContainer, VIEWPORT_CONFIG } from "@/lib/motion";

const PROJECTS = [
  {
    name: "UEFI Bootloader",
    description: "A from-scratch UEFI bootloader written in Rust using uefi-rs, tested against QEMU + OVMF. It handles complex boot phases through ExitBootServices and ensures a seamless handoff of control and memory maps into a kernel, bypassing standard abstraction layers.",
    tags: ["Rust", "uefi-rs", "QEMU", "x86_64"],
    github: "https://github.com/Udhayan27-Dev",
    inProgress: true,
  },
  {
    name: "lc-3",
    description: "A complete software emulation of the LC-3 hardware architecture. I implemented a full instruction cycle (fetch–decode–execute), memory-mapped I/O, and the register file entirely in Rust, interpreting the ISA specification to achieve byte-for-byte accuracy.",
    tags: ["Rust", "Emulator", "Architecture"],
    github: "https://github.com/Udhayan27-Dev/lc-3",
    inProgress: false,
  },
  {
    name: "chip8-vm-rs",
    description: "A CHIP-8 virtual machine providing real-time interpretation of an instruction set. Features include a live display loop using SDL2, handling input and timers exactly as the original hardware specification intended.",
    tags: ["Rust", "VM", "SDL2"],
    github: "https://github.com/Udhayan27-Dev/chip8-vm-rs",
    inProgress: false,
  },
  {
    name: "web_server_rust",
    description: "A robust multithreaded web server built natively in Rust without relying on heavy runtimes. It handles concurrent TCP requests and routes them efficiently using the Axum framework, demonstrating systems-level network programming.",
    tags: ["Rust", "Axum", "Backend"],
    github: "https://github.com/Udhayan27-Dev/web_server_rust",
    inProgress: false,
  },
  {
    name: "sider-rs",
    description: "A custom Redis-like in-memory data structure store. It demonstrates safe concurrent memory access patterns in Rust, handling complex synchronization and custom TCP protocol parsing for fast key-value operations.",
    tags: ["Rust", "Redis", "TCP"],
    github: "https://github.com/Udhayan27-Dev/sider-rs",
    inProgress: false,
  },
  {
    name: "av_engine-rs",
    description: "An antivirus engine prototype capable of analyzing file signatures and performing static analysis to detect known malicious patterns, prioritizing speed and memory safety through Rust's guarantees.",
    tags: ["Rust", "Security", "Static Analysis"],
    github: "https://github.com/Udhayan27-Dev/av_engine-rs",
    inProgress: false,
  },
];

export function ProjectsSection() {
  const shouldReduceMotion = useReducedMotion();
  const fadeUp = getFadeUpVariant(shouldReduceMotion || false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { margin: "-20%" });

  const scrollAccumulator = useRef(0);
  const isWheelCoolingDown = useRef(false);

  const nextProject = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % PROJECTS.length);
  }, []);

  const prevProject = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + PROJECTS.length) % PROJECTS.length);
  }, []);

  useEffect(() => {
    if (!isInView) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        prevProject();
      } else if (e.key === "ArrowRight") {
        nextProject();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isInView, nextProject, prevProject]);

  const handleWheel = (e: React.WheelEvent) => {
    if (isWheelCoolingDown.current) return;

    // Only intercept and slide if the user is explicitly scrolling horizontally 
    // (e.g. swiping left/right on touchpad). Ignore pure vertical scrolling so 
    // the user can scroll down the page normally.
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      return; 
    }

    scrollAccumulator.current += e.deltaX;

    if (scrollAccumulator.current > 60) {
      nextProject();
      scrollAccumulator.current = 0;
      isWheelCoolingDown.current = true;
      setTimeout(() => (isWheelCoolingDown.current = false), 500);
    } else if (scrollAccumulator.current < -60) {
      prevProject();
      scrollAccumulator.current = 0;
      isWheelCoolingDown.current = true;
      setTimeout(() => (isWheelCoolingDown.current = false), 500);
    }
  };

  const handleDragEnd = (e: any, { offset, velocity }: any) => {
    const swipePower = Math.abs(offset.x) * velocity.x;
    if (offset.x < -50 || swipePower < -50000) {
      nextProject();
    } else if (offset.x > 50 || swipePower > 50000) {
      prevProject();
    }
  };

  return (
    <section ref={sectionRef} className="py-24 px-6 md:px-24 relative overflow-hidden" id="projects">
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_CONFIG}
        variants={getStaggerContainer(0.1)}
        className="max-w-5xl mx-auto z-10 relative mb-12"
      >
        <motion.div variants={fadeUp} className="font-mono text-accent-primary mb-6 flex items-center gap-2 text-sm uppercase tracking-widest">
          <span className="w-8 h-[1px] bg-accent-primary"></span>
          Executable Binaries / Projects
        </motion.div>
        <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-semibold mb-6">Built from the Spec Up</motion.h2>
        <motion.p variants={fadeUp} className="text-lg text-slate-gray leading-relaxed max-w-4xl font-sans">
          I prefer to learn by building abstractions rather than just consuming them. These projects demonstrate a deep dive into the inner workings of computers—from software recreating physical instruction sets to handling concurrent memory access and network protocols natively in Rust.
        </motion.p>
      </motion.div>

      <div 
        className="relative w-full mx-auto h-[450px] flex items-center justify-center touch-pan-y" 
        style={{ perspective: 1500 }}
        onWheel={handleWheel}
      >
        {PROJECTS.map((project, idx) => {
          let diff = idx - currentIndex;
          const total = PROJECTS.length;
          
          if (diff > Math.floor(total / 2)) diff -= total;
          if (diff < -Math.floor(total / 2)) diff += total;

          const isActive = diff === 0;
          const absDiff = Math.abs(diff);

          if (absDiff > 2) return null;

          // Responsive spacing based on device width would be ideal, but for now we'll use a large gap.
          // Cards are ~400px wide, so diff * 480 ensures they don't overlap.
          return (
            <motion.div
              key={project.name}
              className={`absolute w-[320px] md:w-[400px] cursor-pointer touch-none`}
              initial={false}
              animate={{
                x: diff * 450, // Massive increase to prevent overlap
                rotateY: diff * -35, // Stronger rotation for circular feel
                scale: 1 - absDiff * 0.1, // Less shrinking
                z: -absDiff * 300, // Push back further to enhance the curve
                opacity: 1 - absDiff * 0.3,
                zIndex: 10 - absDiff,
              }}
              transition={{
                type: "spring",
                stiffness: 260,
                damping: 25, // Slightly more damping for smoother wide swings
              }}
              onClick={() => setCurrentIndex(idx)}
              drag={isActive ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragEnd={handleDragEnd}
            >
              <div className={`group border bg-near-black p-8 h-[400px] flex flex-col transition-colors relative shadow-2xl overflow-y-auto custom-scrollbar ${isActive ? 'border-accent-primary/50' : 'border-warm-white/10 hover:border-warm-white/30'}`}>
                <div className="flex justify-between items-start mb-4 shrink-0">
                  <h3 className="font-mono text-xl md:text-2xl text-warm-white font-semibold flex items-center gap-3">
                    {project.name}
                  </h3>
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="z-20 p-2 -m-2 shrink-0" onClick={(e) => e.stopPropagation()}>
                    <FaGithub size={20} className="text-slate-gray hover:text-warm-white transition-colors" />
                  </a>
                </div>
                
                <div className="flex flex-wrap gap-2 mb-6 shrink-0">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-xs font-mono text-accent-secondary bg-accent-secondary/5 px-2 py-1 border border-accent-secondary/20 rounded-sm">
                      {tag}
                    </span>
                  ))}
                  {project.inProgress && (
                    <span className="text-xs font-mono uppercase tracking-wider text-accent-primary border border-accent-primary/30 px-2 py-1 rounded-sm inline-block">
                      In Progress
                    </span>
                  )}
                </div>

                <div className="flex-grow flex flex-col justify-start pointer-events-none">
                  <p className={`text-sm md:text-base leading-relaxed font-sans ${isActive ? 'text-warm-white/90' : 'text-slate-gray'}`}>
                    {project.description}
                  </p>
                </div>
              </div>
            </motion.div>
          );
        })}

        <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-4 z-20">
          <button onClick={prevProject} className="p-3 border border-warm-white/20 text-warm-white hover:bg-warm-white hover:text-near-black transition-colors rounded-full focus:outline-none">
            <ChevronLeft size={20} />
          </button>
          <div className="font-mono text-sm text-slate-gray font-bold tracking-widest w-12 text-center">
            {currentIndex + 1}/{PROJECTS.length}
          </div>
          <button onClick={nextProject} className="p-3 border border-warm-white/20 text-warm-white hover:bg-warm-white hover:text-near-black transition-colors rounded-full focus:outline-none">
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* GitHub Contribution Card */}
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_CONFIG}
        variants={fadeUp}
        className="max-w-5xl mx-auto mt-32 relative z-10"
      >
        <div className="border border-warm-white/10 bg-[#0a0a0a]/80 backdrop-blur-sm p-8 flex flex-col xl:flex-row items-center justify-between gap-12 hover:border-accent-primary/40 transition-colors duration-500 group rounded-sm shadow-2xl">
          <div className="flex flex-col gap-4 max-w-lg">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-accent-primary/10 rounded-full border border-accent-primary/20 group-hover:bg-accent-primary/20 transition-colors">
                <FaGithub size={28} className="text-accent-primary" />
              </div>
              <h3 className="font-mono text-2xl font-bold text-warm-white uppercase tracking-wider">GitHub Profile</h3>
            </div>
            <p className="text-slate-gray font-sans leading-relaxed text-sm md:text-base">
              My active workspace. All of my systems-level implementations, kernel modifications, and experimental emulators are fully open-source. Check out my commit history to see what I'm currently building.
            </p>
            <a 
              href="https://github.com/Udhayan27-Dev" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-accent-primary font-mono text-sm tracking-widest uppercase hover:text-warm-white transition-colors mt-2 font-bold w-max"
            >
              github.com/Udhayan27-Dev <span className="group-hover:translate-x-1 transition-transform">→</span>
            </a>
          </div>
          
          <div className="w-full xl:w-auto p-6 bg-[#040404] border border-warm-white/5 rounded-md shadow-[inset_0_0_20px_rgba(0,0,0,1)] flex flex-col items-center justify-center gap-4 group-hover:border-accent-primary/20 transition-colors overflow-hidden">
            <div className="w-full flex justify-between text-xs font-mono text-slate-gray uppercase tracking-widest mb-2">
              <span>Contributions</span>
              <span className="text-accent-primary">Last Year</span>
            </div>
            <div className="w-full overflow-x-auto custom-scrollbar pb-2">
              {/* Uses a public API that generates the GitHub contribution SVG.
                  Color is set to Tailwind's green-500 (22c55e) to match the site's hacker aesthetic */}
              <img 
                src="https://ghchart.rshah.org/22c55e/Udhayan27-Dev" 
                alt="Udhayan27-Dev's GitHub Contributions" 
                className="w-full min-w-[600px] opacity-80 group-hover:opacity-100 transition-opacity filter hue-rotate-0 hover:drop-shadow-[0_0_15px_rgba(34,197,94,0.3)]"
              />
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
