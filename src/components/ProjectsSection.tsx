import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PROJECTS } from '../data/projects';
import type { Project } from '../data/projects';
import { Activity, Trophy, ArrowRight, X, Sparkles, Check, Cpu, Rocket, Clock } from 'lucide-react';

export const ProjectsSection: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const ataman = PROJECTS[0]; // Flagship Project

  return (
    <section id="projects" className="py-20 relative bg-[#090616]/90 border-t border-purple-500/15 w-full">
      <div className="w-full px-6 sm:px-12 lg:px-16 xl:px-20 relative z-10">
        
        {/* Header */}
        <div className="text-center space-y-3 max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-xs font-mono text-cyan-300">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>Flagship Engineering Innovation</span>
          </div>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
            Featured Smart City Solution
          </h2>
          <p className="text-slate-300 text-base sm:text-xl">
            A city-wide automated telehealth & emergency response platform engineered for high performance and real-time interoperability.
          </p>
        </div>

        {/* Full-Width ATAMAN Flagship Showcase Card */}
        {ataman && (
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="glass-panel rounded-3xl p-8 sm:p-12 relative border border-purple-500/30 overflow-hidden bg-gradient-to-br from-purple-950/70 via-slate-950 to-slate-900 shadow-2xl space-y-8"
            >
              {/* Glowing Ambient Backdrop */}
              <div className="absolute -top-24 -right-24 w-96 h-96 bg-cyan-500/15 rounded-full blur-[140px] pointer-events-none"></div>

              {/* Card Top Row */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-purple-500/20 pb-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-purple-900/60 border border-purple-500/30 flex items-center justify-center text-cyan-300 shadow-inner">
                    <Activity className="w-6 h-6 text-cyan-400" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-cyan-300 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20">
                      {ataman.category}
                    </span>
                    <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mt-1">
                      {ataman.title}
                    </h3>
                  </div>
                </div>

                {ataman.award && (
                  <div className="px-4 py-2 rounded-xl bg-purple-950/90 border border-purple-500/40 text-cyan-300 text-xs sm:text-sm font-bold font-mono flex items-center gap-2 shadow-lg">
                    <Trophy className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                    <span>{ataman.award}</span>
                  </div>
                )}
              </div>

              {/* Description & Core Specs Preview */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-4">
                  <p className="text-base sm:text-lg text-slate-200 leading-relaxed font-normal">
                    {ataman.description}
                  </p>
                  
                  {/* Quick Feature Badges Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                    {ataman.coreFeatures?.slice(0, 4).map((feat, i) => (
                      <div key={i} className="p-3 rounded-xl bg-purple-950/60 border border-purple-500/15 text-xs text-slate-200 flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                        <span className="font-semibold text-white">{feat.title}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Metrics Box */}
                <div className="lg:col-span-5 p-6 rounded-2xl bg-purple-950/80 border border-purple-500/25 space-y-4">
                  <div className="text-xs font-mono text-purple-300 uppercase tracking-wider font-semibold">
                    Key Performance Indicators
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    {ataman.metrics.map((metric, i) => (
                      <div key={i} className="p-3 rounded-xl bg-slate-950/90 border border-purple-500/10 text-center">
                        <div className="text-sm sm:text-base font-bold text-cyan-300 font-mono">{metric.value}</div>
                        <div className="text-[10px] text-slate-400 mt-1">{metric.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Tags & Read Specs Action */}
              <div className="pt-6 border-t border-purple-500/20 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-2">
                  {ataman.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-lg text-xs font-mono bg-purple-950/90 text-cyan-200 border border-purple-500/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <button
                  onClick={() => setSelectedProject(ataman)}
                  className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 text-white font-bold text-sm shadow-xl shadow-purple-500/25 flex items-center justify-center gap-2 transition-all"
                >
                  <span>Explore Full Technical Case Study</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </motion.div>
          </div>
        )}

      </div>

      {/* Rich Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="glass-panel rounded-3xl max-w-3xl w-full p-6 sm:p-10 relative border border-purple-500/30 shadow-2xl overflow-y-auto max-h-[90vh] my-8 space-y-6 bg-slate-950/95 text-slate-100"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-6 right-6 p-2 rounded-xl bg-purple-950 text-slate-400 hover:text-white border border-purple-500/20 transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Category Pill & Title */}
              <div className="space-y-3">
                <span className="text-xs font-mono px-3.5 py-1 rounded-full bg-purple-500/10 text-cyan-300 border border-purple-500/20">
                  {selectedProject.category}
                </span>

                <h3 className="text-3xl font-extrabold text-white tracking-tight">
                  {selectedProject.title}
                </h3>

                {selectedProject.award && (
                  <div className="p-3.5 rounded-xl bg-purple-950 border border-purple-500/30 text-cyan-300 text-xs sm:text-sm font-bold font-mono flex items-center gap-2">
                    <Trophy className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                    <span>{selectedProject.award}</span>
                  </div>
                )}
              </div>

              {/* Overview */}
              {selectedProject.overview && (
                <div className="space-y-2 pt-2 border-t border-purple-500/20">
                  <h4 className="text-xs font-mono uppercase text-cyan-300 tracking-wider font-semibold">
                    Project Overview
                  </h4>
                  <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
                    {selectedProject.overview}
                  </p>
                </div>
              )}

              {/* Core Features Section */}
              {selectedProject.coreFeatures && (
                <div className="space-y-3 pt-4 border-t border-purple-500/20">
                  <h4 className="text-xs font-mono uppercase text-purple-300 tracking-wider font-semibold flex items-center gap-2">
                    <Cpu className="w-4 h-4 text-purple-400" />
                    Core Features & Capabilities
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {selectedProject.coreFeatures.map((feat, i) => (
                      <div key={i} className="p-3.5 rounded-xl bg-purple-950/80 border border-purple-500/15 space-y-1">
                        <div className="text-xs font-bold text-white flex items-center gap-2">
                          <Check className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                          <span>{feat.title}</span>
                        </div>
                        <p className="text-[11px] text-slate-300 leading-snug pl-5">
                          {feat.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Why ATAMAN Now Section */}
              {selectedProject.whyNow && (
                <div className="space-y-2 pt-4 border-t border-purple-500/20">
                  <h4 className="text-xs font-mono uppercase text-cyan-300 tracking-wider font-semibold flex items-center gap-2">
                    <Rocket className="w-4 h-4 text-cyan-400" />
                    Why ATAMAN Now
                  </h4>
                  <p className="text-slate-200 text-xs sm:text-sm leading-relaxed p-4 rounded-xl bg-purple-950/70 border border-purple-500/15">
                    {selectedProject.whyNow}
                  </p>
                </div>
              )}

              {/* Deployment Phases */}
              {selectedProject.phases && (
                <div className="space-y-3 pt-4 border-t border-purple-500/20">
                  <h4 className="text-xs font-mono uppercase text-purple-300 tracking-wider font-semibold flex items-center gap-2">
                    <Clock className="w-4 h-4 text-purple-400" />
                    Deployment Phases
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {selectedProject.phases.map((p, i) => (
                      <div key={i} className="p-3.5 rounded-xl bg-purple-950/80 border border-purple-500/15 space-y-1">
                        <div className="text-[10px] font-mono text-cyan-300 uppercase font-bold">{p.phase}</div>
                        <div className="text-xs font-bold text-white">{p.title}</div>
                        <p className="text-[11px] text-slate-300 leading-snug">{p.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Metrics */}
              <div className="grid grid-cols-3 gap-3 pt-4 border-t border-purple-500/20">
                {selectedProject.metrics.map((m, i) => (
                  <div key={i} className="p-3 rounded-xl bg-purple-950 border border-purple-500/20 text-center">
                    <div className="text-xs sm:text-sm font-bold text-white font-mono">{m.value}</div>
                    <div className="text-[10px] text-slate-400 mt-0.5">{m.label}</div>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end pt-4">
                <button
                  onClick={() => setSelectedProject(null)}
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-600 text-white font-semibold text-sm transition-colors"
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
