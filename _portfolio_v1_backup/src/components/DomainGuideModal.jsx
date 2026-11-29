import { useState } from 'react';
import { 
  Globe, 
  X, 
  CheckCircle2, 
  Copy, 
  Check, 
  ExternalLink, 
  Server, 
  ShieldCheck, 
  ArrowRight,
  Sparkles
} from 'lucide-react';

export default function DomainGuideModal({ isOpen, onClose }) {
  const [activeTab, setActiveTab] = useState('vercel');
  const [copiedField, setCopiedField] = useState('');

  if (!isOpen) return null;

  const handleCopy = (text, field) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(''), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/85 backdrop-blur-md overflow-y-auto">
      <div className="w-full max-w-3xl bg-slate-950 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col">
        
        {/* Header */}
        <div className="px-6 py-4 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
              <Globe className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <span>How to See Your Profile on</span>
                <span className="font-mono text-cyan-400">rayhaan.cv</span>
              </h3>
              <p className="text-xs text-slate-400">Quick 2-minute setup guide to connect your domain with free hosting & SSL</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Deployment Platform Tabs */}
        <div className="px-6 pt-4 bg-slate-950 border-b border-slate-800/80 flex items-center gap-2">
          <button
            onClick={() => setActiveTab('vercel')}
            className={`pb-3 px-3 text-xs font-semibold flex items-center gap-2 border-b-2 transition-all ${
              activeTab === 'vercel'
                ? 'border-cyan-400 text-cyan-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <span>Vercel (Recommended)</span>
            <span className="text-[10px] px-1.5 py-0.2 rounded bg-cyan-500/10 text-cyan-400 font-mono">Fastest</span>
          </button>

          <button
            onClick={() => setActiveTab('github')}
            className={`pb-3 px-3 text-xs font-semibold flex items-center gap-2 border-b-2 transition-all ${
              activeTab === 'github'
                ? 'border-cyan-400 text-cyan-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <span>GitHub Pages</span>
          </button>

          <button
            onClick={() => setActiveTab('cloudflare')}
            className={`pb-3 px-3 text-xs font-semibold flex items-center gap-2 border-b-2 transition-all ${
              activeTab === 'cloudflare'
                ? 'border-cyan-400 text-cyan-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <span>Cloudflare Pages</span>
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-sm text-slate-300">
          
          {/* Vercel Option */}
          {activeTab === 'vercel' && (
            <div className="space-y-5">
              <div className="p-4 rounded-2xl bg-cyan-950/20 border border-cyan-500/30 text-xs text-cyan-200 flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                <p>
                  <strong>Why Vercel?</strong> It gives you automatic deployment on every git push, global edge CDN, and issues a <strong>free automatic SSL HTTPS certificate</strong> for <code className="bg-cyan-950 px-1 py-0.5 rounded font-mono">rayhaan.cv</code>!
                </p>
              </div>

              {/* Step 1 */}
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-cyan-500 text-slate-950 font-bold text-xs flex items-center justify-center">1</span>
                  <h4 className="font-semibold text-white">Push this code to GitHub</h4>
                </div>
                <div className="ml-8 p-3 rounded-xl bg-slate-900/80 border border-slate-800 font-mono text-xs text-slate-300 flex items-center justify-between">
                  <code>git init && git add . && git commit -m "feat: rayhaan.cv profile"</code>
                  <button
                    onClick={() => handleCopy('git init && git add . && git commit -m "feat: rayhaan.cv profile"', 'git')}
                    className="p-1 hover:text-white"
                  >
                    {copiedField === 'git' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Step 2 */}
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-cyan-500 text-slate-950 font-bold text-xs flex items-center justify-center">2</span>
                  <h4 className="font-semibold text-white">Deploy on Vercel</h4>
                </div>
                <p className="ml-8 text-xs text-slate-400">
                  Go to <a href="https://vercel.com" target="_blank" rel="noreferrer" className="text-cyan-400 underline">vercel.com</a>, log in with GitHub, click <strong>"Add New Project"</strong>, and import this repository. Click <strong>Deploy</strong> (Framework Preset: Vite).
                </p>
              </div>

              {/* Step 3 */}
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-cyan-500 text-slate-950 font-bold text-xs flex items-center justify-center">3</span>
                  <h4 className="font-semibold text-white">Add your custom domain on Vercel</h4>
                </div>
                <p className="ml-8 text-xs text-slate-400">
                  In your Vercel project dashboard, go to <strong>Settings → Domains</strong> and type <code className="bg-slate-900 text-cyan-300 px-1 py-0.5 rounded font-mono">rayhaan.cv</code> and click <strong>Add</strong>.
                </p>
              </div>

              {/* Step 4: DNS Records */}
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-cyan-500 text-slate-950 font-bold text-xs flex items-center justify-center">4</span>
                  <h4 className="font-semibold text-white">Update DNS Records at your domain registrar</h4>
                </div>
                <p className="ml-8 text-xs text-slate-400">
                  Open where you purchased <code className="text-cyan-300 font-mono">rayhaan.cv</code> (GoDaddy, Namecheap, Porkbun, Hostinger, etc.) and open <strong>DNS Management</strong>:
                </p>

                {/* DNS Table */}
                <div className="ml-8 overflow-x-auto rounded-xl border border-slate-800">
                  <table className="w-full text-left text-xs font-mono">
                    <thead className="bg-slate-900 text-slate-400">
                      <tr>
                        <th className="p-3">Type</th>
                        <th className="p-3">Name / Host</th>
                        <th className="p-3">Value / Target</th>
                        <th className="p-3">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/80 bg-slate-950">
                      <tr>
                        <td className="p-3 text-cyan-400 font-bold">A</td>
                        <td className="p-3 text-slate-300">@ (or leave empty)</td>
                        <td className="p-3 text-white font-bold">76.76.21.21</td>
                        <td className="p-3">
                          <button
                            onClick={() => handleCopy('76.76.21.21', 'ip')}
                            className="px-2 py-1 rounded bg-slate-900 hover:bg-slate-800 text-[11px] text-cyan-400 flex items-center gap-1"
                          >
                            {copiedField === 'ip' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                            <span>Copy IP</span>
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3 text-indigo-400 font-bold">CNAME</td>
                        <td className="p-3 text-slate-300">www</td>
                        <td className="p-3 text-white font-bold">cname.vercel-dns.com</td>
                        <td className="p-3">
                          <button
                            onClick={() => handleCopy('cname.vercel-dns.com', 'cname')}
                            className="px-2 py-1 rounded bg-slate-900 hover:bg-slate-800 text-[11px] text-indigo-400 flex items-center gap-1"
                          >
                            {copiedField === 'cname' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                            <span>Copy CNAME</span>
                          </button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <p className="ml-8 text-[11px] text-slate-500">
                  ⏳ DNS propagation usually takes 5 to 15 minutes. Once verified, visit <span className="text-cyan-400 font-mono">https://rayhaan.cv</span> and your profile will be live with full SSL security!
                </p>
              </div>
            </div>
          )}

          {/* GitHub Pages Option */}
          {activeTab === 'github' && (
            <div className="space-y-4 text-xs">
              <p>You can also host directly from GitHub Pages:</p>
              <ol className="list-decimal list-inside space-y-2 text-slate-300">
                <li>Push the repository to GitHub: <code className="font-mono text-cyan-400">dreynox/rayhaan.cv</code></li>
                <li>Add a file named <code className="font-mono text-cyan-400">public/CNAME</code> containing the single line: <code className="font-mono text-white">rayhaan.cv</code></li>
                <li>Go to <strong>Repository Settings → Pages</strong></li>
                <li>Under <strong>Build and deployment</strong>, choose GitHub Actions (or deploy from branch /dist)</li>
                <li>Under <strong>Custom domain</strong>, enter <code className="font-mono text-cyan-400">rayhaan.cv</code> and check <strong>Enforce HTTPS</strong></li>
                <li>In your DNS provider, point A records to GitHub's IPs:
                  <div className="mt-2 p-2 bg-slate-900 rounded font-mono text-[11px] space-y-1">
                    <div>185.199.108.153</div>
                    <div>185.199.109.153</div>
                    <div>185.199.110.153</div>
                    <div>185.199.111.153</div>
                  </div>
                </li>
              </ol>
            </div>
          )}

          {/* Cloudflare Option */}
          {activeTab === 'cloudflare' && (
            <div className="space-y-4 text-xs">
              <p>Deploying with Cloudflare Pages gives zero-latency edge caching:</p>
              <ol className="list-decimal list-inside space-y-2 text-slate-300">
                <li>Log in to Cloudflare Dashboard and select <strong>Workers & Pages</strong></li>
                <li>Click <strong>Create application → Pages → Connect to Git</strong></li>
                <li>Select <code className="font-mono text-cyan-400">rayhaan.cv</code> repo</li>
                <li>Build settings: Framework Preset <strong>Vite</strong>, Build command <code className="font-mono">npm run build</code>, Output directory <code className="font-mono">dist</code></li>
                <li>Once deployed, click <strong>Custom domains</strong> and enter <code className="font-mono text-cyan-400">rayhaan.cv</code></li>
                <li>If your DNS is managed on Cloudflare, it automatically configures all CNAME and SSL certs without manual input!</li>
              </ol>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-900 border-t border-slate-800 flex items-center justify-between text-xs">
          <span className="text-slate-400">Need help? You can test locally right now:</span>
          <div className="flex items-center gap-2">
            <span className="font-mono px-2 py-1 rounded bg-slate-950 text-cyan-400 border border-slate-800">
              npm run dev
            </span>
            <button
              onClick={onClose}
              className="px-4 py-1.5 rounded-xl bg-cyan-500 text-slate-950 font-bold hover:bg-cyan-400 transition-colors"
            >
              Got it!
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
