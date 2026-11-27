import { motion } from 'motion/react';
import { ArrowUpRight, Award, CheckCircle2 } from 'lucide-react';
import { achievementsData, profileConfig } from '../data/portfolioData';
import { GlowingEffect } from './ui/glowing-effect';
import { CursorSpotlight } from './ui/spotlight';

export function Hackathons() {
  return (
    <section id="achievements" className="py-20 sm:py-24 border-b border-white/[0.06]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-medium text-cyan-400 mb-3">Hackathons &amp; Achievements</p>
            <h2
              className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-100"
              style={{ textWrap: 'balance' }}
            >
              Competitive Building &amp; Rapid Prototyping
            </h2>
          </div>

          <a
            href={profileConfig.unstopUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-slate-200 bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.1] hover:border-cyan-400/40 rounded-lg transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
          >
            <span>Unstop Profile</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-cyan-400" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {achievementsData.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0D131D] via-[#0A0E15] to-[#080B10] border border-white/[0.1] p-6 sm:p-10"
            >
              <GlowingEffect proximity={64} inactiveZone={0.4} spread={32} borderWidth={1} />
              <CursorSpotlight size={300} color="rgba(34, 211, 238, 0.1)" />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-cyan-400/[0.08] blur-[90px]"
              />

              <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-7">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-cyan-400/10 border border-cyan-400/25 flex items-center justify-center text-cyan-400">
                      <Award className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-400">
                      <span className="text-cyan-300 font-medium">{item.outcome}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{item.year}</span>
                    </div>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-slate-100 mb-3">
                    {item.event}
                  </h3>

                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
                    {item.summary}
                  </p>
                </div>

                <div className="lg:col-span-5 lg:pt-2">
                  <p className="text-xs font-medium text-slate-400 mb-3">Key Highlights</p>
                  <ul className="space-y-3">
                    {item.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2.5 text-sm text-slate-200"
                      >
                        <CheckCircle2
                          className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
