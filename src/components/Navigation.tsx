"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Terminal } from "lucide-react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";

const NAV_ITEMS = [
  { name: "HOME", path: "/" },
  { name: "SKILLS", path: "/skills" },
  { name: "PROJECTS", path: "/projects" },
  { name: "FORGE", path: "/forge" },
  { name: "CONTACT", path: "/contact" }
];

export function Navigation() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  return (
    <motion.header 
      className="fixed top-0 left-0 w-full z-50 text-warm-white p-4 md:px-8 md:py-5 font-mono uppercase text-sm tracking-widest flex items-center justify-between transition-colors duration-300"
      animate={{
        backgroundColor: isScrolled ? "rgba(22, 24, 28, 0.9)" : "rgba(22, 24, 28, 0)",
        backdropFilter: isScrolled ? "blur(12px)" : "blur(0px)",
        borderBottom: isScrolled ? "1px solid rgba(253, 251, 247, 0.05)" : "1px solid rgba(253, 251, 247, 0)"
      }}
      initial={{
        backgroundColor: "rgba(22, 24, 28, 0)",
        backdropFilter: "blur(0px)",
        borderBottom: "1px solid rgba(253, 251, 247, 0)"
      }}
    >
      <div className="flex items-center gap-3">
        <Terminal size={20} className="text-accent-primary" />
        <Link href="/" className="font-bold tracking-[0.2em] mt-1 hover:text-accent-primary transition-colors">
          Udhayan27-Dev
        </Link>
      </div>
      <nav className="hidden md:flex gap-8 mt-1">
        {NAV_ITEMS.map((item) => (
          <Link
            key={item.name}
            href={item.path}
            className={`relative py-1 transition-colors duration-300 hover:text-accent-primary ${
              pathname === item.path ? "text-accent-primary" : "text-slate-gray"
            }`}
          >
            {item.name}
            {pathname === item.path && (
              <span className="absolute bottom-0 left-0 w-full h-[1px] bg-accent-primary shadow-[0_0_8px_rgba(206,66,43,0.8)]" />
            )}
          </Link>
        ))}
      </nav>
    </motion.header>
  );
}
