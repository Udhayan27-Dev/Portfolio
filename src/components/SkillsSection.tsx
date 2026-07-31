"use client";

import { useState } from "react";
import { motion, useReducedMotion, AnimatePresence } from "framer-motion";
import { getFadeUpVariant, getScaleInVariant, getStaggerContainer, VIEWPORT_CONFIG } from "@/lib/motion";
import { ServerRack3D, SkillCategory } from "./ServerRack3D";

const SKILLS_DATA: SkillCategory[] = [
  {
    title: "Systems & Kernel",
    skills: ["Linux", "OS Internals", "KVM", "illumos/Helios"],
    description: "Foundational software layer managing hardware resources. Includes Linux kernel modification, KVM virtualization, and robust illumos/Helios OS."
  },
  {
    title: "Virtualization",
    skills: ["Hypervisor Arch", "bhyve", "Propolis"],
    description: "Abstracts hardware to run multiple OSs concurrently. Covers Type-1 hypervisor architecture, bhyve, and its Rust implementation Propolis."
  },
  {
    title: "Languages",
    skills: ["Rust", "C", "JavaScript"],
    description: "Programming languages for building systems. Rust for memory-safe low-level utilities, C for traditional kernels/firmware, and JS for control planes."
  },
  {
    title: "Firmware & Boot",
    skills: ["Systems Eng", "Bootloader Dev", "UEFI"],
    description: "Specialized pre-boot environments. Encompasses hardware integration, bootloader engineering, and modern secure UEFI development."
  },
  {
    title: "Arch & Tooling",
    skills: ["x86/x86_64 Asm", "QEMU", "GDB"],
    description: "Lowest-level hardware interaction & diagnostics. Involves x86 assembly optimizations, QEMU machine emulation, and deep GDB debugging."
  }
];

export function SkillsSection() {
  const shouldReduceMotion = useReducedMotion();
  const fadeUp = getFadeUpVariant(shouldReduceMotion || false);
  const [selectedCert, setSelectedCert] = useState<string | null>(null);

  return (
    <>
      <section className="py-24 relative flex flex-col justify-center" id="skills">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          variants={getStaggerContainer(0.1)}
          className="max-w-4xl z-10 relative mb-16 mx-auto px-6 mt-12 text-center flex flex-col items-center"
        >
          <motion.div variants={fadeUp} className="font-mono text-green-500 mb-6 flex items-center gap-3 text-sm uppercase tracking-widest">
            <span className="w-8 h-[1px] bg-green-500/50"></span>
            Memory Map / Skills
            <span className="w-8 h-[1px] bg-green-500/50"></span>
          </motion.div>
          
          <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-semibold mb-6 text-warm-white">
            Technical Architecture
          </motion.h2>
          
          <motion.p variants={fadeUp} className="text-lg text-slate-gray leading-relaxed max-w-3xl font-sans">
            My technical stack isn't just a list of languages; it's an understanding of the entire computing stack. Knowing how x86 assembly manages registers allows me to write safer Rust code, and understanding the UEFI boot flow gives me the context to build reliable virtualization tools. The skills below represent layers of abstraction I've successfully navigated.
          </motion.p>
        </motion.div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          variants={fadeUp}
          className="w-full relative z-10 py-12 px-0"
        >
          {/* Render the 3D Server Rack with our 5 categories */}
          <ServerRack3D categories={SKILLS_DATA} />
        </motion.div>

        {/* Achievements & Certifications */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          variants={getStaggerContainer(0.1)}
          className="max-w-5xl z-10 relative mt-32 mx-auto px-6 flex flex-col items-center"
        >
          <motion.div variants={fadeUp} className="font-mono text-accent-secondary mb-6 flex items-center gap-3 text-sm uppercase tracking-widest">
            <span className="w-8 h-[1px] bg-accent-secondary/50"></span>
            Achievements & Certifications
            <span className="w-8 h-[1px] bg-accent-secondary/50"></span>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full mt-8">
            {/* Certificate 1 */}
            <motion.div variants={fadeUp} className="bg-[#0B0D0F] border border-warm-white/10 rounded-xl overflow-hidden flex flex-col group hover:border-accent-secondary/50 transition-colors duration-300 shadow-[0_0_20px_rgba(0,0,0,0.5)] hover:shadow-[0_0_30px_rgba(79,209,197,0.15)]">
              <div 
                className="h-64 overflow-hidden bg-black/40 p-6 flex items-center justify-center border-b border-warm-white/5 cursor-pointer relative"
                onClick={() => setSelectedCert("/assets/cert1.jpg")}
              >
                <div className="absolute inset-0 bg-accent-secondary/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                  <span className="bg-near-black/80 px-4 py-2 font-mono text-sm rounded border border-accent-secondary/30 text-warm-white">Click to View Full Size</span>
                </div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/assets/cert1.jpg" alt="Embedded Systems Design for IoT Certificate" className="max-w-full max-h-full object-contain rounded drop-shadow-lg group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-8 flex-1 flex flex-col">
                <h3 className="text-xl font-semibold text-warm-white mb-3 group-hover:text-accent-secondary transition-colors duration-300">Embedded Systems Design for IoT</h3>
                <p className="text-accent-secondary/80 font-mono text-sm mb-5">40 Hours Training &bull; IIT Delhi (IHFC)</p>
                <p className="text-slate-gray leading-relaxed text-sm">
                  Completed a 40-hour intensive skill development and entrepreneurship training program focused on Embedded Systems Design for IoT, supported by the technology innovation hub of IIT Delhi. Gained hands-on experience in building and deploying bare-metal IoT solutions.
                </p>
              </div>
            </motion.div>

            {/* Certificate 2 */}
            <motion.div variants={fadeUp} className="bg-[#0B0D0F] border border-warm-white/10 rounded-xl overflow-hidden flex flex-col group hover:border-accent-secondary/50 transition-colors duration-300 shadow-[0_0_20px_rgba(0,0,0,0.5)] hover:shadow-[0_0_30px_rgba(79,209,197,0.15)]">
              <div 
                className="h-64 overflow-hidden bg-black/40 p-6 flex items-center justify-center border-b border-warm-white/5 cursor-pointer relative"
                onClick={() => setSelectedCert("/assets/cert2.jpg")}
              >
                <div className="absolute inset-0 bg-accent-secondary/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                  <span className="bg-near-black/80 px-4 py-2 font-mono text-sm rounded border border-accent-secondary/30 text-warm-white">Click to View Full Size</span>
                </div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/assets/cert2.jpg" alt="Intra Nova Cyber Workshop & CTF Certificate" className="max-w-full max-h-full object-contain rounded drop-shadow-lg group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-8 flex-1 flex flex-col">
                <h3 className="text-xl font-semibold text-warm-white mb-3 group-hover:text-accent-secondary transition-colors duration-300">Intra Nova Cyber Workshop & CTF</h3>
                <p className="text-accent-secondary/80 font-mono text-sm mb-5">Team Nova & iQube &bull; Feb 2025</p>
                <p className="text-slate-gray leading-relaxed text-sm">
                  <strong className="text-accent-secondary/90 font-semibold block mb-2">🏆 CTF Competition Winners</strong>
                  Participated in an advanced cybersecurity workshop and emerged as the winning team in the Capture The Flag (CTF) competition. Honed practical skills in vulnerability analysis, exploitation techniques, and secure systems architecture under highly competitive conditions.
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Full-screen Lightbox Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-near-black/90 backdrop-blur-sm p-4 md:p-12 cursor-zoom-out"
            onClick={() => setSelectedCert(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative max-w-5xl max-h-[90vh] w-full h-full flex items-center justify-center cursor-default"
              onClick={(e) => e.stopPropagation()}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img 
                src={selectedCert} 
                alt="Full size certificate" 
                className="max-w-full max-h-[90vh] object-contain rounded shadow-2xl ring-1 ring-white/10" 
              />
              <button 
                className="absolute top-0 right-0 -mt-10 md:mt-0 md:-mr-12 text-warm-white/50 hover:text-warm-white text-4xl p-2 transition-colors cursor-pointer"
                onClick={() => setSelectedCert(null)}
              >
                &times;
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
