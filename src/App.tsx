import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Hackathons } from './components/Hackathons';
import { Journey } from './components/Journey';
import { GitHubShowcase } from './components/GitHubShowcase';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';
import { LoadingScreen } from './components/LoadingScreen';

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [highlightLinkedIn, setHighlightLinkedIn] = useState(false);

  const handleLinkedInPlaceholderClick = () => {
    setHighlightLinkedIn(true);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
    window.setTimeout(() => setHighlightLinkedIn(false), 2600);
  };

  return (
    <div className="min-h-screen bg-[#06080C] text-slate-100 flex flex-col">
      <LoadingScreen />
      <Navbar onOpenResume={() => setResumeOpen(true)} />

      <main className="flex-1">
        <Hero
          onOpenResume={() => setResumeOpen(true)}
          onLinkedInClick={handleLinkedInPlaceholderClick}
        />
        <About />
        <Skills />
        <Projects />
        <Hackathons />
        <Journey />
        <GitHubShowcase />
        <Contact highlightLinkedInPlaceholder={highlightLinkedIn} />
      </main>

      <Footer onLinkedInClick={handleLinkedInPlaceholderClick} />

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
