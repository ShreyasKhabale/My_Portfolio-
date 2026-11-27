import { useState, useEffect } from 'react';
import { FileText, Menu, X } from 'lucide-react';
import { profileConfig } from '../data/portfolioData';
import { TubelightNav } from './ui/tubelight-navbar';
import { Magnetic } from './ui/magnetic';

const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Journey', href: '#journey' },
  { label: 'GitHub', href: '#github' },
  { label: 'Contact', href: '#contact' },
];

interface NavbarProps {
  onOpenResume: () => void;
}

export function Navbar({ onOpenResume }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('#about');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.href.replace('#', ''));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavClick = (href: string) => {
    setActiveSection(href);
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 inset-x-0 z-40 px-4 sm:px-6 pt-3 pointer-events-none no-print">
      <div
        className={`pointer-events-auto max-w-[1160px] mx-auto px-4 sm:px-6 h-14 sm:h-16 rounded-2xl border transition-all duration-200 flex items-center justify-between gap-6 ${
          scrolled
            ? 'bg-[#070B14]/88 backdrop-blur-xl border-white/[0.11] shadow-[0_12px_40px_rgba(0,0,0,0.55)]'
            : 'bg-[#070B14]/65 backdrop-blur-lg border-white/[0.08]'
        }`}
      >
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
            setMobileMenuOpen(false);
          }}
          className="font-display text-base sm:text-lg font-semibold tracking-tight text-slate-100 hover:text-cyan-300 transition-colors whitespace-nowrap shrink-0"
        >
          {profileConfig.shortName}
        </a>

        {/* Zone 2: 21st.dev TubelightNav floating links */}
        <TubelightNav
          items={NAV_ITEMS}
          activeHref={activeSection}
          onItemClick={handleNavClick}
        />

        {/* Zone 3: Single primary action (+ mobile menu trigger) */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden md:block">
            <Magnetic intensity={0.25}>
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#04060B] bg-cyan-400 hover:bg-cyan-300 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Resume</span>
              </button>
            </Magnetic>
          </div>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-white/[0.1] bg-white/[0.03] text-slate-200 hover:text-cyan-300 hover:border-cyan-400/40 transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="pointer-events-auto md:hidden max-w-[1160px] mx-auto mt-2 rounded-2xl bg-[#070B14]/95 backdrop-blur-xl border border-white/[0.1] px-4 py-4 shadow-2xl">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className="min-h-[44px] flex items-center px-3 rounded-lg text-sm font-medium text-slate-300 hover:text-cyan-300 hover:bg-white/[0.04] transition-colors"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="mt-2 min-h-[44px] flex items-center justify-center gap-2 px-4 rounded-lg text-sm font-semibold text-[#04060B] bg-cyan-400 hover:bg-cyan-300 transition-colors"
            >
              <FileText className="w-4 h-4" aria-hidden="true" />
              <span>Resume</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
