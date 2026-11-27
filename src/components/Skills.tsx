import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Braces,
  Brain,
  Cloud,
  Code2,
  Cpu,
  Database,
  FileSpreadsheet,
  GitBranch,
  Globe,
  MapPin,
  Server,
  Smartphone,
  Terminal,
  Wrench,
} from 'lucide-react';
import { skillCategories, skillsData, type SkillCategory } from '../data/portfolioData';
import { GlowingEffect } from './ui/glowing-effect';

function SkillIcon({ iconKey }: { iconKey: string }) {
  const cls = 'w-4 h-4 text-cyan-400 shrink-0';
  switch (iconKey) {
    case 'python':
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M12 3c-3.3 0-3 1.4-3 1.4V7h6v1H7.5C5.6 8 4 9.3 4 12s1.3 4 3.2 4H9v-2.2c0-1.5 1.2-2.8 2.8-2.8h4.4c1.5 0 2.8-1.2 2.8-2.8V5.8C19 4.2 17.6 3 15.8 3H12z" />
          <path d="M12 21c3.3 0 3-1.4 3-1.4V17H9v-1h7.5c1.9 0 3.5-1.3 3.5-4s-1.3-4-3.2-4H15v2.2c0 1.5-1.2 2.8-2.8 2.8H7.8C6.3 13 5 14.2 5 15.8v2.4C5 19.8 6.4 21 8.2 21H12z" />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <circle cx="12" cy="12" r="2" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9" ry="3.5" />
          <ellipse cx="12" cy="12" rx="9" ry="3.5" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9" ry="3.5" transform="rotate(120 12 12)" />
        </svg>
      );
    case 'kotlin':
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <polygon points="4,4 20,4 12,12 20,20 4,20" />
        </svg>
      );
    case 'nextjs':
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M9 16V8l8 10" />
          <path d="M15 8v4" />
        </svg>
      );
    case 'c':
    case 'cpp':
      return <Terminal className={cls} aria-hidden="true" />;
    case 'html':
    case 'css':
    case 'js':
      return <Code2 className={cls} aria-hidden="true" />;
    case 'flask':
    case 'fastapi':
    case 'api':
      return <Server className={cls} aria-hidden="true" />;
    case 'compose':
    case 'material':
      return <Smartphone className={cls} aria-hidden="true" />;
    case 'nlp':
    case 'sklearn':
      return <Brain className={cls} aria-hidden="true" />;
    case 'ai':
    case 'aistudio':
      return <Cpu className={cls} aria-hidden="true" />;
    case 'postgres':
    case 'neon':
      return <Database className={cls} aria-hidden="true" />;
    case 'postgis':
      return <MapPin className={cls} aria-hidden="true" />;
    case 'git':
    case 'github':
      return <GitBranch className={cls} aria-hidden="true" />;
    case 'cloudflare':
      return <Cloud className={cls} aria-hidden="true" />;
    case 'excel':
      return <FileSpreadsheet className={cls} aria-hidden="true" />;
    case 'replit':
      return <Globe className={cls} aria-hidden="true" />;
    case 'androidstudio':
      return <Wrench className={cls} aria-hidden="true" />;
    default:
      return <Braces className={cls} aria-hidden="true" />;
  }
}

export function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory>('All');

  const filteredSkills =
    selectedCategory === 'All'
      ? skillsData
      : skillsData.filter((skill) => skill.category === selectedCategory);

  return (
    <section
      id="skills"
      className="py-20 sm:py-24 border-b border-white/[0.06] bg-[#060911]"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-medium text-cyan-400 mb-3">Technical Skills</p>
            <h2
              className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-100"
              style={{ textWrap: 'balance' }}
            >
              Core Stack &amp; Engineering Capabilities
            </h2>
          </div>
          <p className="text-sm text-slate-400 max-w-md">
            Organized across programming foundations, web &amp; mobile interfaces, backend APIs,
            AI/ML workflows, and geospatial data systems.
          </p>
        </div>

        {/* Interactive Category Filter Controls */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#0A0F1A] border border-white/[0.09] rounded-xl mb-10"
        >
          {skillCategories.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-cyan-400 text-[#04060B] font-semibold'
                    : 'text-slate-400 hover:text-slate-100 hover:bg-white/[0.04]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredSkills.map((skill) => (
            <motion.div
              key={`${skill.category}-${skill.name}`}
              layout
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="group relative p-4 rounded-xl bg-[#0A0F1A] border border-white/[0.08] hover:border-cyan-400/40 transition-colors"
            >
              <GlowingEffect proximity={40} inactiveZone={0.4} spread={24} borderWidth={1} />
              <div className="relative z-10">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="w-8 h-8 rounded-lg bg-cyan-400/[0.08] border border-cyan-400/20 flex items-center justify-center group-hover:bg-cyan-400/[0.15] transition-colors">
                    <SkillIcon iconKey={skill.iconKey} />
                  </div>
                  <span className="text-[11px] font-medium text-slate-500">
                    {skill.category}
                  </span>
                </div>
                <h3 className="font-display text-base font-medium text-slate-100 group-hover:text-cyan-300 transition-colors mb-1">
                  {skill.name}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">{skill.context}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
