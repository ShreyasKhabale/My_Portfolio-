import { Github, Linkedin, Trophy } from 'lucide-react';
import { profileConfig } from '../data/portfolioData';

const FOOTER_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Journey', href: '#journey' },
  { label: 'GitHub', href: '#github' },
  { label: 'Contact', href: '#contact' },
];

interface FooterProps {
  onLinkedInClick: () => void;
}

export function Footer({ onLinkedInClick }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.08] bg-[#05070A] py-12 no-print">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-white/[0.06]">
          <div>
            <p className="font-display text-lg font-semibold text-slate-100 mb-1">
              {profileConfig.fullName}
            </p>
            <p className="text-xs text-slate-400">
              {profileConfig.academicYear} · {profileConfig.institution}
            </p>
          </div>

          <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="text-xs font-medium text-slate-400 hover:text-cyan-300 transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={profileConfig.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="w-9 h-9 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] hover:border-cyan-400/40 flex items-center justify-center text-slate-300 hover:text-cyan-300 transition-colors"
            >
              <Github className="w-4 h-4" aria-hidden="true" />
            </a>

            {profileConfig.linkedinUrl ? (
              <a
                href={profileConfig.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="w-9 h-9 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] hover:border-cyan-400/40 flex items-center justify-center text-slate-300 hover:text-cyan-300 transition-colors"
              >
                <Linkedin className="w-4 h-4" aria-hidden="true" />
              </a>
            ) : (
              <button
                type="button"
                onClick={onLinkedInClick}
                aria-label="LinkedIn Placeholder"
                className="w-9 h-9 rounded-lg bg-white/[0.03] hover:bg-white/[0.07] border border-white/[0.08] flex items-center justify-center text-slate-400 hover:text-cyan-300 transition-colors cursor-pointer"
              >
                <Linkedin className="w-4 h-4" aria-hidden="true" />
              </button>
            )}

            <a
              href={profileConfig.unstopUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Unstop Profile"
              className="w-9 h-9 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] hover:border-cyan-400/40 flex items-center justify-center text-slate-300 hover:text-cyan-300 transition-colors"
            >
              <Trophy className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-500">
          <p className="tabular-nums">
            &copy; {currentYear} {profileConfig.fullName}.
          </p>
          <p className="text-slate-400">Designed &amp; Built with curiosity.</p>
        </div>
      </div>
    </footer>
  );
}
