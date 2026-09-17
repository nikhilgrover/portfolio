import React from 'react';
import { SKILL_CATEGORIES } from '../data/skillsData';
import { Cpu, Terminal, Shield, Check, Zap, Flame } from 'lucide-react';

export const SkillsSection: React.FC = () => {
  return (
    <section id="skills" className="py-20 border-t border-zinc-900 bg-zinc-950/50 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/10 text-amber-400 border border-amber-400/20 text-xs font-mono font-bold uppercase mb-3">
            <Cpu className="w-3.5 h-3.5" />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight mb-4">
            Tech Arsenal &amp; Stack
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 max-w-2xl">
            A comprehensive overview of production-hardened languages, distributed frameworks, and cloud infrastructure tools.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SKILL_CATEGORIES.map((category) => (
            <div
              key={category.title}
              className="p-6 rounded-2xl border border-zinc-800 bg-zinc-900/60 backdrop-blur-sm flex flex-col justify-between"
            >
              <h3 className="text-base font-bold text-white mb-4 pb-2 border-b border-zinc-800 flex items-center justify-between">
                <span>{category.title}</span>
                <span className="text-xs font-mono text-zinc-500 font-normal">
                  {category.skills.length} skills
                </span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="p-3 rounded-xl bg-zinc-950/70 border border-zinc-800/80 hover:border-zinc-700 transition-colors flex flex-col justify-between"
                  >
                    <div className="flex items-center justify-between gap-1 mb-1">
                      <span className="text-xs font-bold text-zinc-100">
                        {skill.name}
                      </span>
                      <span
                        className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded uppercase ${
                          skill.level === 'Expert'
                            ? 'bg-amber-400/10 text-amber-400 border border-amber-400/30'
                            : 'bg-zinc-800 text-zinc-300'
                        }`}
                      >
                        {skill.level}
                      </span>
                    </div>

                    {skill.description && (
                      <p className="text-[11px] text-zinc-400 leading-tight">
                        {skill.description}
                      </p>
                    )}

                    <span className="text-[10px] font-mono text-zinc-500 mt-2">
                      {skill.years}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
