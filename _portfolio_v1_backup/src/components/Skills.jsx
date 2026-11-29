import { useState } from 'react';
import { 
  Code2, 
  Terminal, 
  Cpu, 
  Database, 
  Cloud, 
  Layers 
} from 'lucide-react';
import { profileData } from '../data/profileData';

export default function Skills() {
  const [activeTab, setActiveTab] = useState('all');

  const tabs = [
    { id: 'all', label: 'All Technologies' },
    { id: 'frontend', label: 'Frontend & UI' },
    { id: 'backend', label: 'Backend & APIs' },
    { id: 'tools', label: 'Tools, Cloud & Systems' }
  ];

  const getFilteredSkills = () => {
    if (activeTab === 'frontend') return profileData.skillsByCategory.frontend;
    if (activeTab === 'backend') return profileData.skillsByCategory.backend;
    if (activeTab === 'tools') return profileData.skillsByCategory.toolsAndSystems;
    return [
      ...profileData.skillsByCategory.frontend,
      ...profileData.skillsByCategory.backend,
      ...profileData.skillsByCategory.toolsAndSystems
    ];
  };

  return (
    <section id="skills" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-indigo-500/30 text-xs font-medium text-indigo-400">
            <Cpu className="w-3.5 h-3.5" />
            <span>Technical Proficiency</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white font-sans">
            Skills & Development Stack
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Modern full-stack technologies, databases, cloud tools, and hardware environments.
          </p>

          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                  activeTab === tab.id
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 scale-105'
                    : 'bg-slate-900/80 text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {getFilteredSkills().map((skill) => (
            <div
              key={skill.name}
              className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800/80 hover:border-indigo-500/40 backdrop-blur-md flex flex-col items-center text-center group hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-center p-2 mb-3 group-hover:scale-110 transition-transform">
                <img
                  src={skill.icon}
                  alt={skill.name}
                  className="w-8 h-8 object-contain"
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
              </div>

              <h4 className="text-xs font-semibold text-white mb-2">{skill.name}</h4>

              {/* Proficiency Bar */}
              <div className="w-full h-1.5 rounded-full bg-slate-900 overflow-hidden mb-1">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-indigo-500"
                  style={{ width: `${skill.level}%` }}
                />
              </div>
              <span className="text-[10px] font-mono text-slate-500">{skill.level}%</span>
            </div>
          ))}
        </div>

        {/* Additional Specialized Skills Chips */}
        <div className="mt-8 p-4 rounded-2xl bg-slate-950/60 border border-slate-800/60 flex flex-wrap items-center justify-center gap-3 text-xs text-slate-300 font-mono">
          <span className="text-slate-500">Other Tools & Frameworks:</span>
          <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800">Arduino IDE</span>
          <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800">MATLAB Simulink</span>
          <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800">Oracle VirtualBox</span>
          <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800">Expo Go</span>
          <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800">Prettier</span>
          <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800">LaTeX</span>
          <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800">Antigravity</span>
        </div>

      </div>
    </section>
  );
}
