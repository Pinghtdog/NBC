import React from 'react';
import { motion } from 'framer-motion';
import { 
  Code2, Zap, Layout, Globe, Smartphone, Database, 
  Server, HardDrive, Network, Cpu, Eye, Terminal, 
  Binary, Gamepad2, Palette, Blocks, Layers 
} from 'lucide-react';

interface TechAppIcon {
  name: string;
  category: string;
  iconName: string;
  bgGradient: string;
  iconColor: string;
  label: string;
}

const TECH_APP_ICONS: TechAppIcon[] = [
  { name: 'React', label: 'React', category: 'Frontend', iconName: 'Code2', bgGradient: 'from-sky-900/90 to-blue-950', iconColor: 'text-sky-400' },
  { name: 'Vite', label: 'Vite', category: 'Frontend', iconName: 'Zap', bgGradient: 'from-purple-900/90 to-indigo-950', iconColor: 'text-yellow-400' },
  { name: 'Tailwind CSS', label: 'Tailwind', category: 'Frontend', iconName: 'Layout', bgGradient: 'from-cyan-900/90 to-teal-950', iconColor: 'text-cyan-400' },
  { name: 'Next.js', label: 'Next.js', category: 'Frontend', iconName: 'Globe', bgGradient: 'from-slate-800 to-slate-950', iconColor: 'text-white' },
  { name: 'Flutter', label: 'Flutter', category: 'Mobile', iconName: 'Smartphone', bgGradient: 'from-blue-900/90 to-sky-950', iconColor: 'text-sky-300' },
  { name: 'Supabase', label: 'Supabase', category: 'Backend', iconName: 'Database', bgGradient: 'from-emerald-900/90 to-teal-950', iconColor: 'text-emerald-400' },
  { name: 'Node.js', label: 'Node.js', category: 'Backend', iconName: 'Server', bgGradient: 'from-green-900/90 to-emerald-950', iconColor: 'text-green-400' },
  { name: 'PostgreSQL', label: 'Postgres', category: 'Backend', iconName: 'HardDrive', bgGradient: 'from-blue-950 to-indigo-950', iconColor: 'text-blue-300' },
  { name: 'REST APIs', label: 'REST API', category: 'Backend', iconName: 'Network', bgGradient: 'from-indigo-900/90 to-slate-950', iconColor: 'text-indigo-400' },
  { name: 'Local LLMs', label: 'Local LLM', category: 'Edge AI', iconName: 'Cpu', bgGradient: 'from-teal-900/90 to-emerald-950', iconColor: 'text-teal-300' },
  { name: 'Vision Backbones', label: 'Vision AI', category: 'Edge AI', iconName: 'Eye', bgGradient: 'from-amber-900/90 to-orange-950', iconColor: 'text-amber-400' },
  { name: 'Linux / HomeLab', label: 'Linux', category: 'Systems', iconName: 'Terminal', bgGradient: 'from-orange-900/90 to-slate-950', iconColor: 'text-orange-400' },
  { name: 'Python', label: 'Python', category: 'Systems', iconName: 'Binary', bgGradient: 'from-yellow-900/90 to-blue-950', iconColor: 'text-yellow-400' },
  { name: 'Godot Engine', label: 'Godot', category: 'Game Dev', iconName: 'Gamepad2', bgGradient: 'from-blue-900/90 to-sky-950', iconColor: 'text-blue-400' },
  { name: 'Aseprite', label: 'Aseprite', category: 'Art', iconName: 'Palette', bgGradient: 'from-pink-900/90 to-purple-950', iconColor: 'text-pink-400' },
  { name: 'Cardano Blockchain', label: 'Cardano', category: 'Web3', iconName: 'Blocks', bgGradient: 'from-cyan-950 to-blue-950', iconColor: 'text-cyan-300' },
];

const ICON_MAP: Record<string, React.ElementType> = {
  Code2, Zap, Layout, Globe, Smartphone, Database,
  Server, HardDrive, Network, Cpu, Eye, Terminal,
  Binary, Gamepad2, Palette, Blocks
};

export const TechStackGrid: React.FC = () => {
  return (
    <section id="tech" className="py-20 relative w-full">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center">
        
        {/* Previous Tech Stack Header & Description */}
        <div className="text-center space-y-4 max-w-4xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-mono text-emerald-400">
            <Layers className="w-3.5 h-3.5" />
            <span>Infrastructure & Tooling</span>
          </div>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
            Our Core Tech Stack
          </h2>
          <p className="text-slate-400 text-base sm:text-xl">
            Engineered with modern web frameworks, edge intelligent systems, custom 2D engines, and Web3 protocols.
          </p>
        </div>

        {/* Compact Squircle App Icon Tile Grid */}
        <div className="bg-slate-950/80 border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-xl w-full max-w-2xl">
          <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 gap-3.5 sm:gap-4 justify-items-center">
            {TECH_APP_ICONS.map((item, idx) => {
              const IconComponent = ICON_MAP[item.iconName] || Code2;

              return (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.2, delay: idx * 0.02 }}
                  whileHover={{ scale: 1.1, y: -2 }}
                  key={item.name}
                  className="group relative flex flex-col items-center cursor-pointer"
                >
                  {/* Squircle App Icon Tile */}
                  <div 
                    className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br ${item.bgGradient} border border-white/15 shadow-lg flex items-center justify-center transition-all group-hover:border-white/40 group-hover:shadow-blue-500/20`}
                  >
                    <IconComponent className={`w-7 h-7 sm:w-8 sm:h-8 ${item.iconColor} group-hover:scale-110 transition-transform`} />
                  </div>

                  {/* App Label under Icon */}
                  <span className="text-[11px] font-semibold text-slate-300 group-hover:text-white mt-1.5 truncate max-w-[70px] text-center font-mono">
                    {item.label}
                  </span>

                  {/* Tooltip on Hover */}
                  <div className="absolute -top-9 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none bg-slate-900 text-white text-[10px] font-mono px-2.5 py-1 rounded-md border border-white/20 shadow-xl whitespace-nowrap z-30">
                    {item.name} ({item.category})
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
