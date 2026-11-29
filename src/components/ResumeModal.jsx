import { X, Printer, Download, ExternalLink, Mail, Phone, MapPin, Globe } from 'lucide-react';
import { profileData } from '../data/profileData';

export default function ResumeModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-950/85 backdrop-blur-md overflow-y-auto">
      <div className="w-full max-w-4xl bg-slate-950 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col my-auto max-h-[92vh]">
        
        {/* Modal Top Bar */}
        <div className="px-5 py-3.5 bg-slate-900 border-b border-slate-800 flex items-center justify-between no-print">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-white">Curriculum Vitae</span>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              rayhaan.cv/resume
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium flex items-center gap-1.5 transition-colors shadow-sm"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Resume Content */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-10 bg-slate-950 text-slate-200 font-sans print-container">
          
          {/* Header Row */}
          <div className="border-b border-slate-800 pb-6 mb-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight uppercase">
                  {profileData.name}
                </h1>
                <p className="text-sm font-medium text-cyan-400 mt-1">
                  B.Tech Computer Science Student | Full-Stack Web Development | Open Source Contributor
                </p>
                <div className="flex flex-wrap items-center gap-y-1 gap-x-4 text-xs text-slate-400 mt-3 font-mono">
                  <span className="flex items-center gap-1">
                    <Phone className="w-3.5 h-3.5 text-cyan-400" />
                    {profileData.phone}
                  </span>
                  <span className="flex items-center gap-1">
                    <Mail className="w-3.5 h-3.5 text-cyan-400" />
                    {profileData.email}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-rose-400" />
                    Pune, India
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-y-1 gap-x-4 text-xs text-indigo-400 mt-1 font-mono">
                  <a href="https://linkedin.com/in/rayhaan-shaikh-a25b67378" target="_blank" rel="noreferrer" className="hover:underline">
                    linkedin.com/in/rayhaan-shaikh-a25b67378
                  </a>
                  <a href="https://github.com/dreynox" target="_blank" rel="noreferrer" className="hover:underline">
                    github.com/dreynox
                  </a>
                </div>
              </div>

              {/* Real Headshot Portrait */}
              <div className="shrink-0 w-24 h-28 rounded-2xl overflow-hidden border border-slate-700 shadow-lg">
                <img src={profileData.avatar} alt={profileData.name} className="w-full h-full object-cover object-top" />
              </div>
            </div>
          </div>

          {/* Grid Layout matching resume structure */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            
            {/* Left 5 Cols: Achievements, Education, Skills, Certifications */}
            <div className="md:col-span-5 space-y-6">
              
              {/* Key Achievements */}
              <div>
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400 border-b border-slate-800 pb-1 mb-3">
                  Key Achievements
                </h3>
                <ul className="space-y-2 text-xs text-slate-300">
                  <li className="flex items-start gap-2">
                    <span className="text-cyan-400">◆</span>
                    <div>
                      <strong>GSSoC 2026:</strong> 20+ PRs merged across 5+ repositories
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-cyan-400">◆</span>
                    <div>
                      <strong>Google Arcade 2026:</strong> Champion tier with 95 points
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-cyan-400">◆</span>
                    <div>
                      <strong>Google Cloud Study Jams 2025:</strong> Certified completion
                    </div>
                  </li>
                </ul>
              </div>

              {/* Education */}
              <div>
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400 border-b border-slate-800 pb-1 mb-3">
                  Education
                </h3>
                <div className="space-y-3 text-xs">
                  <div>
                    <h4 className="font-semibold text-white">B.Tech in Computer Science & Engineering</h4>
                    <p className="text-cyan-400">Vishwakarma University, Pune</p>
                    <p className="text-slate-400">2025 – 2029</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">12th Pragnya Jr. College of Arts, Comm & Sci</h4>
                    <p className="text-slate-400">Scored - 70% • Pune, India</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">10th Hillgreen High School & Jr. College</h4>
                    <p className="text-slate-400">Scored - 81.8% • Pune, India</p>
                  </div>
                </div>
              </div>

              {/* Skills */}
              <div>
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400 border-b border-slate-800 pb-1 mb-3">
                  Skills
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  HTML5 · CSS3 · JavaScript · React · Node.js · Git · GitHub · Docker · Arduino IDE · Python · PostgreSQL · MATLAB Simulink · C · C++ · Oracle VirtualBox · Expo Go
                </p>
              </div>

              {/* Certifications */}
              <div>
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400 border-b border-slate-800 pb-1 mb-3">
                  Certifications
                </h3>
                <div className="space-y-2 text-xs text-slate-300">
                  <div>
                    <div className="font-semibold text-white">Python Fundamentals</div>
                    <div className="text-slate-400">Coursera Project Network</div>
                  </div>
                  <div>
                    <div className="font-semibold text-white">Design Thinking with ChatGPT</div>
                    <div className="text-slate-400">Infosys Springboard</div>
                  </div>
                  <div>
                    <div className="font-semibold text-white">Machine Learning I</div>
                    <div className="text-slate-400">Columbia+</div>
                  </div>
                </div>
              </div>

              {/* Languages */}
              <div>
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400 border-b border-slate-800 pb-1 mb-2">
                  Languages
                </h3>
                <div className="text-xs text-slate-300 space-y-1">
                  <div className="flex justify-between">
                    <span>Hindi</span>
                    <span className="text-cyan-400 font-mono">Native</span>
                  </div>
                  <div className="flex justify-between">
                    <span>English</span>
                    <span className="text-cyan-400 font-mono">Advanced</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Right 7 Cols: Career Objective, Experience, Projects, Declaration */}
            <div className="md:col-span-7 space-y-6">
              
              {/* Career Objective */}
              <div>
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400 border-b border-slate-800 pb-1 mb-2">
                  Career Objective
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {profileData.careerObjective}
                </p>
              </div>

              {/* Experience */}
              <div>
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400 border-b border-slate-800 pb-1 mb-3">
                  Experience
                </h3>

                <div className="space-y-4 text-xs">
                  <div>
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-white">Open Source — GirlScript Summer of Code (GSSoC) 2026</h4>
                    </div>
                    <ul className="list-disc list-inside text-slate-300 mt-1 space-y-1">
                      <li>Completed GSSoC 2026 with 20+ merged PRs across 5+ repositories.</li>
                      <li>Authored high-impact patches across 5+ production repositories adhering to clean architecture, code reviews, and CI testing.</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-bold text-white">Cloud</h4>
                    <ul className="list-disc list-inside text-slate-300 mt-1 space-y-1">
                      <li>Completed Google Cloud Study Jams 2025.</li>
                      <li>Attended cloud workshops and implemented AWS & GCP architecture basics.</li>
                      <li>Enrolled in Google Arcade 2026 through facilitator program and reached Champion tier with 95 points.</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-bold text-white">App Development</h4>
                    <ul className="list-disc list-inside text-slate-300 mt-1 space-y-1">
                      <li>Built mobile applications with React Native and Expo Go for Android environments.</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Projects */}
              <div>
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400 border-b border-slate-800 pb-1 mb-3">
                  Projects
                </h3>

                <div className="space-y-4 text-xs">
                  <div>
                    <h4 className="font-bold text-white">SkillSprint — Pune, India</h4>
                    <p className="text-slate-300 leading-relaxed mt-1">
                      Full-stack platform for coding practice and competition. Combines a Python FastAPI backend (auth, quizzes, contests, hackathons, messaging, and compiler-related routes) with a frontend dashboard experience for students/admins, profiles, leaderboards, and daily challenges. (31+ GitHub stars)
                    </p>
                  </div>

                  <div>
                    <h4 className="font-bold text-white">GSSoC 2026 Contributions</h4>
                    <ol className="list-decimal list-inside text-slate-300 mt-1 space-y-1">
                      <li><strong>DoubtDesk:</strong> Added doubt sorting and resolved authorization issues in insights and voting flows.</li>
                      <li><strong>Pathfinder-AI:</strong> Shipped API endpoints, schema-stability fixes, and industry salary-insights features.</li>
                      <li><strong>Rezumix:</strong> Improved security with session validation across sensitive GET routes.</li>
                      <li><strong>100 Days 100 Web Projects:</strong> Fixed collision bugs, optimized game loops, and tuned gameplay physics.</li>
                    </ol>
                  </div>

                  <div>
                    <h4 className="font-bold text-white">Smart India Hackathon (SIH 2026)</h4>
                    <p className="text-slate-300 leading-relaxed mt-1">
                      <strong>MediKiosk:</strong> AI patient case-taking system (Ministry of Ayush) enabling conversational history-taking (voice + touch) and ABDM/FHIR integration.<br/>
                      <strong>GlucoMitra:</strong> Maharashtra-first AI diabetes lifestyle platform with 22 Pune vegetarian recipes & SVG glucose charts.
                    </p>
                  </div>
                </div>
              </div>

              {/* Declaration */}
              <div className="pt-2 border-t border-slate-800 text-xs text-slate-400">
                <p className="italic">
                  I hereby declare that the above information is true and correct to the best of my knowledge and belief.
                </p>
                <div className="flex justify-between mt-2 font-mono text-[11px]">
                  <span>Place: Pune</span>
                  <span>Rayhaan Shaikh</span>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
