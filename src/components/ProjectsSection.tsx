import React, { useState } from 'react';
import { PROJECTS, Project } from '../data/projectsData';
import { GithubIcon } from './SocialIcons';
import { 
   
  ExternalLink, 
  Layers, 
  Zap, 
  Cpu, 
  Radio, 
  Binary, 
  CheckCircle2,
  Sparkles,
  ArrowUpRight
} from 'lucide-react';

export const ProjectsSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('ALL');

  const categories = [
    'ALL',
    'Full-Stack & Tools',
    'IoT & Hardware',
    'Infrastructure & DevOps',
    'Real-Time Telemetry',
    'Distributed Systems',
    'Mobile & iOS',
    'Audio & AI'
  ];

  const filteredProjects = PROJECTS.filter((project) => {
    if (activeCategory === 'ALL') return true;
    return project.category === activeCategory;
  });

  return (
    <section id="projects" className="py-20 border-t border-zinc-900 bg-zinc-950/40 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/10 text-amber-400 border border-amber-400/20 text-xs font-mono font-bold uppercase mb-3">
            <Layers className="w-3.5 h-3.5" />
            <span>Engineering Showcase</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight mb-4">
            Featured Systems &amp; Projects
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 max-w-2xl">
            Production systems, interactive full-stack tools, edge homelab infrastructure, and embedded hardware builds engineered for reliability and low-latency performance.
          </p>

          {/* Category Filter Chips */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 mt-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  activeCategory === cat
                    ? 'bg-amber-400 text-zinc-950 shadow font-bold'
                    : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800 hover:border-zinc-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className={`rounded-2xl border bg-zinc-900/70 backdrop-blur p-6 sm:p-7 flex flex-col justify-between transition-all hover:border-zinc-700 hover:shadow-xl ${
                project.featured
                  ? 'border-amber-400/30 ring-1 ring-amber-400/10'
                  : 'border-zinc-800/80'
              }`}
            >
              <div>
                {/* Card Top: Category + Live links */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-2.5 py-1 rounded-md bg-zinc-950 border border-zinc-800 text-[11px] font-mono font-bold text-amber-400 uppercase tracking-wider">
                    {project.category}
                  </span>

                  <div className="flex items-center gap-2">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-400 hover:text-white transition-colors"
                        title="View Source on GitHub"
                      >
                        <GithubIcon className="w-4 h-4" />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-amber-400/10 border border-amber-400/30 text-amber-400 hover:bg-amber-400/20 text-xs font-bold transition-colors"
                        title="Open Live Application"
                      >
                        <span>Live App</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Title & Tagline */}
                <h3 className="text-xl font-bold text-white tracking-tight mb-1">
                  {project.title}
                </h3>
                <p className="text-xs sm:text-sm text-amber-400/90 font-medium mb-3">
                  {project.tagline}
                </p>

                {/* Summary */}
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed mb-4">
                  {project.description}
                </p>

                {/* Key Metrics Chips */}
                <div className="grid grid-cols-3 gap-2 py-3 mb-4 border-y border-zinc-800/80 font-mono text-center">
                  {project.metrics.map((metric, i) => (
                    <div key={i} className="flex flex-col">
                      <span className="text-[10px] text-zinc-500 uppercase">{metric.label}</span>
                      <span className="text-xs font-bold text-zinc-200 mt-0.5">{metric.value}</span>
                    </div>
                  ))}
                </div>

                {/* Architecture Highlights */}
                <div className="space-y-1.5 mb-5 bg-zinc-950/60 p-3 rounded-xl border border-zinc-800/60 text-xs">
                  <span className="text-[11px] font-mono font-bold text-zinc-400 uppercase tracking-wider block mb-1">
                    System Architecture Highlights:
                  </span>
                  {project.architectureHighlights.map((hl, i) => (
                    <div key={i} className="flex items-start gap-2 text-zinc-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                      <span className="leading-snug">{hl}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technologies Pills */}
              <div className="pt-3 border-t border-zinc-800/80 flex flex-wrap items-center gap-1.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-0.5 rounded text-[11px] font-mono font-medium bg-zinc-800/80 text-zinc-300 border border-zinc-700/50"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
