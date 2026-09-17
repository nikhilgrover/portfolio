import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeSection } from './components/ResumeSection';
import { SkillsSection } from './components/SkillsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { TerminalModal } from './components/TerminalModal';

export const App: React.FC = () => {
  const [isTerminalOpen, setIsTerminalOpen] = useState<boolean>(false);

  // Keyboard shortcut to toggle terminal (` or ~)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === '`' || e.key === '~') {
        // Prevent toggle if user is typing in an input
        if (
          document.activeElement?.tagName === 'INPUT' ||
          document.activeElement?.tagName === 'TEXTAREA'
        ) {
          return;
        }
        e.preventDefault();
        setIsTerminalOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0c10] text-zinc-100 flex flex-col antialiased selection:bg-amber-400 selection:text-zinc-950">
      {/* Navigation Bar */}
      <Navbar onOpenTerminal={() => setIsTerminalOpen(true)} />

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        {/* Hero Section */}
        <Hero />

        {/* Featured Projects Showcase */}
        <ProjectsSection />

        {/* Curriculum Vitae & Career Experience */}
        <ResumeSection />

        {/* Technical Capabilities Matrix */}
        <SkillsSection />

        {/* Contact / Get in Touch */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Interactive Systems Terminal Modal */}
      <TerminalModal
        isOpen={isTerminalOpen}
        onClose={() => setIsTerminalOpen(false)}
      />
    </div>
  );
};

export default App;
