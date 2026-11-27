import { motion } from 'motion/react';
import { ArrowRight, Compass, Download, Github, Linkedin, Trophy } from 'lucide-react';
import { profileConfig } from '../data/portfolioData';
import { AuroraBackground } from './ui/aurora-background';
import { Spotlight } from './ui/spotlight';
import { TextShimmer } from './ui/text-shimmer';
import { FlipWords } from './ui/flip-words';
import { ShimmerButton } from './ui/shimmer-button';
import { Magnetic } from './ui/magnetic';
import { HeroWorkspace } from './HeroWorkspace';

interface HeroProps {
  onOpenResume: () => void;
  onLinkedInClick: () => void;
}

export function Hero({ onOpenResume, onLinkedInClick }: HeroProps) {
  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <AuroraBackground
      id="top"
      className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 overflow-hidden border-b border-white/[0.07]"
    >
      {/* 21st.dev Aceternity SVG Beam Spotlight */}
      <Spotlight className="-top-40 left-0 md:left-48 md:-top-24" fill="#22D3EE" />

      {/* Secondary atmospheric blue/violet glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 right-0 w-[520px] h-[520px] rounded-full bg-blue-600/[0.08] blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-55 [mask-image:linear-gradient(to_bottom,black_25%,transparent_95%)]"
      />

      <div className="relative z-10 max-w-[1200px] mx-auto w-full px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Typographic Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-between"
          >
            <div>
              {/* Animated availability indicator using 21st.dev TextShimmer */}
              <div className="inline-flex items-center gap-2 text-xs font-medium mb-5">
                <Compass className="w-3.5 h-3.5 text-cyan-400 shrink-0" aria-hidden="true" />
                <TextShimmer duration={3.2} spread={2.2}>
                  {profileConfig.availabilityText}
                </TextShimmer>
              </div>

              <p className="text-sm sm:text-base font-medium text-slate-300 mb-2.5">
                {profileConfig.fullName}
              </p>

              <h1
                className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-slate-50 leading-[1.06] mb-5"
                style={{ textWrap: 'balance' }}
              >
                Building{' '}
                <span className="bg-gradient-to-r from-cyan-300 via-sky-400 to-violet-400 bg-clip-text text-transparent">
                  Intelligent Solutions
                </span>{' '}
                Through Code.
              </h1>

              <p className="text-base sm:text-lg font-medium text-cyan-300/95 mb-4">
                {profileConfig.subtitle}
              </p>

              <p className="text-slate-400 text-base leading-relaxed max-w-xl mb-6">
                Second-Year B.Tech Information Technology student at{' '}
                <span className="text-slate-200 font-medium">{profileConfig.institution}</span>.{' '}
                {profileConfig.intro}
              </p>

              {/* Animated Focus Areas using 21st.dev FlipWords */}
              <div className="flex items-center gap-2.5 mb-8 text-sm">
                <span className="text-slate-500 shrink-0">Focused on</span>
                <span className="text-slate-600" aria-hidden="true">
                  /
                </span>
                <FlipWords
                  words={profileConfig.focusAreas}
                  duration={2600}
                  className="font-medium text-cyan-200"
                />
              </div>
            </div>

            {/* Action Controls using 21st.dev ShimmerButton & Magnetic */}
            <div className="space-y-4 pt-2">
              <div className="flex flex-wrap items-center gap-3.5">
                <Magnetic intensity={0.22}>
                  <ShimmerButton
                    type="button"
                    onClick={scrollToProjects}
                    shimmerColor="#22D3EE"
                    background="linear-gradient(135deg, #0D1E2E 0%, #08101C 100%)"
                    borderRadius="0.5rem"
                    className="px-5 py-3 text-sm text-cyan-100"
                  >
                    <span>View Projects</span>
                    <ArrowRight className="w-4 h-4 text-cyan-300" aria-hidden="true" />
                  </ShimmerButton>
                </Magnetic>

                <Magnetic intensity={0.18}>
                  <button
                    type="button"
                    onClick={onOpenResume}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-slate-200 bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.11] hover:border-cyan-400/45 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Download className="w-4 h-4 text-cyan-400" aria-hidden="true" />
                    <span>Download Resume</span>
                  </button>
                </Magnetic>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <Magnetic intensity={0.28}>
                  <a
                    href={profileConfig.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub Profile"
                    className="inline-flex items-center justify-center gap-2 px-3.5 py-2 text-xs font-medium text-slate-300 hover:text-cyan-300 bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.08] rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    <Github className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                </Magnetic>

                {profileConfig.linkedinUrl ? (
                  <Magnetic intensity={0.28}>
                    <a
                      href={profileConfig.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn Profile"
                      className="inline-flex items-center justify-center gap-2 px-3.5 py-2 text-xs font-medium text-slate-300 hover:text-cyan-300 bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.08] rounded-lg transition-colors whitespace-nowrap shrink-0"
                    >
                      <Linkedin className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>LinkedIn</span>
                    </a>
                  </Magnetic>
                ) : (
                  <button
                    type="button"
                    onClick={onLinkedInClick}
                    aria-label="LinkedIn Profile Placeholder"
                    className="inline-flex items-center justify-center gap-2 px-3.5 py-2 text-xs font-medium text-slate-400 hover:text-cyan-300 bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.08] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Linkedin className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>LinkedIn</span>
                  </button>
                )}

                <Magnetic intensity={0.28}>
                  <a
                    href={profileConfig.unstopUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Unstop Profile"
                    className="inline-flex items-center justify-center gap-2 px-3.5 py-2 text-xs font-medium text-slate-300 hover:text-cyan-300 bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.08] rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    <Trophy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Unstop</span>
                  </a>
                </Magnetic>
              </div>
            </div>
          </motion.div>

          {/* Right Interactive Developer Workspace Composition */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <HeroWorkspace />
          </motion.div>
        </div>
      </div>
    </AuroraBackground>
  );
}
