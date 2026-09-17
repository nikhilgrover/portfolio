import React, { useState } from 'react';
import { PROFILE } from '../data/profileData';
import { 
  ArrowRight, 
  Terminal, 
  Copy, 
  Check, 
  MapPin, 
  Sparkles, 
  ShieldCheck, 
  Server,
  Layers
} from 'lucide-react';

export const Hero: React.FC = () => {
  const [copiedCurl, setCopiedCurl] = useState(false);
  const curlCommand = "curl -s https://raw.githubusercontent.com/nikhilgrover/portfolio/main/profile.json | jq .";

  const handleCopyCurl = () => {
    navigator.clipboard.writeText(curlCommand);
    setCopiedCurl(true);
    setTimeout(() => setCopiedCurl(false), 2000);
  };

  return (
    <section id="about" className="relative pt-32 pb-20 overflow-hidden">
      {/* Ambient background glow effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-amber-500/10 via-amber-400/5 to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[300px] h-[300px] bg-sky-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10 flex flex-col items-center text-center">
        {/* Status Pill */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900/90 border border-zinc-800 text-zinc-300 text-xs font-mono shadow-sm mb-6 animate-fade-in">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          <span className="text-emerald-400 font-bold uppercase">{PROFILE.status}</span>
          <span className="text-zinc-600">|</span>
          <span className="flex items-center gap-1 text-zinc-400">
            <MapPin className="w-3 h-3 text-rose-400" />
            {PROFILE.location}
          </span>
        </div>

        {/* Hero Title & Subtitle */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-black text-white tracking-tight leading-[1.1] mb-6">
          Hello, I&apos;m{' '}
          <span className="bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 bg-clip-text text-transparent">
            {PROFILE.name}
          </span>
          .
        </h1>

        <p className="text-lg sm:text-2xl text-zinc-200 font-semibold max-w-3xl mb-4 leading-snug">
          {PROFILE.role} &amp; Distributed Systems Architect
        </p>

        <p className="text-sm sm:text-base text-zinc-400 max-w-2xl leading-relaxed mb-8">
          {PROFILE.bio}
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3.5 mb-12">
          <a
            href="#projects"
            className="flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-zinc-950 font-extrabold text-sm shadow-[0_0_20px_rgba(251,191,36,0.3)] transition-all hover:scale-[1.02]"
          >
            <span>Explore Architecture &amp; Projects</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          <a
            href="#resume"
            className="flex items-center gap-2 px-5 py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-200 font-bold text-sm transition-all hover:border-zinc-500"
          >
            <Server className="w-4 h-4 text-amber-400" />
            <span>Interactive Resume</span>
          </a>

          <a
            href="#contact"
            className="px-5 py-3 rounded-xl bg-zinc-950 hover:bg-zinc-900 border border-zinc-800 text-zinc-300 font-bold text-sm transition-all"
          >
            Get In Touch
          </a>
        </div>

        {/* Interactive CLI Curl Snippet Box */}
        <div className="w-full max-w-2xl bg-zinc-950/90 rounded-xl border border-zinc-800 p-3 sm:p-4 text-left font-mono text-xs shadow-2xl mb-12 flex items-center justify-between gap-3 group">
          <div className="flex items-center gap-2 min-w-0 flex-1 overflow-x-auto text-zinc-300">
            <span className="text-amber-400 font-bold select-none">$</span>
            <span className="text-zinc-200 select-all whitespace-nowrap">{curlCommand}</span>
          </div>

          <button
            onClick={handleCopyCurl}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-zinc-900 border border-zinc-700/80 text-zinc-300 hover:text-white hover:bg-zinc-800 shrink-0 text-[11px] font-mono transition-colors"
            title="Copy command to clipboard"
          >
            {copiedCurl ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400 font-bold">COPIED</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-zinc-400" />
                <span>COPY</span>
              </>
            )}
          </button>
        </div>

        {/* Key Engineering Metrics Bar */}
        <div className="w-full grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 max-w-4xl">
          {PROFILE.stats.map((stat, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl bg-zinc-900/50 border border-zinc-800/80 backdrop-blur-sm flex flex-col items-center justify-center text-center"
            >
              <span className="text-2xl sm:text-3xl font-black text-amber-400 font-mono tracking-tight">
                {stat.value}
              </span>
              <span className="text-xs font-bold text-zinc-200 mt-1">
                {stat.label}
              </span>
              {stat.helper && (
                <span className="text-[10px] text-zinc-500 font-mono mt-0.5">
                  {stat.helper}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
