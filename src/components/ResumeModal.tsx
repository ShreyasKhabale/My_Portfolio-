import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Download, Printer, X } from 'lucide-react';
import {
  achievementsData,
  profileConfig,
  projectsData,
  skillsData,
} from '../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (open) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  const handleDownloadMarkdown = () => {
    const categories = Array.from(new Set(skillsData.map((s) => s.category)));
    const skillsLines = categories.map((cat) => {
      const items = skillsData
        .filter((s) => s.category === cat)
        .map((s) => s.name)
        .join(', ');
      return `- **${cat}:** ${items}`;
    });

    const projectLines = projectsData.map((p) => {
      const links = [
        p.githubUrl ? `GitHub: ${p.githubUrl}` : '',
        p.liveDemoUrl ? `Live Demo: ${p.liveDemoUrl}` : '',
      ]
        .filter(Boolean)
        .join(' | ');
      return [
        `### ${p.title} — ${p.tagline}`,
        p.description,
        `Technologies: ${p.technologies.join(', ')}`,
        links ? links : '',
      ]
        .filter(Boolean)
        .join('\n');
    });

    const content = [
      `# ${profileConfig.fullName}`,
      `${profileConfig.subtitle}`,
      `${profileConfig.academicYear} | ${profileConfig.institution}`,
      [
        profileConfig.email ? `Email: ${profileConfig.email}` : '',
        `GitHub: ${profileConfig.githubUrl}`,
        profileConfig.linkedinUrl ? `LinkedIn: ${profileConfig.linkedinUrl}` : '',
        profileConfig.unstopUrl ? `Unstop: ${profileConfig.unstopUrl}` : '',
      ]
        .filter(Boolean)
        .join(' | '),
      '',
      '## Technical Skills',
      ...skillsLines,
      '',
      '## Featured Projects',
      ...projectLines,
      '',
      '## Hackathons & Achievements',
      ...achievementsData.map(
        (a) => `- **${a.event}** (${a.outcome}): ${a.summary}`
      ),
    ].join('\n');

    const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'Shreyas_Khabale_Resume_Summary.md';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);
  };

  const groupedSkills = Array.from(new Set(skillsData.map((s) => s.category))).map(
    (category) => ({
      category,
      items: skillsData.filter((s) => s.category === category).map((s) => s.name),
    })
  );

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="print-only-resume relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#0B0F16] border border-white/[0.12] p-6 sm:p-8 shadow-2xl"
          >
            {/* Top Action Bar */}
            <div className="no-print flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-white/[0.08]">
              <span className="text-xs font-medium text-cyan-400">
                Resume Summary Preview
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#06080C] bg-cyan-400 hover:bg-cyan-300 rounded-lg transition-colors cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Print / Save PDF</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadMarkdown}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-200 bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] rounded-lg transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Download .md</span>
                </button>
                <button
                  type="button"
                  aria-label="Close resume preview"
                  onClick={onClose}
                  className="w-9 h-9 rounded-lg bg-white/[0.04] hover:bg-white/[0.1] border border-white/[0.1] flex items-center justify-center text-slate-300 hover:text-cyan-300 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Printable Resume Document */}
            <div className="space-y-6">
              <div className="pb-4 border-b border-white/[0.08]">
                <h3
                  id="resume-modal-title"
                  className="font-display text-2xl font-semibold text-slate-100"
                >
                  {profileConfig.fullName}
                </h3>
                <p className="text-sm text-cyan-400 font-medium mt-1">
                  {profileConfig.subtitle}
                </p>
                <p className="text-xs text-slate-400 mt-1">
                  {profileConfig.academicYear} · {profileConfig.institution}
                </p>
                <p className="text-xs text-slate-400 mt-1 flex flex-wrap gap-x-2 gap-y-1">
                  {profileConfig.email && <span>{profileConfig.email}</span>}
                  {profileConfig.email && <span aria-hidden="true">·</span>}
                  <span>{profileConfig.githubUrl}</span>
                  {profileConfig.linkedinUrl && <span aria-hidden="true">·</span>}
                  {profileConfig.linkedinUrl && <span>{profileConfig.linkedinUrl}</span>}
                  {profileConfig.unstopUrl && <span aria-hidden="true">·</span>}
                  {profileConfig.unstopUrl && <span>{profileConfig.unstopUrl}</span>}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
                  Technical Skills
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                  {groupedSkills.map((group) => (
                    <div key={group.category} className="text-slate-300">
                      <span className="font-semibold text-slate-100">
                        {group.category}:{' '}
                      </span>
                      <span className="text-slate-400">{group.items.join(', ')}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
                  Featured Projects
                </h4>
                <div className="space-y-4">
                  {projectsData.map((project) => (
                    <div key={project.id}>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="text-sm font-semibold text-slate-100">
                          {project.title}
                        </p>
                        <p className="text-xs text-slate-400">
                          {project.technologies.join(' · ')}
                        </p>
                      </div>
                      <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                        {project.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                  Hackathons &amp; Achievements
                </h4>
                {achievementsData.map((item) => (
                  <div key={item.id} className="text-xs text-slate-300">
                    <span className="font-semibold text-slate-100">{item.event}</span> —{' '}
                    {item.outcome}. {item.summary}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
