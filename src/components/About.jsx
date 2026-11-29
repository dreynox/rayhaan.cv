import { useState, useEffect } from 'react';
import { 
  GraduationCap, 
  MapPin, 
  Clock, 
  Code2, 
  Award, 
  Heart, 
  Globe2,
  Calendar,
  Languages
} from 'lucide-react';
import { profileData } from '../data/profileData';

export default function About() {
  const [istTime, setIstTime] = useState('');

  // Live Pune (IST) clock
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
      };
      setIstTime(new Intl.DateTimeFormat('en-US', options).format(now));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-indigo-500/30 text-xs font-medium text-indigo-400">
            <Code2 className="w-3.5 h-3.5" />
            <span>Profile & Background</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white font-sans">
            About <span className="text-gradient">Rayhaan Shaikh</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Undergraduate Computer Science engineer with a strong foundation in full-stack architecture, 
            cloud platforms, and open-source systems.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Story & Career Objective */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Objective Card */}
            <div className="p-6 rounded-2xl bg-slate-950/70 border border-slate-800/80 backdrop-blur-md relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 via-indigo-500 to-rose-500" />
              <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                <span>Engineering Focus</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-4">
                {profileData.careerObjective}
              </p>
              <div className="flex flex-wrap gap-2 text-xs font-mono">
                <span className="px-2.5 py-1 rounded-md bg-slate-900 text-cyan-400 border border-slate-800">
                  Full-Stack Architecture
                </span>
                <span className="px-2.5 py-1 rounded-md bg-slate-900 text-indigo-400 border border-slate-800">
                  AI Clinical Tools (SIH 2026)
                </span>
                <span className="px-2.5 py-1 rounded-md bg-slate-900 text-emerald-400 border border-slate-800">
                  Open-Source Contributions
                </span>
              </div>
            </div>

            {/* Education Timeline */}
            <div className="p-6 rounded-2xl bg-slate-950/70 border border-slate-800/80 backdrop-blur-md space-y-5">
              <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
                <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                  <GraduationCap className="w-5 h-5 text-indigo-400" />
                  <span>Academic Journey</span>
                </h3>
                <span className="text-xs font-mono text-slate-500">Education</span>
              </div>

              <div className="space-y-4">
                {profileData.education.map((item, index) => (
                  <div 
                    key={index}
                    className="p-4 rounded-xl bg-slate-900/50 border border-slate-800/60 hover:border-indigo-500/40 transition-colors"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                      <h4 className="text-sm font-semibold text-white">{item.level}</h4>
                      <span className="text-xs font-mono px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                        {item.score}
                      </span>
                    </div>
                    <p className="text-xs text-cyan-400 font-medium mb-1">
                      {item.institution} • {item.location}
                    </p>
                    <p className="text-xs text-slate-400 flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-slate-500" />
                      <span>{item.duration}</span>
                      {item.field && <span className="text-slate-600">|</span>}
                      <span>{item.field}</span>
                    </p>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Key Details, Languages, Interests, Live Clock */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Live Location & Local Time Card */}
            <div className="p-5 rounded-2xl bg-gradient-to-br from-slate-950 to-slate-900 border border-slate-800/80 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-slate-300 text-sm font-medium">
                  <MapPin className="w-4 h-4 text-rose-400" />
                  <span>Pune, Maharashtra, India</span>
                </div>
                <span className="w-2 h-2 rounded-full bg-emerald-400 radar-live" />
              </div>

              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800/70 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-cyan-400" />
                  <span className="text-xs font-mono text-slate-400">Local Time (IST):</span>
                </div>
                <span className="text-sm font-mono font-bold text-cyan-300">
                  {istTime || '16:50:00 PM'}
                </span>
              </div>
            </div>

            {/* Languages Proficiency Card */}
            <div className="p-5 rounded-2xl bg-slate-950/70 border border-slate-800/80 space-y-4">
              <h4 className="text-sm font-semibold text-white flex items-center gap-2">
                <Languages className="w-4 h-4 text-cyan-400" />
                <span>Languages Proficiency</span>
              </h4>

              <div className="space-y-3">
                {profileData.languages.map((lang) => (
                  <div key={lang.name} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-slate-300">{lang.name}</span>
                      <span className="font-mono text-cyan-400">{lang.proficiency}</span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-slate-900 overflow-hidden">
                      <div 
                        className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-indigo-500"
                        style={{ width: `${lang.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Interests & Strategic Passions */}
            <div className="p-5 rounded-2xl bg-slate-950/70 border border-slate-800/80 space-y-3">
              <h4 className="text-sm font-semibold text-white flex items-center gap-2">
                <Heart className="w-4 h-4 text-rose-400" />
                <span>Interests & Passions</span>
              </h4>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center gap-2 text-slate-300">
                  <span className="text-base">♟️</span>
                  <div>
                    <div className="font-semibold text-white">Chess</div>
                    <div className="text-[10px] text-slate-500">Strategy & Calculation</div>
                  </div>
                </div>

                <div className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center gap-2 text-slate-300">
                  <span className="text-base">⚽</span>
                  <div>
                    <div className="font-semibold text-white">Football</div>
                    <div className="text-[10px] text-slate-500">Pace & Teamwork</div>
                  </div>
                </div>

                <div className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center gap-2 text-slate-300">
                  <span className="text-base">🌐</span>
                  <div>
                    <div className="font-semibold text-white">Open Source</div>
                    <div className="text-[10px] text-slate-500">GSSoC & Community</div>
                  </div>
                </div>

                <div className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center gap-2 text-slate-300">
                  <span className="text-base">☁️</span>
                  <div>
                    <div className="font-semibold text-white">Cloud & IoT</div>
                    <div className="text-[10px] text-slate-500">GCP, AWS & Microcontrollers</div>
                  </div>
                </div>
              </div>
            </div>

            {/* In Progress Training Card */}
            <div className="p-5 rounded-2xl bg-indigo-950/20 border border-indigo-500/30 space-y-2.5">
              <div className="flex items-center gap-2 text-indigo-300 text-xs font-semibold">
                <Award className="w-4 h-4 text-indigo-400" />
                <span>Ongoing Professional Training</span>
              </div>
              <ul className="space-y-1.5 text-xs text-slate-300">
                {profileData.inProgressCourses.map((course, idx) => (
                  <li key={idx} className="flex items-center justify-between py-1 border-b border-indigo-900/30 last:border-0">
                    <span>{course.title}</span>
                    <span className="font-mono text-[10px] text-indigo-400">{course.provider}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
