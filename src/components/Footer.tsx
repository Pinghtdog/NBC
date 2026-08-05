import React, { useState } from 'react';
import { Mail, Phone, ArrowUpRight, Check, Copy, Globe } from 'lucide-react';
import { TEAM_MEMBERS } from '../data/team';
import { getAssetPath } from '../utils/assets';

export const Footer: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const leadEmail = 'liyahregacho@gmail.com';

  const copyEmail = () => {
    navigator.clipboard.writeText(leadEmail);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer id="contact" className="relative bg-[#06040C] border-t border-purple-500/20 pt-20 pb-12 overflow-hidden w-full">
      {/* Glow FX */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-purple-600/15 rounded-full blur-[160px] pointer-events-none"></div>

      <div className="w-full px-6 sm:px-12 lg:px-16 xl:px-20 relative z-10">
        
        {/* Main Inquiry Card */}
        <div className="glass-panel rounded-3xl p-8 sm:p-14 border border-purple-500/25 mb-16 relative overflow-hidden bg-gradient-to-br from-purple-950/80 via-slate-900/90 to-purple-950">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8 space-y-4">
              <span className="px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs font-mono text-cyan-300">
                Ready for Innovation
              </span>
              <h3 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
                Have a project or collaboration in mind?
              </h3>
              <p className="text-slate-200 text-base sm:text-lg max-w-2xl font-normal">
                Team NBC is available for custom web applications, edge AI system architecture, mobile solutions, and Web3 developments.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3.5 justify-end">
              <a
                href={`mailto:${leadEmail}`}
                className="w-full px-6 py-4 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 text-white font-semibold text-base flex items-center justify-center gap-2 shadow-lg shadow-purple-500/20 transition-all"
              >
                <Mail className="w-4 h-4" />
                <span>Email Team Leader</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <button
                onClick={copyEmail}
                className="w-full px-6 py-4 rounded-xl bg-purple-950/80 hover:bg-purple-900/80 border border-purple-500/20 text-slate-200 hover:text-white font-semibold text-base flex items-center justify-center gap-2 transition-all"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-cyan-400" />
                    <span className="text-cyan-300">Copied to Clipboard!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-slate-400" />
                    <span>Copy Primary Email</span>
                  </>
                )}
              </button>
            </div>

          </div>

          {/* Member Direct Contacts Bar */}
          <div className="mt-12 pt-8 border-t border-purple-500/20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {TEAM_MEMBERS.map((member) => (
              <div key={member.id} className="p-4 rounded-xl bg-purple-950/90 border border-purple-500/10 space-y-1.5">
                <div className="text-xs font-bold text-white truncate">{member.name}</div>
                <div className="text-[11px] text-cyan-300 truncate">{member.role.split('&')[0]}</div>
                <div className="pt-1 flex items-center gap-2 text-[10px] font-mono text-slate-300">
                  <a href={`tel:${member.phone}`} className="hover:text-cyan-300 flex items-center gap-1 transition-colors">
                    <Phone className="w-3 h-3 text-cyan-400" />
                    {member.phone}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-8 border-t border-purple-500/20 text-xs sm:text-sm text-slate-400">
          
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full overflow-hidden bg-purple-950 border border-purple-400/30 p-0.5 flex items-center justify-center">
              <img src={getAssetPath('assets/NBC_Logo.png')} alt="NBC Logo" className="w-full h-full object-contain rounded-full" />
            </div>
            <div>
              <span className="font-bold text-white tracking-wider text-base">NBC</span>
              <span className="mx-2 text-purple-400/60">•</span>
              <span>High-Performance Engineering Group</span>
            </div>
          </div>

          <div className="flex items-center gap-8 font-mono">
            <a href="#projects" className="hover:text-white transition-colors">Projects</a>
            <a href="#tech" className="hover:text-white transition-colors">Tech Stack</a>
            <a href="#team" className="hover:text-white transition-colors">Team</a>
            <a href="https://github.com/Pinghtdog/NBC" target="_blank" rel="noreferrer" className="hover:text-white transition-colors flex items-center gap-1.5">
              <Globe className="w-4 h-4 text-cyan-400" /> Repository
            </a>
          </div>

          <div>
            © {new Date().getFullYear()} Team NBC. All rights reserved.
          </div>

        </div>

      </div>
    </footer>
  );
};
