import React, { useState } from 'react';
import { RESUME_DATA } from '../data/resumeData';
import { PROFILE } from '../data/profileData';
import { 
  Printer, 
  Download, 
  Briefcase, 
  GraduationCap, 
  CheckCircle2, 
  Sparkles, 
  Calendar, 
  MapPin,
  FileText,
  BadgeCheck
} from 'lucide-react';

export const ResumeSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'EXPERIENCE' | 'EDUCATION' | 'COMPETENCIES'>('EXPERIENCE');

  const handlePrint = () => {
    window.print();
  };

  return (
    <section id="resume" className="py-20 border-t border-zinc-900 bg-zinc-950/80 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Header with Print / Download Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/10 text-amber-400 border border-amber-400/20 text-xs font-mono font-bold uppercase mb-2">
              <FileText className="w-3.5 h-3.5" />
              <span>Curriculum Vitae</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
              Resume &amp; Experience
            </h2>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href="/Nikhil_Grover_Resume.pdf"
              download="Nikhil_Grover_Resume.pdf"
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-zinc-950 font-bold text-xs transition-all shadow-md hover:scale-[1.02]"
              title="Download official PDF resume directly"
            >
              <Download className="w-4 h-4" />
              <span>Download Official PDF</span>
            </a>
            <button
              onClick={handlePrint}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-200 hover:text-white font-bold text-xs transition-all shadow-sm"
              title="Print clean PDF version of resume"
            >
              <Printer className="w-4 h-4 text-amber-400" />
              <span>Print View</span>
            </button>
          </div>
        </div>

        {/* Printable Resume Container */}
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 sm:p-10 shadow-2xl backdrop-blur-sm print:bg-white print:text-black print:border-none print:p-0 print:shadow-none">
          {/* Resume Header for Print */}
          <div className="pb-6 mb-8 border-b border-zinc-800 print:border-zinc-300">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h1 className="text-2xl sm:text-3xl font-black text-white print:text-black tracking-tight">
                  {PROFILE.name}
                </h1>
                <p className="text-sm sm:text-base font-bold text-amber-400 print:text-zinc-800 mt-0.5">
                  {PROFILE.role} &amp; Systems Architect
                </p>
              </div>

              <div className="text-right text-xs text-zinc-400 print:text-zinc-600 font-mono space-y-0.5">
                <p>{PROFILE.location}</p>
                <p>{PROFILE.email}</p>
                <p>{PROFILE.github}</p>
              </div>
            </div>

            {/* Professional Summary */}
            <div className="mt-4 pt-4 border-t border-zinc-800/80 print:border-zinc-200 text-xs sm:text-sm text-zinc-300 print:text-zinc-700 leading-relaxed">
              <span className="font-bold text-white print:text-black block mb-1">Professional Summary</span>
              {RESUME_DATA.summary}
            </div>
          </div>

          {/* Section: Core Competencies */}
          <div className="mb-8">
            <h3 className="text-base font-bold text-white print:text-black flex items-center gap-2 mb-3">
              <BadgeCheck className="w-4 h-4 text-amber-400 print:text-black" />
              <span>Core Architectural Competencies</span>
            </h3>
            <div className="flex flex-wrap gap-2">
              {RESUME_DATA.competencies.map((comp, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 rounded-lg text-xs font-mono font-medium bg-zinc-950/80 print:bg-zinc-100 text-zinc-200 print:text-zinc-900 border border-zinc-800 print:border-zinc-300"
                >
                  {comp}
                </span>
              ))}
            </div>
          </div>

          {/* Section: Professional Experience */}
          <div className="mb-10">
            <h3 className="text-base font-bold text-white print:text-black flex items-center gap-2 mb-5">
              <Briefcase className="w-4 h-4 text-amber-400 print:text-black" />
              <span>Engineering Experience</span>
            </h3>

            <div className="space-y-8 relative before:absolute before:left-2 before:top-3 before:bottom-3 before:w-px before:bg-zinc-800 print:before:bg-zinc-300 pl-6">
              {RESUME_DATA.experience.map((exp) => (
                <div key={exp.id} className="relative group">
                  {/* Timeline Dot */}
                  <div className="absolute -left-[29px] top-1.5 w-3 h-3 rounded-full bg-zinc-950 border-2 border-amber-400 print:border-black" />

                  {/* Role & Company Header */}
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                    <div>
                      <h4 className="text-base font-bold text-white print:text-black">
                        {exp.role}
                      </h4>
                      <p className="text-xs sm:text-sm font-semibold text-amber-400 print:text-zinc-800">
                        {exp.company}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 text-xs font-mono text-zinc-400 print:text-zinc-600">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {exp.period}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  {/* Summary */}
                  <p className="text-xs text-zinc-400 print:text-zinc-600 italic mb-2.5">
                    {exp.description}
                  </p>

                  {/* Achievements with Bolded Metrics */}
                  <ul className="space-y-1.5 text-xs text-zinc-300 print:text-zinc-800 mb-3">
                    {exp.achievements.map((ach, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-amber-400 print:text-black mt-0.5">•</span>
                        <span className="leading-relaxed">{ach}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Skills tags */}
                  <div className="flex flex-wrap gap-1.5 print:hidden">
                    {exp.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2 py-0.5 rounded text-[10px] font-mono bg-zinc-950 text-zinc-400 border border-zinc-800"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section: Education */}
          <div>
            <h3 className="text-base font-bold text-white print:text-black flex items-center gap-2 mb-4">
              <GraduationCap className="w-4 h-4 text-amber-400 print:text-black" />
              <span>Education</span>
            </h3>

            {RESUME_DATA.education.map((edu, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-zinc-950/60 print:bg-transparent border border-zinc-800 print:border-none flex flex-wrap items-center justify-between gap-2"
              >
                <div>
                  <h4 className="text-sm font-bold text-white print:text-black">
                    {edu.degree}
                  </h4>
                  <p className="text-xs text-amber-400 print:text-zinc-800 font-medium">
                    {edu.institution}
                  </p>
                  {edu.honors && (
                    <p className="text-xs text-zinc-400 print:text-zinc-600 mt-0.5">
                      {edu.honors}
                    </p>
                  )}
                </div>

                <div className="text-right text-xs font-mono text-zinc-400 print:text-zinc-600">
                  <p>{edu.period}</p>
                  <p>{edu.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
