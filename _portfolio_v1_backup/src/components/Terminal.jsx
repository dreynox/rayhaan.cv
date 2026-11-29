import { useState, useRef, useEffect } from 'react';
import { Terminal as TerminalIcon, X, Maximize2, Minimize2, CornerDownLeft, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { profileData } from '../data/profileData';

export default function Terminal({ isOpen, onClose }) {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([
    { type: 'system', text: 'Welcome to rayhaan.cv interactive CLI v1.0.0' },
    { type: 'system', text: "Type 'help' to see available commands or 'hire' for a surprise!" }
  ]);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [isOpen, history]);

  const handleCommand = (e) => {
    e.preventDefault();
    const cmd = input.trim().toLowerCase();
    if (!cmd) return;

    const newHistory = [...history, { type: 'user', text: `$ ${input}` }];

    switch (cmd) {
      case 'help':
        newHistory.push({
          type: 'output',
          text: `Available commands:
  bio           - Learn about Rayhaan
  skills        - List technical stack
  projects      - View featured software projects
  gssoc         - Open source GSSoC 2026 contributions
  arcade        - Google Arcade Champion details
  education     - Academic background at Vishwakarma Univ
  contact       - Phone, email and social links
  clear         - Clear terminal history
  hire          - Launch hiring celebration! 🎉`
        });
        break;

      case 'bio':
        newHistory.push({
          type: 'output',
          text: `${profileData.name} - ${profileData.title}\n${profileData.careerObjective}\nBased in Pune, India.`
        });
        break;

      case 'skills':
        newHistory.push({
          type: 'output',
          text: `Frontend: React, JavaScript, TypeScript, Tailwind CSS, HTML5, CSS3, Expo Go
Backend:  Python, FastAPI, Node.js, PostgreSQL, Docker, C, C++
Tools:    Git, GitHub, Google Cloud, Arduino, VirtualBox`
        });
        break;

      case 'projects':
        newHistory.push({
          type: 'output',
          text: `1. SkillSprint: Full-stack competitive coding & hackathon portal (31+ stars)
2. MediKiosk:   AI patient clinical case-taking system (SIH 2026 - Ayush)
3. GlucoMitra:  Pune-first AI diabetes nutrition & lifestyle tracker
4. UAQI:        Urban Air Quality Intelligence platform with 72h forecast`
        });
        break;

      case 'gssoc':
        newHistory.push({
          type: 'output',
          text: `GirlScript Summer of Code (GSSoC) 2026:
- 20+ Merged Pull Requests across 5+ production repositories
- Repos: DoubtDesk, Pathfinder-AI, Rezumix, 100 Days 100 Web Projects
- Focus: Security audits, API schemas, responsive game physics`
        });
        break;

      case 'arcade':
        newHistory.push({
          type: 'output',
          text: `Google Arcade 2026:
- Reached Champion Tier with 95 Points via the Facilitator program
- Completed Google Cloud Study Jams 2025`
        });
        break;

      case 'education':
        newHistory.push({
          type: 'output',
          text: `B.Tech Computer Science & Engineering (2025 - 2029)
Vishwakarma University, Pune, India
Previous: Pragnya Jr. College (70%) & Hillgreen High School (81.8%)`
        });
        break;

      case 'contact':
        newHistory.push({
          type: 'output',
          text: `Phone:    ${profileData.phone}
Email:    ${profileData.email}
GitHub:   https://github.com/dreynox
LinkedIn: https://www.linkedin.com/in/rayhaan-shaikh-a25b67378`
        });
        break;

      case 'hire':
      case 'sudo hire-rayhaan':
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });
        newHistory.push({
          type: 'success',
          text: `🎉 EXCELLENT DECISION!
Rayhaan is available for internships, engineering roles, and high-impact projects.
Reach out at: ${profileData.email} or call ${profileData.phone}`
        });
        break;

      case 'clear':
        setHistory([]);
        setInput('');
        return;

      default:
        newHistory.push({
          type: 'error',
          text: `Command not recognized: '${cmd}'. Type 'help' for valid commands.`
        });
        break;
    }

    setHistory(newHistory);
    setInput('');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="w-full max-w-3xl rounded-2xl bg-slate-950 border border-slate-800 shadow-2xl shadow-cyan-950/30 overflow-hidden flex flex-col h-[520px]">
        
        {/* Terminal Header */}
        <div className="px-4 py-3 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-rose-500 cursor-pointer" onClick={onClose} />
            <span className="w-3 h-3 rounded-full bg-amber-500" />
            <span className="w-3 h-3 rounded-full bg-emerald-500" />
            <span className="text-xs font-mono text-slate-400 ml-2 flex items-center gap-1.5">
              <TerminalIcon className="w-3.5 h-3.5 text-cyan-400" />
              <span>rayhaan.cv - bash terminal</span>
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-white rounded-md hover:bg-slate-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Terminal Body */}
        <div className="flex-1 p-4 overflow-y-auto font-mono text-xs space-y-2 bg-slate-950/95">
          {history.map((item, idx) => (
            <div key={idx}>
              {item.type === 'system' && (
                <div className="text-slate-500 italic">{item.text}</div>
              )}
              {item.type === 'user' && (
                <div className="text-cyan-300 font-semibold">{item.text}</div>
              )}
              {item.type === 'output' && (
                <div className="text-slate-300 whitespace-pre-wrap pl-2 border-l border-slate-800">
                  {item.text}
                </div>
              )}
              {item.type === 'success' && (
                <div className="text-emerald-400 font-bold whitespace-pre-wrap pl-2 border-l border-emerald-500">
                  {item.text}
                </div>
              )}
              {item.type === 'error' && (
                <div className="text-rose-400">{item.text}</div>
              )}
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        {/* Terminal Input Form */}
        <form onSubmit={handleCommand} className="p-3 bg-slate-900/80 border-t border-slate-800 flex items-center gap-2">
          <span className="font-mono text-xs text-cyan-400 font-bold">rayhaan@cv:~$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type 'help', 'bio', 'projects', 'hire'..."
            className="flex-1 bg-transparent border-0 outline-none font-mono text-xs text-white placeholder-slate-600"
          />
          <button
            type="submit"
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white"
          >
            <CornerDownLeft className="w-3.5 h-3.5" />
          </button>
        </form>

      </div>
    </div>
  );
}
