import { motion } from 'motion/react';
import { Brain, Globe, Smartphone } from 'lucide-react';
import { aboutContent, profileConfig } from '../data/portfolioData';
import { GlowingEffect } from './ui/glowing-effect';

const FOCUS_CARDS = [
  {
    title: 'Android & Mesh',
    stack: 'Kotlin · Jetpack Compose · Nearby API',
    icon: Smartphone,
  },
  {
    title: 'AI/ML & NLP',
    stack: 'Python · Scikit-learn · AI APIs',
    icon: Brain,
  },
  {
    title: 'Full-Stack & GIS',
    stack: 'React · FastAPI · PostGIS',
    icon: Globe,
  },
];

export function About() {
  return (
    <section
      id="about"
      className="relative py-20 sm:py-24 border-b border-white/[0.06] bg-gradient-to-b from-[#060911] to-[#070B14]"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: Narrative + Verified Milestones + Domain Cards */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <div>
              <p className="text-xs font-medium text-cyan-400 mb-3">About Me</p>
              <h2
                className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-100 leading-tight mb-5"
                style={{ textWrap: 'balance' }}
              >
                Engineering driven by curiosity and practical execution.
              </h2>
              <p className="text-slate-300 text-base leading-relaxed mb-4">
                {aboutContent.lead}
              </p>
              <p className="text-slate-400 text-base leading-relaxed">
                {aboutContent.secondary}
              </p>
            </div>

            {/* Verified Academic & Project Summary Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
              <div className="p-4 rounded-xl bg-[#0A0F1A] border border-white/[0.08]">
                <p className="text-[11px] text-slate-500 mb-1">Institution</p>
                <p className="font-display text-sm font-semibold text-slate-100">MITAOE</p>
                <p className="text-[11px] text-slate-400 mt-0.5">2nd Year B.Tech IT</p>
              </div>
              <div className="p-4 rounded-xl bg-[#0A0F1A] border border-white/[0.08]">
                <p className="text-[11px] text-slate-500 mb-1">Systems Built</p>
                <p className="font-display text-sm font-semibold text-slate-100 tabular-nums">
                  5 Core Projects
                </p>
                <p className="text-[11px] text-slate-400 mt-0.5">Mobile, Web &amp; AI</p>
              </div>
              <div className="col-span-2 sm:col-span-1 p-4 rounded-xl bg-[#0A0F1A] border border-white/[0.08]">
                <p className="text-[11px] text-slate-500 mb-1">Hackathon</p>
                <p className="font-display text-sm font-semibold text-cyan-300">Round 3</p>
                <p className="text-[11px] text-slate-400 mt-0.5">Claude FirstHack 2026</p>
              </div>
            </div>

            {/* Interactive Technology Focus Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {FOCUS_CARDS.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className="relative p-4 rounded-xl bg-[#090D16] border border-white/[0.08] hover:border-cyan-400/35 transition-colors"
                  >
                    <GlowingEffect proximity={40} inactiveZone={0.4} spread={22} borderWidth={1} />
                    <div className="relative z-10">
                      <Icon className="w-4 h-4 text-cyan-400 mb-2.5" aria-hidden="true" />
                      <p className="font-display text-sm font-medium text-slate-100">
                        {card.title}
                      </p>
                      <p className="text-[11px] text-slate-400 mt-1 leading-snug">
                        {card.stack}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
              <span className="text-slate-300 font-medium">{profileConfig.institution}</span>
              <span aria-hidden="true">·</span>
              <span>{profileConfig.academicYear}</span>
            </div>
          </motion.div>

          {/* Right Column: Engineering Approach */}
          <div className="lg:col-span-6 divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {aboutContent.approach.map((item, idx) => (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className="py-5 sm:py-6 flex flex-col sm:flex-row sm:items-baseline gap-3 sm:gap-6 group"
              >
                <span className="font-mono text-xs text-cyan-400/90 tabular-nums shrink-0">
                  {item.number}
                </span>
                <div>
                  <h3 className="font-display text-base sm:text-lg font-medium text-slate-100 group-hover:text-cyan-300 transition-colors mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{item.detail}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
