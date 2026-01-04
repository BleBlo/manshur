"use client";

export function HowItWorks() {
  return (
    <section id="architecture" className="py-24 border-t border-zinc-900">
      {/* Section Header */}
      <div className="max-w-3xl mx-auto text-center mb-20">
        <p className="text-xs uppercase tracking-[0.3em] text-zinc-500 mb-4">
          Architecture
        </p>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground tracking-tight mb-6">
          How It Works
        </h2>
        <p className="text-lg text-zinc-400 leading-relaxed">
          A six-stage pipeline from market discovery to execution,
          with multiple agents debating every prediction.
        </p>
      </div>

      {/* Pipeline - Horizontal flow */}
      <div className="relative max-w-5xl mx-auto">
        {/* Connection line */}
        <div className="hidden md:block absolute top-8 left-0 right-0 h-px bg-zinc-800" />

        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 md:gap-4">
          {[
            { step: "01", title: "Scan", desc: "Market discovery" },
            { step: "02", title: "Debate", desc: "Multi-agent analysis" },
            { step: "03", title: "Verify", desc: "Claim validation" },
            { step: "04", title: "Calibrate", desc: "Statistical intervals" },
            { step: "05", title: "Detect", desc: "Edge identification" },
            { step: "06", title: "Execute", desc: "Risk-managed sizing" },
          ].map((item) => (
            <div key={item.step} className="text-center relative">
              {/* Step number circle */}
              <div className="inline-flex items-center justify-center h-16 w-16 rounded-full border border-zinc-800 bg-background mb-4 relative z-10">
                <span className="text-lg font-light text-zinc-400">{item.step}</span>
              </div>
              <h3 className="text-base font-semibold text-foreground mb-1">
                {item.title}
              </h3>
              <p className="text-xs text-zinc-500">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Agent Architecture - Simple visual */}
      <div className="mt-24 max-w-4xl mx-auto">
        <p className="text-xs uppercase tracking-[0.3em] text-zinc-500 mb-8 text-center">
          Multi-Agent System
        </p>

        <div className="grid md:grid-cols-3 gap-px bg-zinc-800 border border-zinc-800">
          <div className="bg-background p-8 text-center">
            <p className="text-sm font-semibold text-foreground mb-2">Believer</p>
            <p className="text-xs text-zinc-500 leading-relaxed">
              Constructs the strongest case for YES, finding all supporting evidence.
            </p>
          </div>
          <div className="bg-background p-8 text-center border-l border-r border-zinc-800">
            <p className="text-sm font-semibold text-foreground mb-2">Skeptic</p>
            <p className="text-xs text-zinc-500 leading-relaxed">
              Challenges every claim, searches for flaws, argues for NO.
            </p>
          </div>
          <div className="bg-background p-8 text-center">
            <p className="text-sm font-semibold text-foreground mb-2">Arbiter</p>
            <p className="text-xs text-zinc-500 leading-relaxed">
              Weighs arguments, applies calibration, outputs final probability.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
