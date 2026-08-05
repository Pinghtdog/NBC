import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Terminal, Check, Copy, Trophy } from 'lucide-react';
import { getAssetPath } from '../utils/assets';

export const HeroSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const commandText = 'npx team-nbc --status';

  const handleCopy = () => {
    navigator.clipboard.writeText(commandText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="relative pt-36 pb-28 overflow-hidden w-full min-h-[90vh] flex items-center justify-center">
      
      {/* Background Picture 4 with NBC Purple & Cyan Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={getAssetPath('assets/4.jpg')}
          alt="Team NBC Background"
          className="w-full h-full object-cover object-center opacity-55 scale-105"
          onError={(e) => {
            (e.target as HTMLImageElement).src = getAssetPath('assets/team_group.jpg');
          }}
        />
        {/* Soft NBC Logo-Inspired Dark Purple & Cyan Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0714]/95 via-[#0A0714]/75 to-[#0A0714]/40"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0714] via-transparent to-[#0A0714]/60"></div>
      </div>

      {/* NBC Electric Purple & Cyan Glow Orbs */}
      <div className="absolute top-1/4 left-1/4 w-[650px] h-[650px] bg-purple-600/20 rounded-full blur-[170px] pointer-events-none z-0"></div>
      <div className="absolute top-1/3 right-1/4 w-[600px] h-[600px] bg-cyan-500/20 rounded-full blur-[160px] pointer-events-none z-0"></div>

      <div className="w-full px-6 sm:px-12 lg:px-16 xl:px-20 relative z-10">
        
        <div className="max-w-4xl space-y-8">
          
          {/* NBC Brand Badge with Official Logo */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-wrap items-center gap-3"
          >
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-purple-950/80 border border-purple-500/30 text-xs font-mono text-slate-200 shadow-xl backdrop-blur-md">
              <div className="w-6 h-6 rounded-full overflow-hidden bg-slate-950 p-0.5 border border-cyan-400/50 flex-shrink-0">
                <img src={getAssetPath('assets/NBC_Logo.png')} alt="NBC Logo" className="w-full h-full object-contain rounded-full" />
              </div>
              <span className="font-bold text-white tracking-wider">TEAM NBC</span>
              <span className="text-purple-400">•</span>
              <span className="text-cyan-300 font-semibold">Web • Edge AI • Mobile • Web3</span>
            </div>

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-xs font-mono text-cyan-300 backdrop-blur-md">
              <Trophy className="w-3.5 h-3.5 text-cyan-400" />
              <span>DOST 1st Place Winner</span>
            </div>
          </motion.div>

          {/* Main Headline */}
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-6xl lg:text-7xl xl:text-8xl font-extrabold tracking-tight text-white leading-[1.06]"
          >
            Engineers, Builders & Problem Solvers — <br />
            <span className="bg-gradient-to-r from-purple-400 via-indigo-300 to-cyan-400 bg-clip-text text-transparent">
              Team NBC
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg sm:text-xl xl:text-2xl text-slate-200 max-w-3xl font-normal leading-relaxed"
          >
            Building high-performance web applications, edge AI systems, and decentralized solutions.
          </motion.p>

          {/* Action Buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center gap-4 pt-2"
          >
            <a
              href="#projects"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 text-white font-bold text-base shadow-xl shadow-purple-500/25 flex items-center justify-center gap-2 group transition-all"
            >
              <span>Explore Our Projects</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>

            <a
              href="#team"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-purple-950/60 hover:bg-purple-900/60 border border-purple-500/30 text-slate-100 font-bold text-base flex items-center justify-center gap-2 backdrop-blur-md transition-all"
            >
              <span>Meet the Team</span>
            </a>
          </motion.div>

          {/* Quick Command Launcher */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="pt-2 max-w-md"
          >
            <div className="flex items-center justify-between px-5 py-3 rounded-xl bg-purple-950/80 border border-purple-500/20 text-sm font-mono text-slate-200 shadow-inner backdrop-blur-md">
              <div className="flex items-center gap-2.5">
                <Terminal className="w-4 h-4 text-cyan-400" />
                <span>{commandText}</span>
              </div>
              <button
                onClick={handleCopy}
                className="p-1.5 rounded hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
                title="Copy command"
              >
                {copied ? <Check className="w-4 h-4 text-cyan-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </motion.div>

          {/* Metrics Row */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="pt-8 border-t border-purple-500/20 grid grid-cols-3 gap-6 text-left max-w-2xl"
          >
            <div>
              <div className="text-3xl sm:text-4xl font-extrabold text-white font-mono flex items-center gap-1.5">
                5 <span className="text-purple-300 text-xs sm:text-sm font-sans uppercase">Engineers</span>
              </div>
              <div className="text-xs sm:text-sm text-slate-400 mt-1">Core NBC Members</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-extrabold text-cyan-300 font-mono flex items-center gap-1.5">
                1st <span className="text-xs sm:text-sm text-cyan-400 font-sans uppercase">DOST Award</span>
              </div>
              <div className="text-xs sm:text-sm text-slate-400 mt-1">Game Dev Winner</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-extrabold text-purple-400 font-mono">3+</div>
              <div className="text-xs sm:text-sm text-slate-400 mt-1">Specialized Pillars</div>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};
