"use client";

export function ForgeSection() {
  const WEEKS = [
    {
      week: 1,
      title: "Self-Discovery & Baseline",
      description: "Kicked off the 24-week journey with the 16 Personalities (16P) self-evaluation test to establish a baseline of strengths, communication styles, and areas for growth within a professional team environment.",
      tags: ["16P Test", "Self-Evaluation"]
    },
    {
      week: 2,
      title: "5S Methodology & Practical Application",
      description: "Learned and implemented the 5S system (Sort, Set in order, Shine, Standardize, Sustain). Applied this practically in the Microcontroller/Sensors section by organizing the workspace, systematically testing, sorting, and setting microcontrollers in order. Concurrently, began the creation of this portfolio website.",
      tags: ["5S System", "Hardware Testing", "Web Dev"]
    }
  ];

  return (
    <section id="forge" className="w-full relative bg-near-black py-24 min-h-screen">
      <div className="max-w-4xl z-10 relative mx-auto px-6 mt-12 flex flex-col items-center">
        
        <div className="font-mono text-accent-primary mb-6 flex items-center gap-3 text-sm uppercase tracking-widest transition-all duration-700 ease-out transform translate-y-0 opacity-100">
          <span className="w-8 h-[1px] bg-accent-primary/50"></span>
          Industrial Training
          <span className="w-8 h-[1px] bg-accent-primary/50"></span>
        </div>
        
        <h2 className="text-4xl md:text-5xl font-semibold mb-6 text-warm-white text-center transition-all duration-700 delay-100 ease-out transform translate-y-0 opacity-100">
          The Forge: 24-Week Journey
        </h2>
        
        <p className="text-lg text-slate-gray leading-relaxed max-w-2xl text-center font-sans mb-16 transition-all duration-700 delay-200 ease-out transform translate-y-0 opacity-100">
          Documenting a 24-week evolution in a professional company environment. From foundational methodologies to practical hardware and software engineering.
        </p>

        {/* Timeline */}
        <div className="w-full relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-accent-primary/30 before:to-transparent">
          {WEEKS.map((item) => (
            <div 
              key={item.week}
              className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active mb-12 transition-all duration-700 delay-300 ease-out transform translate-y-0 opacity-100"
            >
              {/* Timeline dot */}
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-warm-white/10 bg-near-black shadow shadow-accent-primary/50 group-[.is-active]:bg-accent-primary text-near-black shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 font-mono font-bold">
                {item.week}
              </div>
              
              {/* Card */}
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-xl bg-[#0B0D0F] border border-warm-white/5 shadow-[0_0_20px_rgba(0,0,0,0.5)] hover:border-accent-primary/30 transition-colors duration-300">
                <h3 className="text-xl font-semibold text-warm-white mb-2">Week {item.week}: {item.title}</h3>
                <p className="text-slate-gray text-sm leading-relaxed mb-4 font-sans">
                  {item.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {item.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 text-xs font-mono rounded bg-accent-primary/10 text-accent-primary border border-accent-primary/20">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}

          {/* Future Weeks Indicator */}
          <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group mt-8 transition-all duration-700 delay-500 ease-out transform translate-y-0 opacity-100">
            <div className="flex items-center justify-center w-10 h-10 rounded-full border-2 border-dashed border-slate-gray/30 bg-near-black text-slate-gray shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 font-mono">
              ...
            </div>
            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] py-6 flex items-center md:group-odd:justify-start md:group-even:justify-end">
              <span className="text-slate-gray font-mono text-sm tracking-widest uppercase">Weeks 3-24 In Progress</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
