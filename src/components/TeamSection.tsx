import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TEAM_MEMBERS } from '../data/team';
import { Mail, Phone, ChevronDown, ChevronUp, UserCheck } from 'lucide-react';

export const TeamSection: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});

  const handleImageError = (id: string) => {
    setImageErrors(prev => ({ ...prev, [id]: true }));
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').slice(0, 2);
  };

  return (
    <section id="team" className="py-24 relative bg-[#0D091B]/90 border-t border-b border-purple-500/15 w-full">
      <div className="w-full px-6 sm:px-12 lg:px-16 xl:px-20 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-4xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-xs font-mono text-purple-300">
            <UserCheck className="w-3.5 h-3.5 text-cyan-400" />
            <span>Meet Team NBC</span>
          </div>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
            The Engineers Behind NBC
          </h2>
          <p className="text-slate-300 text-base sm:text-xl">
            A multi-disciplinary software engineering group driving web architecture, mobile applications, Edge AI, and Web3 solutions.
          </p>
        </div>

        {/* Team Grid: 5 Columns on XL screen */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {TEAM_MEMBERS.map((member) => {
            const isExpanded = expandedId === member.id;
            const hasImageError = imageErrors[member.id];

            return (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35 }}
                key={member.id}
                className="glass-panel glass-panel-hover rounded-3xl p-7 flex flex-col items-center text-center justify-between relative group border border-purple-500/20"
              >
                <div className="w-full flex flex-col items-center pt-2">
                  
                  {/* Centered Large Developer Profile Photo */}
                  <div className="relative w-32 h-32 sm:w-36 sm:h-36 rounded-2xl overflow-hidden bg-purple-950 border-2 border-purple-400/30 mb-6 group-hover:border-cyan-400/80 transition-all shadow-xl flex-shrink-0">
                    {!hasImageError ? (
                      <img
                        src={member.image}
                        alt={member.name}
                        onError={() => handleImageError(member.id)}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-tr from-purple-700 to-cyan-600 flex items-center justify-center text-white font-extrabold text-2xl">
                        {getInitials(member.name)}
                      </div>
                    )}
                  </div>

                  {/* Centered Name & Role */}
                  <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-cyan-300 transition-colors leading-snug">
                    {member.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-purple-300 font-medium mt-1 mb-4">
                    {member.role}
                  </p>

                  {/* Bio */}
                  <p className="text-xs sm:text-sm text-slate-300 mb-5 leading-relaxed font-normal">
                    {member.bio}
                  </p>

                  {/* Centered Skills Badges */}
                  <div className="flex flex-wrap items-center justify-center gap-1.5 mb-5">
                    {member.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-purple-950/80 text-purple-200 border border-purple-500/20"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Expandable Key Responsibilities & Contact Chips */}
                <div className="border-t border-purple-500/20 pt-4 mt-auto w-full">
                  <button
                    onClick={() => setExpandedId(isExpanded ? null : member.id)}
                    className="w-full flex items-center justify-center gap-2 text-xs font-mono text-slate-300 hover:text-white py-1 transition-colors"
                  >
                    <span>Key Responsibilities</span>
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4 text-cyan-400" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-400" />
                    )}
                  </button>

                  <AnimatePresence>
                    {isExpanded && (
                      <motion.ul
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="space-y-1.5 pt-3 pb-2 text-xs text-slate-300 font-normal list-disc list-inside text-left"
                      >
                        {member.responsibilities.map((resp, idx) => (
                          <li key={idx} className="leading-snug">
                            {resp}
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>

                  {/* Direct Contact Actions */}
                  <div className="flex flex-col items-center gap-2 pt-4 mt-2 border-t border-purple-500/10 text-xs text-slate-300 font-mono w-full">
                    <a
                      href={`mailto:${member.email}`}
                      className="flex items-center justify-center gap-1.5 hover:text-cyan-300 transition-colors w-full truncate"
                      title={member.email}
                    >
                      <Mail className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                      <span className="truncate">{member.email}</span>
                    </a>
                    <a
                      href={`tel:${member.phone}`}
                      className="flex items-center justify-center gap-1.5 hover:text-purple-300 transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5 text-purple-400 flex-shrink-0" />
                      <span>{member.phone}</span>
                    </a>
                  </div>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
