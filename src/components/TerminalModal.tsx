import React, { useState, useEffect, useRef } from 'react';
import { PROFILE } from '../data/profileData';
import { PROJECTS } from '../data/projectsData';
import { Terminal as TerminalIcon, X, Maximize2, Minimize2 } from 'lucide-react';

interface TerminalModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface CommandHistory {
  command: string;
  output: React.ReactNode;
}

export const TerminalModal: React.FC<TerminalModalProps> = ({ isOpen, onClose }) => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<CommandHistory[]>([
    {
      command: 'welcome',
      output: (
        <div className="space-y-1 text-zinc-300">
          <p className="text-amber-400 font-bold">
            Welcome to Nikhil Grover&apos;s Interactive Systems Terminal [v2.4]
          </p>
          <p className="text-zinc-400">
            Type <span className="text-amber-300 font-bold">&apos;help&apos;</span> to inspect available commands or <span className="text-amber-300 font-bold">&apos;projects&apos;</span> to explore distributed systems reference implementations.
          </p>
        </div>
      ),
    },
  ]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const [isMaximized, setIsMaximized] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const terminalEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  if (!isOpen) return null;

  const handleCommand = (cmdText: string) => {
    const trimmed = cmdText.trim();
    if (!trimmed) return;

    const [cmd, ...args] = trimmed.toLowerCase().split(' ');
    let output: React.ReactNode = null;

    switch (cmd) {
      case 'help':
        output = (
          <div className="space-y-1 text-zinc-300">
            <p className="text-amber-400 font-bold">Available Commands:</p>
            <p><span className="text-amber-300 w-24 inline-block font-bold">about</span> - Background, philosophy &amp; focus areas</p>
            <p><span className="text-amber-300 w-24 inline-block font-bold">projects</span> - View distributed systems &amp; telemetry projects</p>
            <p><span className="text-amber-300 w-24 inline-block font-bold">skills</span> - Inspect technical stack and capabilities</p>
            <p><span className="text-amber-300 w-24 inline-block font-bold">experience</span> - Summary of engineering track record</p>
            <p><span className="text-amber-300 w-24 inline-block font-bold">contact</span> - Direct email, LinkedIn &amp; GitHub links</p>
            <p><span className="text-amber-300 w-24 inline-block font-bold">status</span> - Current availability &amp; location</p>
            <p><span className="text-amber-300 w-24 inline-block font-bold">clear</span> - Clear terminal window</p>
            <p><span className="text-amber-300 w-24 inline-block font-bold">exit</span> - Close terminal</p>
          </div>
        );
        break;

      case 'about':
        output = (
          <div className="space-y-1 text-zinc-300 leading-relaxed">
            <p className="text-white font-bold">{PROFILE.name} &mdash; {PROFILE.role}</p>
            <p className="text-zinc-400">{PROFILE.bio}</p>
            <p className="text-amber-300/90 mt-1">
              &quot;Architecting systems that remain resilient under chaotic traffic spikes is not just about throughput—it is about backpressure, bounded queues, and deterministic failover.&quot;
            </p>
          </div>
        );
        break;

      case 'projects':
        output = (
          <div className="space-y-2 text-zinc-300">
            <p className="text-amber-400 font-bold">Featured Engineering Implementations:</p>
            {PROJECTS.map((p) => (
              <div key={p.id} className="pl-2 border-l border-amber-400/40">
                <p className="font-bold text-white">
                  {p.title} <span className="text-[10px] text-amber-400 font-mono">[{p.category}]</span>
                </p>
                <p className="text-xs text-zinc-400">{p.tagline}</p>
                {p.githubUrl && (
                  <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" className="text-sky-400 hover:underline text-[11px] mr-3">
                    GitHub: {p.githubUrl}
                  </a>
                )}
                {p.liveUrl && (
                  <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="text-emerald-400 hover:underline text-[11px]">
                    Live App: {p.liveUrl}
                  </a>
                )}
              </div>
            ))}
          </div>
        );
        break;

      case 'skills':
        output = (
          <div className="space-y-1.5 text-zinc-300">
            <p className="text-amber-400 font-bold">Core Technical Arsenal:</p>
            <p><span className="text-amber-300 font-bold">Languages:</span> Java, Python, Swift, TypeScript, Kotlin, Rust, Go, SQL</p>
            <p><span className="text-amber-300 font-bold">Mobile &amp; UI:</span> SwiftUI, React Native, React 19, Tailwind CSS, CoreNFC, Screen Time API</p>
            <p><span className="text-amber-300 font-bold">Cloud &amp; DevOps:</span> AWS (CDK, ECS, S3), Docker, Firebase Hosting, Brazil, Jenkins, CI/CD</p>
            <p><span className="text-amber-300 font-bold">Distributed &amp; Messaging:</span> Kafka, Akka Streams, Protocol Buffers (GTFS-RT), Redis Streams, WebSockets</p>
            <p><span className="text-amber-300 font-bold">AI &amp; Tooling:</span> Claude, Kiro, Jest, JUnit, PyTest, MockK, Xcode, TestFlight</p>
          </div>
        );
        break;

      case 'experience':
        output = (
          <div className="space-y-1.5 text-zinc-300">
            <p className="text-amber-400 font-bold">Engineering Track Record (9 YOE):</p>
            <p>• <span className="text-white font-bold">Amazon Ads (Sponsored Brands)</span> (Dec 2024 — Present) &mdash; Full Stack Lead: Alexa for Shopping (Rufus), $50M segment bidding, AI ops workflows</p>
            <p>• <span className="text-white font-bold">Project Kuiper (Amazon)</span> (Sep 2023 — Dec 2024) &mdash; Full Stack: Satellite eCommerce, ISP onboarding, device firmware APIs</p>
            <p>• <span className="text-white font-bold">Amazon Halo</span> (Nov 2021 — Sep 2023) &mdash; Full Stack Lead / SCRUM Master: Sleep/health content, backend-driven UI, SLA 2w &rarr; 3h</p>
            <p>• <span className="text-white font-bold">Cisco</span> (Sep 2019 — Oct 2021) &mdash; Backend Engineer: WebEx Calendar/Signaling, Brexit data obfuscation, Spotify bot</p>
            <p>• <span className="text-white font-bold">T-Mobile</span> (Jan 2018 — Aug 2019) &mdash; Backend Engineer: Samsung Galaxy Watch eSIM, customer notifications</p>
          </div>
        );
        break;

      case 'contact':
        output = (
          <div className="space-y-1 text-zinc-300">
            <p><span className="text-amber-300 font-bold">Email:</span> <a href={`mailto:${PROFILE.email}`} className="text-sky-400 hover:underline">{PROFILE.email}</a></p>
            <p><span className="text-amber-300 font-bold">GitHub:</span> <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="text-sky-400 hover:underline">{PROFILE.github}</a></p>
            <p><span className="text-amber-300 font-bold">LinkedIn:</span> <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="text-sky-400 hover:underline">{PROFILE.linkedin}</a></p>
          </div>
        );
        break;

      case 'status':
        output = (
          <p className="text-emerald-400 font-bold">
            🟢 {PROFILE.status} | Location: {PROFILE.location}
          </p>
        );
        break;

      case 'clear':
        setHistory([]);
        setInput('');
        return;

      case 'exit':
        onClose();
        return;

      case 'sudo':
        output = (
          <p className="text-rose-400 font-bold">
            Permission denied: Operation halted. Protected by Google DeepMind Antigravity security sandbox.
          </p>
        );
        break;

      default:
        output = (
          <p className="text-rose-400">
            command not found: {trimmed}. Type <span className="text-amber-300 font-bold">&apos;help&apos;</span> for available commands.
          </p>
        );
    }

    setHistory((prev) => [...prev, { command: trimmed, output }]);
    setInput('');
    setHistoryIndex(-1);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleCommand(input);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length > 0) {
        const nextIdx = historyIndex === -1 ? history.length - 1 : Math.max(0, historyIndex - 1);
        setHistoryIndex(nextIdx);
        setInput(history[nextIdx]?.command || '');
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex !== -1) {
        const nextIdx = historyIndex + 1;
        if (nextIdx >= history.length) {
          setHistoryIndex(-1);
          setInput('');
        } else {
          setHistoryIndex(nextIdx);
          setInput(history[nextIdx]?.command || '');
        }
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md">
      <div
        className={`relative w-full bg-[#0a0c10] border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col font-mono text-xs transition-all ${
          isMaximized ? 'h-[95vh] max-w-6xl' : 'h-[550px] max-w-3xl'
        }`}
      >
        {/* Terminal Title Bar */}
        <div className="flex items-center justify-between px-4 py-3 bg-zinc-950 border-b border-zinc-800 select-none">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5">
              <button
                onClick={onClose}
                className="w-3 h-3 rounded-full bg-rose-500/80 hover:bg-rose-500 transition-colors"
                title="Close"
              />
              <button
                onClick={() => setHistory([])}
                className="w-3 h-3 rounded-full bg-amber-500/80 hover:bg-amber-500 transition-colors"
                title="Clear"
              />
              <button
                onClick={() => setIsMaximized(!isMaximized)}
                className="w-3 h-3 rounded-full bg-emerald-500/80 hover:bg-emerald-500 transition-colors"
                title="Maximize"
              />
            </div>
            <span className="text-zinc-400 font-bold ml-2 text-[11px]">
              nikhil@distributed-systems:~ (bash)
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsMaximized(!isMaximized)}
              className="p-1 text-zinc-500 hover:text-white"
            >
              {isMaximized ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            </button>
            <button
              onClick={onClose}
              className="p-1 text-zinc-500 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Terminal Body */}
        <div
          onClick={() => inputRef.current?.focus()}
          className="flex-1 p-4 overflow-y-auto space-y-3 cursor-text text-zinc-300"
        >
          {history.map((item, idx) => (
            <div key={idx} className="space-y-1">
              <div className="flex items-center gap-2 text-zinc-400">
                <span className="text-amber-400 font-bold">visitor@nikhilgrover.dev:~$</span>
                <span className="text-white font-bold">{item.command}</span>
              </div>
              <div className="pl-2 pt-0.5">{item.output}</div>
            </div>
          ))}

          {/* Active Input Line */}
          <div className="flex items-center gap-2 text-zinc-400 pt-1">
            <span className="text-amber-400 font-bold select-none">visitor@nikhilgrover.dev:~$</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              className="flex-1 bg-transparent border-none outline-none text-white font-mono p-0"
              autoFocus
              spellCheck={false}
              autoComplete="off"
            />
          </div>

          <div ref={terminalEndRef} />
        </div>

        {/* Terminal Footer Bar */}
        <div className="px-4 py-2 bg-zinc-950/90 border-t border-zinc-900 text-[10px] text-zinc-500 flex justify-between">
          <span>Type &apos;help&apos; for commands • &apos;exit&apos; to close</span>
          <span>UTF-8 • xterm-256color</span>
        </div>
      </div>
    </div>
  );
};
