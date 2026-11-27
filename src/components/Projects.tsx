import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Check, ExternalLink, Github, Users, X } from 'lucide-react';
import {
  projectCategories,
  projectsData,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData';
import { BentoGrid, BentoGridItem } from './ui/bento-grid';
import { BorderBeam } from './ui/border-beam';
import { ProjectVisual } from './ProjectVisuals';

export function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    selectedCategory === 'All'
      ? projectsData
      : projectsData.filter((project) => project.category === selectedCategory);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    if (activeProject) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [activeProject]);

  return (
    <section
      id="projects"
      className="relative py-20 sm:py-24 border-b border-white/[0.06] bg-gradient-to-b from-[#060911] via-[#070B14] to-[#05080F]"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-medium text-cyan-400 mb-3">Featured Projects</p>
            <h2
              className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-100"
              style={{ textWrap: 'balance' }}
            >
              Selected Software &amp; Systems Builds
            </h2>
          </div>

          {/* Interactive Project Filter */}
          <div
            role="tablist"
            aria-label="Filter projects by domain"
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#0A0F1A] border border-white/[0.09] rounded-xl self-start lg:self-auto"
          >
            {projectCategories.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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
        </div>

        {/* Projects Bento Grid */}
        <BentoGrid>
          {filteredProjects.map((project, index) => {
            const isHeroSpan =
              selectedCategory === 'All' && index === 0 && project.featured;

            return (
              <BentoGridItem
                key={project.id}
                delay={index * 0.04}
                className={isHeroSpan ? 'lg:col-span-2 relative' : ''}
              >
                {isHeroSpan && (
                  <BorderBeam size={160} duration={10} colorFrom="#22D3EE" colorTo="#3B82F6" />
                )}
                <div
                  className={`flex flex-col h-full ${
                    isHeroSpan ? 'lg:grid lg:grid-cols-12' : ''
                  }`}
                >
                  {/* Domain-Authentic Interactive UI Preview */}
                  <div
                    className={`relative overflow-hidden border-b ${
                      isHeroSpan
                        ? 'lg:col-span-6 lg:border-b-0 lg:border-r border-white/[0.08]'
                        : 'border-white/[0.08]'
                    }`}
                  >
                    <ProjectVisual projectId={project.id} />
                  </div>

                  {/* Project Body */}
                  <div
                    className={`p-6 sm:p-7 flex flex-col justify-between flex-1 ${
                      isHeroSpan ? 'lg:col-span-6' : ''
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2 text-xs text-slate-400 mb-2.5">
                        <span className="text-cyan-400 font-medium">{project.category}</span>
                        {project.featured && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-slate-300">Flagship Build</span>
                          </>
                        )}
                        {project.teamMembers && project.teamMembers.length > 0 && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>Team Build</span>
                          </>
                        )}
                      </div>

                      <h3 className="font-display text-xl sm:text-2xl font-semibold text-slate-100 tracking-tight mb-1.5">
                        <button
                          type="button"
                          onClick={() => setActiveProject(project)}
                          className="text-left hover:text-cyan-300 transition-colors cursor-pointer"
                        >
                          {project.title}
                        </button>
                      </h3>

                      <p className="text-xs sm:text-sm font-medium text-slate-300 mb-3">
                        {project.tagline}
                      </p>

                      <p className="text-sm text-slate-400 leading-relaxed mb-5">
                        {project.description}
                      </p>

                      <ul className="space-y-1.5 mb-5">
                        {project.features.slice(0, isHeroSpan ? 5 : 4).map((feature) => (
                          <li
                            key={feature}
                            className="flex items-start gap-2 text-xs text-slate-300"
                          >
                            <Check
                              className="w-3.5 h-3.5 text-cyan-400 mt-0.5 shrink-0"
                              aria-hidden="true"
                            />
                            <span>{feature}</span>
                          </li>
                        ))}
                        {project.features.length > (isHeroSpan ? 5 : 4) && (
                          <li className="text-xs text-slate-500 pl-5">
                            +{project.features.length - (isHeroSpan ? 5 : 4)} additional capabilities
                          </li>
                        )}
                      </ul>

                      {project.teamMembers && project.teamMembers.length > 0 && (
                        <div className="flex items-center gap-2 text-xs text-slate-400 mb-5">
                          <Users className="w-3.5 h-3.5 text-cyan-400 shrink-0" aria-hidden="true" />
                          <span>Team: {project.teamMembers.join(', ')}</span>
                        </div>
                      )}
                    </div>

                    {/* Tech Stack & Actions */}
                    <div className="pt-4 border-t border-white/[0.07] space-y-4">
                      <div className="flex flex-wrap gap-1.5">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 text-[11px] font-medium text-slate-200 bg-white/[0.04] border border-white/[0.09] rounded-md"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setActiveProject(project)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-100 bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] hover:border-cyan-400/40 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <span>Project Details</span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-cyan-400" aria-hidden="true" />
                        </button>

                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-300 hover:text-cyan-300 bg-transparent hover:bg-white/[0.04] border border-white/[0.08] rounded-lg transition-colors whitespace-nowrap shrink-0"
                          >
                            <Github className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>GitHub</span>
                          </a>
                        )}

                        {project.liveDemoUrl && (
                          <a
                            href={project.liveDemoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#04060B] bg-cyan-400 hover:bg-cyan-300 rounded-lg transition-colors whitespace-nowrap shrink-0"
                          >
                            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Live Demo</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </BentoGridItem>
            );
          })}
        </BentoGrid>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md"
            onClick={() => setActiveProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 12 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#080C15] border border-white/[0.12] shadow-2xl"
            >
              <button
                type="button"
                aria-label="Close project details"
                onClick={() => setActiveProject(null)}
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-lg bg-[#04060B]/85 border border-white/[0.14] text-slate-200 hover:text-cyan-300 hover:border-cyan-400/50 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="border-b border-white/[0.08]">
                <ProjectVisual projectId={activeProject.id} />
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex items-center gap-2 text-xs text-cyan-400 font-medium mb-2">
                  <span>{activeProject.category}</span>
                  {activeProject.teamMembers && activeProject.teamMembers.length > 0 && (
                    <>
                      <span className="text-slate-600" aria-hidden="true">
                        ·
                      </span>
                      <span className="text-slate-400">Collaborative Project</span>
                    </>
                  )}
                </div>

                <h3
                  id="project-modal-title"
                  className="font-display text-2xl sm:text-3xl font-semibold text-slate-100 mb-2"
                >
                  {activeProject.title}
                </h3>

                <p className="text-sm font-medium text-slate-300 mb-4">
                  {activeProject.tagline}
                </p>

                <p className="text-sm sm:text-base text-slate-400 leading-relaxed mb-6">
                  {activeProject.description}
                </p>

                <div className="mb-6">
                  <h4 className="text-xs font-semibold text-slate-200 mb-3">
                    Implemented &amp; Core Features
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {activeProject.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-sm text-slate-300"
                      >
                        <Check
                          className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {activeProject.teamMembers && activeProject.teamMembers.length > 0 && (
                  <div className="mb-6 pt-4 border-t border-white/[0.08]">
                    <h4 className="text-xs font-semibold text-slate-200 mb-2">Team Members</h4>
                    <p className="text-sm text-slate-400">
                      Built alongside {activeProject.teamMembers.join(' and ')}.
                    </p>
                  </div>
                )}

                <div className="pt-5 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-1.5">
                    {activeProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 text-xs font-medium text-slate-300 bg-white/[0.04] border border-white/[0.08] rounded-md"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    {activeProject.githubUrl && (
                      <a
                        href={activeProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-slate-200 bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] rounded-lg transition-colors whitespace-nowrap"
                      >
                        <Github className="w-4 h-4" aria-hidden="true" />
                        <span>View on GitHub</span>
                      </a>
                    )}
                    {activeProject.liveDemoUrl && (
                      <a
                        href={activeProject.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#04060B] bg-cyan-400 hover:bg-cyan-300 rounded-lg transition-colors whitespace-nowrap"
                      >
                        <ExternalLink className="w-4 h-4" aria-hidden="true" />
                        <span>Open Live Demo</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
