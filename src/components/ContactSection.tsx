import React, { useState } from 'react';
import { PROFILE } from '../data/profileData';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { 
  Mail, 
   
   
  Copy, 
  Check, 
  MapPin, 
  Send, 
  Sparkles,
  ArrowUpRight
} from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="contact" className="py-20 border-t border-zinc-900 bg-zinc-950 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="p-8 sm:p-12 rounded-3xl border border-zinc-800 bg-gradient-to-b from-zinc-900/80 to-zinc-950 shadow-2xl relative overflow-hidden text-center flex flex-col items-center">
          {/* Subtle glow */}
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-48 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/10 text-amber-400 border border-amber-400/20 text-xs font-mono font-bold uppercase mb-4">
            <Send className="w-3.5 h-3.5" />
            <span>Let&apos;s Connect</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight mb-4">
            Ready to Build at Scale?
          </h2>

          <p className="text-sm sm:text-base text-zinc-400 max-w-xl mb-8 leading-relaxed">
            I am always interested in discussing distributed systems, real-time data streaming architectures, and Senior/Staff engineering opportunities.
          </p>

          {/* Email Action Box */}
          <div className="flex flex-wrap items-center justify-center gap-3 w-full max-w-md mb-8">
            <a
              href={`mailto:${PROFILE.email}`}
              className="flex-1 min-w-[200px] flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-zinc-950 font-extrabold text-sm shadow-[0_0_20px_rgba(251,191,36,0.3)] transition-all hover:scale-[1.02]"
            >
              <Mail className="w-4 h-4" />
              <span>Send Me an Email</span>
            </a>

            <button
              onClick={handleCopyEmail}
              className="flex items-center gap-2 px-4 py-3.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-200 text-sm font-semibold transition-all"
              title="Copy email address"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span className="text-emerald-400 font-bold">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-zinc-400" />
                  <span>Copy Email</span>
                </>
              )}
            </button>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4 pt-6 border-t border-zinc-800/80 text-xs font-mono">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-zinc-400 hover:text-white transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
              <span>github.com/{PROFILE.githubUsername}</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>

            <span className="text-zinc-700">•</span>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-zinc-400 hover:text-white transition-colors"
            >
              <LinkedinIcon className="w-4 h-4" />
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
