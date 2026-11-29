import { useState, useEffect } from 'react';
import { Globe, FileText, Terminal as TerminalIcon, Menu, X, ExternalLink } from 'lucide-react';
import { GithubIcon } from './Icons';

export default function Navbar({ onOpenResume, onOpenDomainGuide, onToggleTerminal }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Overview', href: '#hero' },
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'GSSoC 2026', href: '#gssoc' },
    { label: 'Skills', href: '#skills' },
    { label: 'Contact', href: '#contact' }
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 py-3 transition-all duration-300">
      <div
        className={`max-w-7xl mx-auto rounded-2xl transition-all duration-300 ${
          scrolled
            ? 'bg-slate-950/80 backdrop-blur-md border border-slate-800/80 shadow-2xl shadow-indigo-950/20 py-2.5 px-4 sm:px-6'
            : 'bg-slate-950/40 backdrop-blur-sm border border-slate-800/40 py-3 px-4 sm:px-6'
        }`}
      >
        <div className="flex items-center justify-between">
          {/* Logo / Domain Identity */}
          <a href="#hero" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-500 via-indigo-500 to-rose-500 flex items-center justify-center shadow-lg shadow-cyan-500/25 group-hover:scale-105 transition-transform">
              <span className="text-white font-mono font-bold text-sm">R</span>
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-semibold tracking-wider font-mono text-white flex items-center gap-1.5">
                rayhaan<span className="text-cyan-400">.cv</span>
                <span className="w-2 h-2 rounded-full bg-emerald-400 radar-live inline-block" title="Online" />
              </span>
              <span className="text-[10px] text-slate-400 -mt-0.5 hidden sm:inline">Software Engineer</span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1 bg-slate-900/60 border border-slate-800/60 rounded-full px-3 py-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="px-3 py-1 text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800/70 rounded-full transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="hidden sm:flex items-center gap-2">
            {/* Terminal toggle */}
            <button
              onClick={onToggleTerminal}
              className="px-3 py-1.5 text-xs font-mono font-medium rounded-lg bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-cyan-400 border border-slate-800 hover:border-cyan-500/40 flex items-center gap-1.5 transition-all"
              title="Toggle interactive developer terminal"
            >
              <TerminalIcon className="w-3.5 h-3.5 text-cyan-400" />
              <span>CLI</span>
            </button>

            {/* Resume button */}
            <button
              onClick={onOpenResume}
              className="px-3.5 py-1.5 text-xs font-medium rounded-lg bg-gradient-to-r from-indigo-500/20 to-purple-500/20 hover:from-indigo-500/30 hover:to-purple-500/30 text-indigo-200 border border-indigo-500/40 flex items-center gap-1.5 transition-all shadow-sm"
            >
              <FileText className="w-3.5 h-3.5 text-indigo-400" />
              <span>Resume</span>
            </button>

            {/* Domain Guide button */}
            <button
              onClick={onOpenDomainGuide}
              className="px-3.5 py-1.5 text-xs font-medium rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 hover:border-cyan-400/50 flex items-center gap-1.5 transition-all shadow-sm group"
            >
              <Globe className="w-3.5 h-3.5 text-cyan-400 group-hover:rotate-45 transition-transform" />
              <span>Link rayhaan.cv</span>
            </button>

            {/* GitHub Profile */}
            <a
              href="https://github.com/dreynox"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800/70 border border-slate-800/50 transition-colors"
              title="GitHub Profile"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
          </div>

          {/* Mobile menu hamburger */}
          <div className="flex sm:hidden items-center gap-2">
            <button
              onClick={onOpenResume}
              className="px-2.5 py-1 text-xs font-medium rounded-lg bg-indigo-500/20 text-indigo-300 border border-indigo-500/40"
            >
              CV
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 text-slate-300 hover:text-white rounded-lg bg-slate-900 border border-slate-800"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile dropdown */}
        {mobileMenuOpen && (
          <div className="sm:hidden pt-4 pb-2 border-t border-slate-800/80 mt-3 space-y-2">
            <div className="grid grid-cols-2 gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 text-xs font-medium text-slate-300 hover:bg-slate-800/60 rounded-lg"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <div className="pt-2 flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenDomainGuide();
                }}
                className="w-full py-2 text-xs font-medium text-cyan-300 bg-cyan-500/10 border border-cyan-500/30 rounded-lg flex items-center justify-center gap-2"
              >
                <Globe className="w-4 h-4" /> How to view on rayhaan.cv
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onToggleTerminal();
                }}
                className="w-full py-2 text-xs font-mono text-slate-300 bg-slate-900 border border-slate-800 rounded-lg flex items-center justify-center gap-2"
              >
                <TerminalIcon className="w-4 h-4 text-cyan-400" /> Open Developer Terminal
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
