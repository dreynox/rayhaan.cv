import { useState } from 'react';
import ParticleCanvas from './components/ParticleCanvas';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Achievements from './components/Achievements';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Terminal from './components/Terminal';
import ResumeModal from './components/ResumeModal';
import DomainGuideModal from './components/DomainGuideModal';

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [domainGuideOpen, setDomainGuideOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 selection:bg-cyan-500 selection:text-slate-950 relative overflow-x-hidden">
      {/* Dynamic Animated Particle Canvas */}
      <ParticleCanvas />

      {/* Grid Pattern Overlay */}
      <div className="fixed inset-0 bg-grid-pattern opacity-40 pointer-events-none z-0" />

      {/* Top Floating Navbar */}
      <Navbar
        onOpenResume={() => setResumeOpen(true)}
        onOpenDomainGuide={() => setDomainGuideOpen(true)}
        onToggleTerminal={() => setTerminalOpen((prev) => !prev)}
      />

      {/* Main Page Content */}
      <main className="relative z-10">
        <Hero
          onOpenResume={() => setResumeOpen(true)}
          onOpenDomainGuide={() => setDomainGuideOpen(true)}
          onToggleTerminal={() => setTerminalOpen(true)}
        />
        
        <Achievements />

        <About />

        <Projects />

        <Skills />

        <Contact
          onOpenDomainGuide={() => setDomainGuideOpen(true)}
        />
      </main>

      {/* Footer */}
      <Footer
        onOpenDomainGuide={() => setDomainGuideOpen(true)}
      />

      {/* Interactive Terminal Modal */}
      <Terminal
        isOpen={terminalOpen}
        onClose={() => setTerminalOpen(false)}
      />

      {/* Full Digital Resume / CV Modal */}
      <ResumeModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
      />

      {/* Domain Connection Guide Modal */}
      <DomainGuideModal
        isOpen={domainGuideOpen}
        onClose={() => setDomainGuideOpen(false)}
      />
    </div>
  );
}
