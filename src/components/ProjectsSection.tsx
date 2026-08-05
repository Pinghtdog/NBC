import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PROJECTS } from '../data/projects';
import type { Project } from '../data/projects';
import { Activity, Trophy, ShieldCheck, ArrowRight, X, Sparkles, Check, Cpu, Rocket, Shield, Clock } from 'lucide-react';

const ICON_MAP: Record<string, React.ElementType> = {
  Activity,
  Trophy,
  ShieldCheck
};

export const ProjectsSection: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-24 relative bg-[#090D18]/90 border-t border-white/5 w-full">
      <div className="w-full px-6 sm:px-12 lg:px-16 xl:px-20 relative z-10">
        
        {/* Header */}
        <div className="text-center space-y-4 max-w-4xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-mono text-blue-400">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            <span>Featured Engineering Work</span>
          </div>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
            High-Impact Projects Built by NBC
          </h2>
          <p className="text-slate-400 text-base sm:text-xl">
            From smart city telehealth networks to award-winning multiplayer games and Web3 security protocols.
          </p>
        </div>

        {/* Projects Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project, idx) => {
            const IconComponent = ICON_MAP[project.iconName] || Activity;

            return (
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                key={project.id}
                className="glass-panel glass-panel-hover rounded-2xl p-8 flex flex-col justify-between relative group border border-white/10 overflow-hidden"
              >
                {/* Top Subtle Accent Bar */}
                <div 
                  className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${
                    project.id === 'trash-dash' 
                      ? 'from-emerald-500 to-green-400'
                      : project.id === 'ataman'
                      ? 'from-blue-500 to-indigo-500'
                      : 'from-cyan-500 to-blue-500'
                  }`}
                ></div>

                <div>
                  {/* Category & Icon */}
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-xs font-mono text-slate-400 px-3 py-1 rounded-md bg-slate-900 border border-white/5">
                      {project.category}
                    </span>
                    <div className="w-11 h-11 rounded-xl bg-slate-900 border border-white/10 flex items-center justify-center text-blue-400 group-hover:scale-110 transition-transform">
                      <IconComponent className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl font-extrabold text-white group-hover:text-blue-400 transition-colors leading-snug">
                    {project.title}
                  </h3>

                  {/* Award Banner */}
                  {project.award && (
                    <div className="mt-3.5 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold font-mono flex items-center gap-2">
                      <span>{project.award}</span>
                    </div>
                  )}

                  {/* Description */}
                  <p className="text-sm sm:text-base text-slate-300 mt-4 leading-relaxed font-normal">
                    {project.description}
                  </p>

                  {/* Metrics */}
                  <div className="grid grid-cols-3 gap-2 mt-6 p-4 rounded-xl bg-slate-900/90 border border-white/5">
                    {project.metrics.map((metric, i) => (
                      <div key={i} className="text-center">
                        <div className="text-xs sm:text-sm font-bold text-white font-mono truncate">{metric.value}</div>
                        <div className="text-[10px] sm:text-xs text-slate-400 mt-0.5 truncate">{metric.label}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer Tags & CTA */}
                <div className="pt-6 mt-6 border-t border-white/10 flex items-center justify-between">
                  <div className="flex flex-wrap gap-1.5 max-w-[70%]">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded text-[10px] sm:text-xs font-mono bg-blue-500/10 text-blue-300 border border-blue-500/20"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <button
                    onClick={() => setSelectedProject(project)}
                    className="p-3 rounded-xl bg-blue-600/20 hover:bg-blue-600 text-blue-400 hover:text-white border border-blue-500/30 transition-all flex items-center justify-center font-bold text-xs gap-1.5"
                    aria-label={`View details for ${project.title}`}
                  >
                    <span>Read Specs</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>

      {/* Rich Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="glass-panel rounded-3xl max-w-3xl w-full p-6 sm:p-10 relative border border-white/20 shadow-2xl overflow-y-auto max-h-[90vh] my-8 space-y-6 bg-slate-950/90 text-slate-100"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-6 right-6 p-2 rounded-xl bg-slate-900 text-slate-400 hover:text-white border border-white/10 transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Category Pill & Title */}
              <div className="space-y-3">
                <span className="text-xs font-mono px-3.5 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
                  {selectedProject.category}
                </span>

                <h3 className="text-3xl font-extrabold text-white tracking-tight">
                  {selectedProject.title}
                </h3>

                {selectedProject.award && (
                  <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs sm:text-sm font-bold font-mono flex items-center gap-2">
                    <Trophy className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    <span>{selectedProject.award}</span>
                  </div>
                )}
              </div>

              {/* Overview */}
              {selectedProject.overview ? (
                <div className="space-y-2 pt-2 border-t border-white/10">
                  <h4 className="text-xs font-mono uppercase text-blue-400 tracking-wider font-semibold">
                    Project Overview
                  </h4>
                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                    {selectedProject.overview}
                  </p>
                </div>
              ) : (
                <p className="text-slate-300 text-sm leading-relaxed border-t border-white/10 pt-4">
                  {selectedProject.description}
                </p>
              )}

              {/* Core Features Section */}
              {selectedProject.coreFeatures && (
                <div className="space-y-3 pt-4 border-t border-white/10">
                  <h4 className="text-xs font-mono uppercase text-emerald-400 tracking-wider font-semibold flex items-center gap-2">
                    <Cpu className="w-4 h-4 text-emerald-400" />
                    Core Features & Capabilities
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {selectedProject.coreFeatures.map((feat, i) => (
                      <div key={i} className="p-3.5 rounded-xl bg-slate-900/90 border border-white/5 space-y-1">
                        <div className="text-xs font-bold text-white flex items-center gap-2">
                          <Check className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                          <span>{feat.title}</span>
                        </div>
                        <p className="text-[11px] text-slate-400 leading-snug pl-5">
                          {feat.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Why ATAMAN Now Section */}
              {selectedProject.whyNow && (
                <div className="space-y-2 pt-4 border-t border-white/10">
                  <h4 className="text-xs font-mono uppercase text-cyan-400 tracking-wider font-semibold flex items-center gap-2">
                    <Rocket className="w-4 h-4 text-cyan-400" />
                    Why ATAMAN Now
                  </h4>
                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed p-4 rounded-xl bg-slate-900/80 border border-white/5">
                    {selectedProject.whyNow}
                  </p>
                </div>
              )}

              {/* Deployment Phases */}
              {selectedProject.phases && (
                <div className="space-y-3 pt-4 border-t border-white/10">
                  <h4 className="text-xs font-mono uppercase text-purple-400 tracking-wider font-semibold flex items-center gap-2">
                    <Clock className="w-4 h-4 text-purple-400" />
                    Deployment Phases
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {selectedProject.phases.map((p, i) => (
                      <div key={i} className="p-3.5 rounded-xl bg-slate-900/90 border border-white/5 space-y-1">
                        <div className="text-[10px] font-mono text-purple-400 uppercase font-bold">{p.phase}</div>
                        <div className="text-xs font-bold text-white">{p.title}</div>
                        <p className="text-[11px] text-slate-400 leading-snug">{p.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Key Technical Highlights fallback */}
              {!selectedProject.coreFeatures && (
                <div className="space-y-2 pt-2 border-t border-white/10">
                  <h4 className="text-xs font-mono uppercase text-slate-400 tracking-wider">
                    Key Technical Highlights
                  </h4>
                  <div className="space-y-2">
                    {selectedProject.details.map((detail, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-200">
                        <Check className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                        <span>{detail}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Metrics */}
              <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/10">
                {selectedProject.metrics.map((m, i) => (
                  <div key={i} className="p-3 rounded-xl bg-slate-900 border border-white/5 text-center">
                    <div className="text-xs sm:text-sm font-bold text-white font-mono">{m.value}</div>
                    <div className="text-[10px] text-slate-400 mt-0.5">{m.label}</div>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end pt-4">
                <button
                  onClick={() => setSelectedProject(null)}
                  className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition-colors"
                >
                  Close Specification Modal
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
};
