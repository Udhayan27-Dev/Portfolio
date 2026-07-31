"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Terminal, Server, Cpu, CircuitBoard, Layers, TerminalSquare, ArrowDown, ArrowUp } from "lucide-react";
import { getFadeUpVariant, getScaleInVariant, getStaggerContainer, VIEWPORT_CONFIG } from "@/lib/motion";
import { ServerRack3D } from "./ServerRack3D";

export function AboutSection({ bootComplete = true }: { bootComplete?: boolean }) {
  const shouldReduceMotion = useReducedMotion();
  const fadeUp = getFadeUpVariant(shouldReduceMotion || false);
  const scaleIn = getScaleInVariant(shouldReduceMotion || false);
  const staggerCards = getStaggerContainer(0.1);
  const staggerSkills = getStaggerContainer(0.04); // Fast stagger

  if (!bootComplete) return null; // Don't render animations before boot finishes to avoid early scroll triggers

  return (
    <div className="flex flex-col items-center px-6 md:px-24 py-24 pb-32 max-w-7xl mx-auto w-full gap-32 relative z-10">
      
      {/* Extended Bio - Timeline Layout */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_CONFIG}
        variants={getStaggerContainer(0.2)}
        className="w-full max-w-4xl relative"
      >
        <motion.h2 variants={fadeUp} className="text-3xl md:text-5xl font-bold mb-16 tracking-tight">Beneath the Abstraction Layer</motion.h2>
        
        {/* Zigzag Timeline Container */}
        <div className="relative mx-auto mt-12 pb-8 w-full">
          {/* Central Line (Desktop) / Left Line (Mobile) */}
          <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-[1px] bg-warm-white/10"></div>
          
          <div className="space-y-24 md:space-y-32">
            
            {/* Timeline Node 1 (Left Text, Right Photo) */}
            <motion.div variants={fadeUp} className="relative flex flex-col md:flex-row items-center md:justify-between w-full group">
              {/* Text Left */}
              <div className="w-full md:w-[45%] pl-12 md:pl-0 md:pr-12 md:text-right order-2 md:order-1 mt-8 md:mt-0">
                <h3 className="text-xl md:text-2xl font-mono font-semibold text-accent-secondary mb-4 flex flex-row md:flex-row-reverse items-center justify-start md:justify-start gap-3">
                  <span className="text-warm-white/30 text-sm md:ml-3">01 //</span> The Foundation
                </h3>
                <p className="text-lg text-slate-gray leading-relaxed font-sans group-hover:text-warm-white/90 transition-colors duration-300">
                  I am a third-year engineering student specializing in low-level systems architecture. My entire development lifecycle—from writing bare-metal assembly to analyzing kernel panics in QEMU—is native to Linux. My core expertise lies in Rust and C, focusing on the software layer that operates directly above the hardware.
                </p>
              </div>
              
              {/* Central Glowing Dot */}
              <div className="absolute left-[10.5px] md:left-1/2 md:-translate-x-1/2 top-0 md:top-1/2 md:-translate-y-1/2 w-3 h-3 rounded-full bg-accent-secondary shadow-[0_0_15px_rgba(79,209,197,0.8)] group-hover:scale-150 transition-transform duration-300 z-10"></div>
              
              {/* Photo Right */}
              <div className="w-full md:w-[45%] pl-12 md:pl-12 order-1 md:order-2 flex justify-start">
                <div className="relative w-48 h-48 md:w-64 md:h-64 bg-transparent flex items-center justify-center overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/assets/profile.png" alt="Udhayan K" className="w-full h-full object-cover rounded-2xl transition-all duration-500" />
                </div>
              </div>
            </motion.div>

            {/* Timeline Node 2 (Right Text) */}
            <motion.div variants={fadeUp} className="relative flex flex-col md:flex-row items-center md:justify-between w-full group">
              {/* Photo Left */}
              <div className="w-full md:w-[45%] order-1 hidden md:flex justify-end pr-12">
                <div className="relative w-56 h-56 md:w-72 md:h-72 bg-transparent flex items-center justify-center overflow-visible">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/assets/ferris_3d.png" alt="Ferris Mascot" className="w-full h-full object-contain transition-transform duration-500 hover:scale-110 drop-shadow-[0_0_15px_rgba(79,209,197,0.2)] hover:drop-shadow-[0_0_25px_rgba(79,209,197,0.5)]" />
                </div>
              </div>
              
              <div className="absolute left-[10.5px] md:left-1/2 md:-translate-x-1/2 top-0 md:top-8 w-3 h-3 rounded-full bg-accent-primary shadow-[0_0_15px_rgba(206,66,43,0.8)] group-hover:scale-150 transition-transform duration-300 z-10"></div>
              
              <div className="w-full md:w-[45%] pl-12 md:pl-12 order-2">
                <h3 className="text-xl md:text-2xl font-mono font-semibold text-accent-primary mb-4 flex items-center gap-3">
                  <span className="text-warm-white/30 text-sm">02 //</span> The Core Focus
                </h3>
                <div className="p-6 md:p-8 border border-accent-primary/20 bg-near-black/50 relative overflow-hidden transition-colors duration-300 group-hover:border-accent-primary/50 group-hover:bg-near-black/80">
                  <div className="absolute inset-0 bg-gradient-to-r from-accent-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <p className="text-lg text-slate-gray leading-relaxed font-sans group-hover:text-warm-white/95 transition-colors duration-300 relative z-10">
                    My core focus is low-level systems engineering: bootloader development, OS internals, and hypervisor/VMM architecture. I've built a UEFI bootloader in Rust and a BIOS-style bootloader from scratch with a split assembly/Rust design. Underneath that is a documentation-first habit.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Timeline Node 3 (Left Text) */}
            <motion.div variants={fadeUp} className="relative flex flex-col md:flex-row md:justify-between w-full group">
              <div className="w-full md:w-[45%] pl-12 md:pl-0 md:pr-12 md:text-right order-2 md:order-1 mt-8 md:mt-0">
                <h3 className="text-xl md:text-2xl font-mono font-semibold text-amber-500 mb-4 flex flex-row md:flex-row-reverse items-center justify-start md:justify-start gap-3">
                  <span className="text-warm-white/30 text-sm md:ml-3">03 //</span> The Environment 
                </h3>
                <p className="text-lg text-slate-gray leading-relaxed font-sans group-hover:text-warm-white/90 transition-colors duration-300">
                  Linux isn't just my OS — it's a big part of how I learn. Reading kernel source, understanding syscalls, working with <code className="text-amber-500 text-sm font-mono bg-amber-500/10 px-1.5 py-0.5 rounded border border-amber-500/20">/dev/kvm</code> directly, and building against real Linux tooling are all part of the same skill set I'm building toward systems and virtualization engineering roles.
                </p>
              </div>
              
              <div className="absolute left-[10.5px] md:left-1/2 md:-translate-x-1/2 top-0 md:top-8 w-3 h-3 rounded-full bg-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.8)] group-hover:scale-150 transition-transform duration-300 z-10"></div>
              
              {/* Photo Right */}
              <div className="w-full md:w-[45%] pl-12 md:pl-12 order-1 md:order-2 hidden md:flex justify-start">
                <div className="relative w-48 h-48 md:w-56 md:h-56 bg-transparent flex items-center justify-center overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/assets/tux_3d.png" alt="Linux" className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-110 drop-shadow-[0_0_15px_rgba(245,158,11,0.3)]" />
                </div>
              </div>
            </motion.div>

            {/* Timeline Node 4 (Right Text) */}
            <motion.div variants={fadeUp} className="relative flex flex-col md:flex-row md:justify-between w-full group">
              {/* Photo Left */}
              <div className="w-full md:w-[45%] order-1 hidden md:flex justify-end pr-12">
                <div className="relative w-48 h-48 md:w-56 md:h-56 bg-transparent flex items-center justify-center overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/assets/cpu_3d.png" alt="Bare Metal CPU" className="w-full h-full object-contain transition-all duration-500 drop-shadow-[0_0_15px_rgba(244,114,182,0.2)] hover:scale-105 hover:drop-shadow-[0_0_25px_rgba(244,114,182,0.5)]" />
                </div>
              </div>
              
              <div className="absolute left-[10.5px] md:left-1/2 md:-translate-x-1/2 top-0 md:top-1/2 md:-translate-y-1/2 w-3 h-3 rounded-full bg-pink-400 shadow-[0_0_15px_rgba(244,114,182,0.8)] group-hover:scale-150 transition-transform duration-300 z-10"></div>
              
              <div className="w-full md:w-[45%] pl-12 md:pl-12 order-2 mt-8 md:mt-0 flex flex-col justify-center">
                <h3 className="text-xl md:text-2xl font-mono font-semibold text-pink-400 mb-4 flex items-center gap-3">
                  <span className="text-warm-white/30 text-sm">04 //</span> The Bare Metal Grind
                </h3>
                <p className="text-lg text-slate-gray leading-relaxed font-sans group-hover:text-warm-white/90 transition-colors duration-300">
                  When I'm not building bootloaders, I'm deep into embedded systems and bare-metal programming. Interacting directly with memory-mapped I/O registers, writing custom device drivers in C, and fighting with hardware interrupts teaches you the harsh reality of how machines actually execute code.
                </p>
              </div>
            </motion.div>

            {/* Timeline Node 5 (Left Text) */}
            <motion.div variants={fadeUp} className="relative flex flex-col md:flex-row md:justify-between w-full group">
              <div className="w-full md:w-[45%] pl-12 md:pl-0 md:pr-12 md:text-right order-2 md:order-1 mt-8 md:mt-0">
                <h3 className="text-xl md:text-2xl font-mono font-semibold text-warm-white mb-4 flex flex-row md:flex-row-reverse items-center justify-start md:justify-start gap-3">
                  <span className="text-warm-white/30 text-sm md:ml-3">05 //</span> The Objective 
                </h3>
                <div className="border-l-4 md:border-l-0 md:border-r-4 border-accent-primary pl-6 md:pl-0 md:pr-6 py-2 group-hover:border-warm-white transition-colors duration-300">
                  <p className="text-xl md:text-2xl text-warm-white/80 font-semibold leading-relaxed italic group-hover:text-warm-white transition-colors duration-300">
                    "My goal is to work as an OS Virtualization Engineer — the kind of role where understanding a machine from transistors to syscalls to hypervisor isn't optional, it's the job."
                  </p>
                </div>
              </div>
              
              <div className="absolute left-[10.5px] md:left-1/2 md:-translate-x-1/2 top-0 md:top-8 w-3 h-3 rounded-full bg-warm-white shadow-[0_0_15px_rgba(232,230,225,0.8)] group-hover:scale-150 transition-transform duration-300 z-10"></div>
              
              {/* Photo Right */}
              <div className="w-full md:w-[45%] pl-12 md:pl-12 order-1 md:order-2 hidden md:flex justify-start">
                <div className="relative w-48 h-48 md:w-56 md:h-56 bg-transparent flex items-center justify-center overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/assets/objective.png" alt="Oxide Computer" className="w-full h-full object-contain rounded-2xl transition-all duration-500" />
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </motion.section>

      {/* Current Focus (3-card grid) */}
      <motion.section 
        id="focus"
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_CONFIG}
        variants={staggerCards}
        className="w-full max-w-5xl"
      >
        <motion.div variants={fadeUp} className="font-mono text-accent-secondary mb-6 flex items-center gap-2 text-sm uppercase tracking-widest">
          <span className="w-8 h-[1px] bg-accent-secondary"></span>
          Active Threads
        </motion.div>
        <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-semibold mb-10">What I'm Working On</motion.h2>
        
        <div className="grid md:grid-cols-3 gap-6">
          <motion.div variants={fadeUp} className="border border-warm-white/10 bg-near-black p-6 group transition-colors duration-150 ease-linear hover:border-warm-white/30">
            <div className="flex items-center gap-3 mb-4">
              <Terminal className="text-slate-gray transition-all duration-150 group-hover:text-amber-500 group-hover:scale-110" size={24} />
              <h3 className="text-xl font-semibold text-warm-white">UEFI Bootloader</h3>
            </div>
            <p className="text-slate-gray text-sm leading-relaxed">
              Building a UEFI-based bootloader using Rust (uefi-rs), tested against QEMU + OVMF, working through the nine-milestone roadmap toward a functioning kernel handoff.
            </p>
          </motion.div>
          
          <motion.div variants={fadeUp} className="border border-warm-white/10 bg-near-black p-6 group transition-colors duration-150 ease-linear hover:border-warm-white/30">
            <div className="flex items-center gap-3 mb-4">
              <Server className="text-slate-gray transition-all duration-150 group-hover:text-amber-500 group-hover:scale-110" size={24} />
              <h3 className="text-xl font-semibold text-warm-white">BIOS Bootloader</h3>
            </div>
            <p className="text-slate-gray text-sm leading-relaxed">
              A split-architecture bootloader: 16-bit real mode assembly bootstraps into 32-bit protected mode Rust, handling VGA, ATA PIO, MBR parsing, and ELF loading.
            </p>
          </motion.div>

          <motion.div variants={fadeUp} className="border border-warm-white/10 bg-near-black p-6 group transition-colors duration-150 ease-linear hover:border-warm-white/30">
            <div className="flex items-center gap-3 mb-4">
              <Cpu className="text-slate-gray transition-all duration-150 group-hover:text-amber-500 group-hover:scale-110" size={24} />
              <h3 className="text-xl font-semibold text-warm-white">VM Internals</h3>
            </div>
            <p className="text-slate-gray text-sm leading-relaxed">
              Deep dives into KVM's ioctl/vCPU model, EPT/NPT memory virtualization, and virtio, mapped against Propolis/bhyve architecture.
            </p>
          </motion.div>

          <motion.div variants={fadeUp} className="border border-warm-white/10 bg-near-black p-6 group transition-colors duration-150 ease-linear hover:border-warm-white/30">
            <div className="flex items-center gap-3 mb-4">
              <CircuitBoard className="text-slate-gray transition-all duration-150 group-hover:text-amber-500 group-hover:scale-110" size={24} />
              <h3 className="text-xl font-semibold text-warm-white">Embedded Systems</h3>
            </div>
            <p className="text-slate-gray text-sm leading-relaxed">
              Writing bare-metal firmware in C and Rust for microcontrollers, dealing with hardware interrupts, DMA, and custom peripheral drivers without an OS.
            </p>
          </motion.div>

          <motion.div variants={fadeUp} className="border border-warm-white/10 bg-near-black p-6 group transition-colors duration-150 ease-linear hover:border-warm-white/30">
            <div className="flex items-center gap-3 mb-4">
              <Layers className="text-slate-gray transition-all duration-150 group-hover:text-amber-500 group-hover:scale-110" size={24} />
              <h3 className="text-xl font-semibold text-warm-white">OS Architecture</h3>
            </div>
            <p className="text-slate-gray text-sm leading-relaxed">
              Exploring scheduling algorithms, virtual memory paging setups, and monolithic vs microkernel IPC mechanisms to understand the foundation of modern systems.
            </p>
          </motion.div>

          <motion.div variants={fadeUp} className="border border-warm-white/10 bg-near-black p-6 group transition-colors duration-150 ease-linear hover:border-warm-white/30">
            <div className="flex items-center gap-3 mb-4">
              <TerminalSquare className="text-slate-gray transition-all duration-150 group-hover:text-amber-500 group-hover:scale-110" size={24} />
              <h3 className="text-xl font-semibold text-warm-white">Kernel Development</h3>
            </div>
            <p className="text-slate-gray text-sm leading-relaxed">
              Writing kernel modules, tracing kernel panics via QEMU and GDB, and building custom syscalls to bridge user-space tooling with raw hardware.
            </p>
          </motion.div>
        </div>
      </motion.section>


    </div>
  );
}
