import { useState, useEffect } from 'react';
import { 
  ArrowRight, 
  FileText, 
  Terminal, 
  Mail, 
  Sparkles, 
  Trophy, 
  GitPullRequest, 
  Star, 
  GraduationCap,
  CheckCircle2,
  Copy,
  Check
} from 'lucide-react';
import { GithubIcon, LinkedinIcon, TwitterIcon } from './Icons';
import { profileData } from '../data/profileData';

export default function Hero({ onOpenResume, onOpenDomainGuide, onToggleTerminal }) {
  const [taglineIndex, setTaglineIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Typewriter effect
  useEffect(() => {
    const currentTagline = profileData.taglines[taglineIndex];
    const typingSpeed = isDeleting ? 30 : 60;

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setDisplayedText(currentTagline.slice(0, displayedText.length + 1));
        if (displayedText.length + 1 === currentTagline.length) {
          setTimeout(() => setIsDeleting(true), 1800);
        }
      } else {
        setDisplayedText(currentTagline.slice(0, displayedText.length - 1));
        if (displayedText.length === 0) {
          setIsDeleting(false);
          setTaglineIndex((prev) => (prev + 1) % profileData.taglines.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, taglineIndex]);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profileData.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section id="hero" className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-gradient-to-tr from-cyan-500/10 via-indigo-500/10 to-rose-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-20 right-10 w-72 h-72 bg-indigo-600/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-72 h-72 bg-cyan-600/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Bio & Hero text */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Status Radar Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/90 border border-emerald-500/30 text-xs font-medium text-emerald-400 shadow-lg shadow-emerald-950/20">
              <span className="w-2 h-2 rounded-full bg-emerald-400 radar-live" />
              <span>GSSoC 2026 Contributor (20+ Merged PRs)</span>
              <span className="text-slate-600 hidden sm:inline">•</span>
              <span className="text-slate-400 hidden sm:inline">Google Arcade Champion</span>
            </div>

            {/* Name Heading */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white font-sans">
                Hi, I'm <span className="text-gradient font-extrabold">{profileData.name}</span>
              </h1>
              
              {/* Typewriter role */}
              <div className="h-10 flex items-center justify-center lg:justify-start">
                <p className="text-lg sm:text-xl font-mono text-cyan-400 font-semibold flex items-center">
                  <span>{displayedText}</span>
                  <span className="w-0.5 h-5 bg-cyan-400 ml-1 animate-pulse" />
                </p>
              </div>
            </div>

            {/* Bio summary */}
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto lg:mx-0">
              {profileData.careerObjective}
            </p>

            {/* Action buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
              <a
                href="#projects"
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-medium text-sm flex items-center gap-2 shadow-lg shadow-cyan-500/25 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                onClick={onOpenResume}
                className="px-5 py-2.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-slate-200 hover:text-white font-medium text-sm border border-slate-700/80 hover:border-indigo-500/50 flex items-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <FileText className="w-4 h-4 text-indigo-400" />
                <span>View Resume</span>
              </button>

              <button
                onClick={onToggleTerminal}
                className="px-4 py-2.5 rounded-xl bg-slate-950/80 hover:bg-slate-900 text-slate-300 hover:text-cyan-400 font-mono text-xs border border-slate-800 hover:border-cyan-500/40 flex items-center gap-1.5 transition-all"
                title="Open interactive terminal"
              >
                <Terminal className="w-4 h-4 text-cyan-400" />
                <span>rayhaan.cv CLI</span>
              </button>
            </div>

            {/* Socials & Email copy */}
            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs text-slate-400">
              <span className="font-mono text-slate-500">Connect:</span>
              <div className="flex items-center gap-2">
                <a
                  href="https://github.com/dreynox"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition-colors"
                  title="GitHub: @dreynox"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
                <a
                  href="https://www.linkedin.com/in/rayhaan-shaikh-a25b67378"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-cyan-400 border border-slate-800 transition-colors"
                  title="LinkedIn: Rayhaan Shaikh"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
                <a
                  href="https://x.com/dreynoxdev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition-colors"
                  title="X: @dreynoxdev"
                >
                  <TwitterIcon className="w-4 h-4" />
                </a>
                <button
                  onClick={handleCopyEmail}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-cyan-400 border border-slate-800 transition-colors font-mono"
                  title="Click to copy email"
                >
                  <Mail className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{profileData.email}</span>
                  {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3 h-3 text-slate-500" />}
                </button>
              </div>
            </div>

          </div>

          {/* Right Column: Visual 3D Profile Showcase Card */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative group w-full max-w-sm sm:max-w-md">
              
              {/* Glowing animated background rings */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-cyan-500 via-indigo-600 to-rose-500 opacity-40 blur-xl group-hover:opacity-75 transition duration-500 group-hover:duration-200" />

              {/* Main Profile Card Container */}
              <div className="relative rounded-3xl bg-slate-950/90 border border-slate-800/80 p-6 backdrop-blur-xl shadow-2xl space-y-6">
                
                {/* Header row with domain indicator */}
                <div className="flex items-center justify-between border-b border-slate-800/60 pb-4">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                    <span className="text-xs font-mono text-slate-400 ml-2">rayhaan.cv/profile</span>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                    B.Tech CSE
                  </span>
                </div>

                {/* Avatar and Primary Identity */}
                <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
                  <div className="relative">
                    <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden border-2 border-cyan-400/60 shadow-xl shadow-cyan-500/20 relative z-10 group-hover:scale-105 transition-transform duration-300">
                      <img
                        src={profileData.avatar}
                        alt={profileData.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.target.src = 'https://avatars.githubusercontent.com/u/235641323?v=4';
                        }}
                      />
                    </div>
                    <div className="absolute -bottom-1.5 -right-1.5 z-20 bg-slate-950 rounded-full p-1 border border-slate-800">
                      <div className="w-4 h-4 rounded-full bg-emerald-400 radar-live" title="Active" />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-lg font-bold text-white flex items-center justify-center sm:justify-start gap-1.5">
                      <span>{profileData.name}</span>
                      <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                    </h3>
                    <p className="text-xs font-mono text-cyan-400">@{profileData.handle}</p>
                    <p className="text-xs text-slate-400 flex items-center justify-center sm:justify-start gap-1">
                      <GraduationCap className="w-3.5 h-3.5 text-indigo-400" />
                      <span>Vishwakarma University, Pune</span>
                    </p>
                    <p className="text-[11px] text-slate-500">Goal: Google Summer of Code 2027</p>
                  </div>
                </div>

                {/* Mini Metric Grid */}
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800/80">
                    <div className="flex items-center gap-2 text-amber-400 mb-1">
                      <GitPullRequest className="w-4 h-4" />
                      <span className="text-[11px] font-medium uppercase tracking-wider text-slate-400">GSSoC '26</span>
                    </div>
                    <div className="text-lg font-bold text-white font-mono">20+ PRs</div>
                    <div className="text-[10px] text-slate-500">Across 5+ repos</div>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800/80">
                    <div className="flex items-center gap-2 text-cyan-400 mb-1">
                      <Trophy className="w-4 h-4" />
                      <span className="text-[11px] font-medium uppercase tracking-wider text-slate-400">Arcade</span>
                    </div>
                    <div className="text-lg font-bold text-white font-mono">Champion</div>
                    <div className="text-[10px] text-slate-500">95 Google Points</div>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800/80">
                    <div className="flex items-center gap-2 text-emerald-400 mb-1">
                      <Star className="w-4 h-4" />
                      <span className="text-[11px] font-medium uppercase tracking-wider text-slate-400">SkillSprint</span>
                    </div>
                    <div className="text-lg font-bold text-white font-mono">31+ Stars</div>
                    <div className="text-[10px] text-slate-500">Open source portal</div>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800/80">
                    <div className="flex items-center gap-2 text-purple-400 mb-1">
                      <Sparkles className="w-4 h-4" />
                      <span className="text-[11px] font-medium uppercase tracking-wider text-slate-400">Repositories</span>
                    </div>
                    <div className="text-lg font-bold text-white font-mono">24+ Repos</div>
                    <div className="text-[10px] text-slate-500">GitHub dreynox</div>
                  </div>
                </div>

                {/* Footer Domain Banner */}
                <div className="pt-2">
                  <button
                    onClick={onOpenDomainGuide}
                    className="w-full py-2 px-3 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 text-xs font-mono flex items-center justify-between transition-colors group/btn"
                  >
                    <span>View this on your rayhaan.cv domain</span>
                    <span className="text-cyan-400 group-hover/btn:translate-x-1 transition-transform">→</span>
                  </button>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
