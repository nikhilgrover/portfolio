import React from 'react';
import { PROFILE } from '../data/profileData';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { ArrowUp, Mail, Heart, Sparkles } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full border-t border-zinc-900 bg-zinc-950 py-10 text-xs font-mono text-zinc-500">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Left: Branding */}
        <div className="flex flex-col items-center sm:items-start gap-1">
          <p className="text-zinc-300 font-bold">
            &copy; {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
          </p>
          <p className="text-[11px] text-zinc-500">
            Engineered with React 19, TypeScript, Tailwind CSS &bull; Deployed to Firebase Hosting
          </p>
        </div>

        {/* Right: Quick back to top */}
        <div className="flex items-center gap-4">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-zinc-300 transition-colors"
          >
            GitHub
          </a>
          <span>&bull;</span>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-zinc-300 transition-colors"
          >
            LinkedIn
          </a>
          <span>&bull;</span>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1 hover:text-amber-400 transition-colors"
            title="Scroll to top of page"
          >
            <span>Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
