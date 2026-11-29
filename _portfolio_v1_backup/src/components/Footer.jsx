import { ArrowUp } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { profileData } from '../data/profileData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 border-t border-slate-900 bg-slate-950/80 text-xs text-slate-500 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-cyan-500 to-indigo-500 flex items-center justify-center text-white font-mono font-bold text-xs">
              R
            </div>
            <div>
              <div className="font-mono text-slate-300 font-semibold">
                rayhaan<span className="text-cyan-400">.cv</span>
              </div>
              <div className="text-[10px] text-slate-500">
                © {new Date().getFullYear()} Rayhaan Shaikh. Built with modern full-stack web technologies.
              </div>
            </div>
          </div>

          {/* Center Links */}
          <div className="flex items-center gap-4 text-xs font-mono">
            <a
              href="#overview"
              className="text-slate-400 hover:text-white transition-colors"
            >
              Overview
            </a>
            <span className="text-slate-800">•</span>
            <a
              href="#projects"
              className="text-slate-400 hover:text-white transition-colors"
            >
              Projects
            </a>
            <span className="text-slate-800">•</span>
            <a
              href="https://github.com/dreynox"
              target="_blank"
              rel="noreferrer"
              className="hover:text-slate-300 flex items-center gap-1"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
            <span className="text-slate-800">•</span>
            <a
              href="https://www.linkedin.com/in/rayhaan-shaikh-a25b67378"
              target="_blank"
              rel="noreferrer"
              className="hover:text-slate-300 flex items-center gap-1"
            >
              <LinkedinIcon className="w-3.5 h-3.5" />
              <span>LinkedIn</span>
            </a>
          </div>

          {/* Back to top button */}
          <button
            onClick={scrollToTop}
            className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 flex items-center gap-1 transition-colors"
            title="Scroll to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>

        </div>
      </div>
    </footer>
  );
}
