"use client";

import { Mail, ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { motion, useReducedMotion } from "framer-motion";
import { getFadeUpVariant, getStaggerContainer, VIEWPORT_CONFIG } from "@/lib/motion";
import { useState, useRef, useEffect } from "react";

function TerminalEmail() {
  const [step, setStep] = useState(0);
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      if (step === 0) {
        if (subject.trim() === '') return;
        setStep(1);
      } else if (step === 1) {
        if (body.trim() === '') return;
        // Send email by triggering mailto
        window.location.href = `mailto:kudhayan27@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        setStep(2);
      }
    }
  };

  useEffect(() => {
    if (step < 2 && inputRef.current) {
      inputRef.current.focus();
    }
  }, [step]);

  return (
    <div 
      className="bg-[#050505] border border-green-500/30 rounded-sm p-5 font-mono text-sm shadow-[0_0_15px_rgba(34,197,94,0.05)] mb-6 cursor-text hover:border-green-500/60 transition-colors"
      onClick={() => inputRef.current?.focus()}
    >
      <div className="flex gap-2 text-slate-gray mb-4 border-b border-white/5 pb-3">
        <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
        <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
        <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
        <span className="ml-2 text-xs text-slate-gray/50">udhayan-os :: mail_client</span>
      </div>
      
      <div className="text-green-400 mb-2">
        <span className="text-blue-400">guest@udhayan-os</span>:<span className="text-purple-400">~</span>$ sendmail kudhayan27@gmail.com
      </div>
      
      {step >= 0 && (
        <div className="flex mt-1">
          <span className="text-yellow-400 mr-2 shrink-0">Subject:</span>
          {step === 0 ? (
            <input 
              ref={inputRef}
              type="text" 
              value={subject}
              onChange={e => setSubject(e.target.value)}
              onKeyDown={handleKeyDown}
              className="bg-transparent outline-none text-warm-white flex-1 caret-green-500"
              spellCheck="false"
              autoFocus
            />
          ) : (
            <span className="text-warm-white break-words flex-1">{subject}</span>
          )}
        </div>
      )}

      {step >= 1 && (
        <div className="flex mt-2">
          <span className="text-yellow-400 mr-2 shrink-0">Message:</span>
          {step === 1 ? (
            <input 
              ref={inputRef}
              type="text" 
              value={body}
              onChange={e => setBody(e.target.value)}
              onKeyDown={handleKeyDown}
              className="bg-transparent outline-none text-warm-white flex-1 caret-green-500"
              spellCheck="false"
            />
          ) : (
            <span className="text-warm-white break-words flex-1">{body}</span>
          )}
        </div>
      )}

      {step === 2 && (
        <div className="mt-4 text-green-500 animate-pulse">
          [Process completed] Opening local mail client...
        </div>
      )}
    </div>
  );
}

export function ContactSection() {
  const shouldReduceMotion = useReducedMotion();
  const fadeUp = getFadeUpVariant(shouldReduceMotion || false);
  const stagger = getStaggerContainer(0.1);

  return (
    <section className="py-24 px-6 md:px-24 relative flex flex-col justify-center bg-near-black" id="contact">
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_CONFIG}
        variants={stagger}
        className="max-w-4xl mx-auto w-full z-10 relative"
      >
        <motion.div variants={fadeUp} className="font-mono text-accent-primary mb-12 flex items-center gap-2 text-sm uppercase tracking-widest">
          <span className="w-8 h-[1px] bg-accent-primary"></span>
          Interrupt Request / Contact
        </motion.div>
        
        <motion.h2 variants={fadeUp} className="text-4xl md:text-6xl font-semibold mb-8">Let's build the next layer.</motion.h2>
        
        <motion.p variants={fadeUp} className="text-lg text-slate-gray leading-relaxed max-w-2xl font-sans mb-16">
          I am actively seeking opportunities in OS development, virtualization, and systems engineering. Whether you want to discuss hypervisor architectures, collaborate on open-source bare-metal tools, or talk about a role at Oxide Computer Company, my inbox is open.
        </motion.p>
        
        <motion.div variants={fadeUp} className="grid md:grid-cols-2 gap-16 font-mono">
          <div className="space-y-6">
            <div className="text-slate-gray mb-6 text-sm flex items-center gap-2">
              <span className="text-accent-primary">$</span> ./contact --all
            </div>
            
            {/* Terminal Email Interface */}
            <TerminalEmail />
            
            <a href="https://github.com/Udhayan27-Dev" target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between border border-warm-white/10 p-4 hover:bg-warm-white hover:text-near-black text-warm-white transition-colors duration-75">
              <div className="flex items-center gap-4">
                <FaGithub size={20} className="text-accent-secondary group-hover:text-near-black transition-colors duration-75" />
                <span className="text-lg font-bold">GitHub</span>
              </div>
              <ArrowUpRight size={20} className="text-slate-gray group-hover:text-near-black transition-colors duration-75" />
            </a>
            
            <a href="https://www.linkedin.com/in/udhayan-k-9b312b32a" target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between border border-warm-white/10 p-4 hover:bg-warm-white hover:text-near-black text-warm-white transition-colors duration-75">
              <div className="flex items-center gap-4">
                <FaLinkedin size={20} className="text-accent-secondary group-hover:text-near-black transition-colors duration-75" />
                <span className="text-lg font-bold">LinkedIn</span>
              </div>
              <ArrowUpRight size={20} className="text-slate-gray group-hover:text-near-black transition-colors duration-75" />
            </a>
          </div>
          
          <div className="flex flex-col justify-end text-sm text-slate-gray space-y-2">
            <p>STATUS: <span className="text-accent-primary">AWAITING_INPUT</span></p>
            <p>LOCATION: COIMBATORE, INDIA</p>
            <p className="pt-8">© {new Date().getFullYear()} UDHAYAN K.</p>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
