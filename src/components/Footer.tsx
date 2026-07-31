"use client";

import { Terminal } from "lucide-react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="w-full py-12 border-t border-accent-secondary/10 bg-[#0d0f12] flex flex-col items-center justify-center text-slate-gray font-mono text-sm relative z-10 mt-auto">
      <div className="flex items-center gap-2 mb-6">
        <Terminal size={18} className="text-accent-primary" />
        <Link href="/" className="tracking-[0.2em] uppercase text-warm-white font-bold hover:text-accent-primary transition-colors">
          Udhayan27-Dev
        </Link>
      </div>
      <div className="flex gap-6 mb-6 text-xs tracking-widest uppercase">
        <Link href="/" className="hover:text-warm-white transition-colors">Home</Link>
        <Link href="/skills" className="hover:text-warm-white transition-colors">Skills</Link>
        <Link href="/projects" className="hover:text-warm-white transition-colors">Projects</Link>
        <Link href="/forge" className="hover:text-warm-white transition-colors">Forge</Link>
        <Link href="/contact" className="hover:text-warm-white transition-colors">Contact</Link>
      </div>
      <p className="opacity-50 text-xs tracking-wider">&copy; {new Date().getFullYear()} Udhayan27-Dev. All rights reserved.</p>
    </footer>
  );
}
