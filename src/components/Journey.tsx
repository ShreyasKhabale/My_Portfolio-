import { motion } from 'motion/react';
import { journeyData } from '../data/portfolioData';

export function Journey() {
  return (
    <section
      id="journey"
      className="py-20 sm:py-24 border-b border-white/[0.06] bg-gradient-to-b from-[#05080F] to-[#060911]"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Sticky Header Column */}
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <p className="text-xs font-medium text-cyan-400 mb-3">Development Journey</p>
            <h2
              className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-100 leading-tight mb-4"
              style={{ textWrap: 'balance' }}
            >
              From Foundations to Multi-Layer Systems
            </h2>
            <p className="text-sm text-slate-400 leading-relaxed">
              A progression built through coursework, independent builds, collaborative software
              projects, and hackathon problem-solving.
            </p>
          </div>

          {/* Timeline Column */}
          <div className="lg:col-span-8 relative">
            {/* Vertical hairline rail */}
            <div
              aria-hidden="true"
              className="absolute left-[15px] top-2 bottom-2 w-px bg-white/[0.08]"
            />

            <ol className="space-y-8">
              {journeyData.map((step, idx) => (
                <motion.li
                  key={step.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.35, delay: idx * 0.03, ease: [0.16, 1, 0.3, 1] }}
                  className="relative pl-11"
                >
                  {/* Node marker */}
                  <div
                    aria-hidden="true"
                    className="absolute left-0 top-1 w-8 h-8 rounded-lg bg-[#0B0F16] border border-cyan-400/35 flex items-center justify-center font-mono text-[11px] font-medium text-cyan-300 tabular-nums"
                  >
                    {step.index}
                  </div>

                  <div className="p-5 sm:p-6 rounded-xl bg-[#0B0F16] border border-white/[0.07] hover:border-cyan-400/30 transition-colors">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                      <h3 className="font-display text-lg font-medium text-slate-100">
                        {step.title}
                      </h3>
                      <span className="text-xs text-cyan-400/90 font-medium">
                        {step.domain}
                      </span>
                    </div>

                    <p className="text-sm text-slate-400 leading-relaxed mb-4">
                      {step.summary}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {step.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 text-[11px] font-medium text-slate-300 bg-white/[0.04] border border-white/[0.07] rounded-md"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
