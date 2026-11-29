import { 
  Trophy, 
  GitPullRequest, 
  Cloud, 
  Target, 
  Award, 
  CheckCircle,
  ExternalLink 
} from 'lucide-react';
import { profileData } from '../data/profileData';

export default function Achievements() {
  const iconMap = {
    GitPullRequest: GitPullRequest,
    Trophy: Trophy,
    Cloud: Cloud,
    Target: Target
  };

  return (
    <section id="achievements" className="py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-amber-500/30 text-xs font-medium text-amber-400">
            <Trophy className="w-3.5 h-3.5" />
            <span>Milestones & Recognition</span>
          </div>
          <h2 className="text-3xl font-bold text-white font-sans">
            Key Achievements & Certifications
          </h2>
          <p className="text-slate-400 text-sm">
            Proven track record in open-source programs, cloud certifications, and technical competitions.
          </p>
        </div>

        {/* 4 Core Achievement Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {profileData.achievements.map((item) => {
            const IconComponent = iconMap[item.icon] || Trophy;
            return (
              <div
                key={item.id}
                className="p-6 rounded-2xl bg-slate-950/80 border border-slate-800/80 hover:border-slate-700 backdrop-blur-md relative overflow-hidden group hover:-translate-y-1 transition-all duration-300"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-tr ${item.color} border flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <IconComponent className="w-6 h-6" />
                </div>
                
                <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 block mb-1">
                  {item.badge}
                </span>

                <h3 className="text-base font-bold text-white mb-2">{item.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed mb-4">{item.description}</p>

                <div className="pt-2 border-t border-slate-900">
                  <span className="text-xs font-mono font-semibold text-cyan-400">
                    {item.highlight}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Certifications Banner Grid */}
        <div className="p-6 rounded-2xl bg-slate-950/60 border border-slate-800/80 backdrop-blur-md">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4 border-b border-slate-800/60 pb-3">
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-indigo-400" />
              <h4 className="text-base font-semibold text-white">Verified Certifications</h4>
            </div>
            <span className="text-xs text-slate-400">Earned through academic & professional portals</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {profileData.certifications.map((cert, index) => (
              <div 
                key={index}
                className="p-4 rounded-xl bg-slate-900/60 border border-slate-800/60 flex items-start gap-3 hover:border-indigo-500/30 transition-colors"
              >
                <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h5 className="text-sm font-semibold text-white">{cert.title}</h5>
                  <p className="text-xs text-cyan-400">{cert.issuer}</p>
                  <span className="inline-block text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-400">
                    {cert.tag}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
