export interface TechItem {
  name: string;
  category: 'Frontend & Web' | 'Backend & Database' | 'Systems & Edge AI' | 'Specialized Technologies';
  description: string;
  iconName: string;
  level: string;
  badgeColor: string;
}

export const TECH_STACK: TechItem[] = [
  // Frontend & Web
  {
    name: 'React',
    category: 'Frontend & Web',
    description: 'Dynamic component-driven web UI development.',
    iconName: 'Code2',
    level: 'Advanced',
    badgeColor: 'border-blue-500/30 text-blue-400 bg-blue-500/10'
  },
  {
    name: 'Vite',
    category: 'Frontend & Web',
    description: 'Lightning-fast modern frontend build tooling.',
    iconName: 'Zap',
    level: 'Expert',
    badgeColor: 'border-purple-500/30 text-purple-400 bg-purple-500/10'
  },
  {
    name: 'Tailwind CSS',
    category: 'Frontend & Web',
    description: 'Utility-first CSS engine for responsive designs.',
    iconName: 'Layout',
    level: 'Expert',
    badgeColor: 'border-cyan-500/30 text-cyan-400 bg-cyan-500/10'
  },
  {
    name: 'Next.js',
    category: 'Frontend & Web',
    description: 'Full-stack React framework with SSR and App Router.',
    iconName: 'Globe',
    level: 'Advanced',
    badgeColor: 'border-slate-400/30 text-slate-300 bg-slate-400/10'
  },
  {
    name: 'Flutter',
    category: 'Frontend & Web',
    description: 'Cross-platform mobile UI engineering engine.',
    iconName: 'Smartphone',
    level: 'Proficient',
    badgeColor: 'border-sky-500/30 text-sky-400 bg-sky-500/10'
  },

  // Backend & Database
  {
    name: 'Supabase',
    category: 'Backend & Database',
    description: 'Open-source Firebase alternative with real-time Postgres.',
    iconName: 'Database',
    level: 'Advanced',
    badgeColor: 'border-emerald-500/30 text-emerald-400 bg-emerald-500/10'
  },
  {
    name: 'Node.js',
    category: 'Backend & Database',
    description: 'Event-driven server runtime for scalable microservices.',
    iconName: 'Server',
    level: 'Advanced',
    badgeColor: 'border-green-500/30 text-green-400 bg-green-500/10'
  },
  {
    name: 'PostgreSQL',
    category: 'Backend & Database',
    description: 'Enterprise relational database system with JSON support.',
    iconName: 'HardDrive',
    level: 'Advanced',
    badgeColor: 'border-blue-400/30 text-blue-300 bg-blue-400/10'
  },
  {
    name: 'REST APIs',
    category: 'Backend & Database',
    description: 'Structured web service integration endpoints.',
    iconName: 'Network',
    level: 'Expert',
    badgeColor: 'border-indigo-500/30 text-indigo-400 bg-indigo-500/10'
  },

  // Systems & Edge AI
  {
    name: 'Local LLMs',
    category: 'Systems & Edge AI',
    description: 'On-device LLM inference using Ollama and GGML runtime.',
    iconName: 'Cpu',
    level: 'Specialized',
    badgeColor: 'border-emerald-500/30 text-emerald-400 bg-emerald-500/10'
  },
  {
    name: 'Vision Backbones',
    category: 'Systems & Edge AI',
    description: 'Computer vision pipelines for real-time edge processing.',
    iconName: 'Eye',
    level: 'Specialized',
    badgeColor: 'border-amber-500/30 text-amber-400 bg-amber-500/10'
  },
  {
    name: 'Linux / HomeLab',
    category: 'Systems & Edge AI',
    description: 'Custom server hosting, Docker containerization, and networking.',
    iconName: 'Terminal',
    level: 'Advanced',
    badgeColor: 'border-orange-500/30 text-orange-400 bg-orange-500/10'
  },
  {
    name: 'Python',
    category: 'Systems & Edge AI',
    description: 'Core language for machine learning, scripts, and data analysis.',
    iconName: 'Binary',
    level: 'Advanced',
    badgeColor: 'border-yellow-500/30 text-yellow-400 bg-yellow-500/10'
  },

  // Specialized Technologies
  {
    name: 'Godot Engine',
    category: 'Specialized Technologies',
    description: '2D & 3D game engine powered by GDScript.',
    iconName: 'Gamepad2',
    level: 'Award Winner',
    badgeColor: 'border-blue-400/30 text-blue-400 bg-blue-400/10'
  },
  {
    name: 'Aseprite',
    category: 'Specialized Technologies',
    description: 'Pixel art creation & animated sprite production tool.',
    iconName: 'Palette',
    level: 'Expert',
    badgeColor: 'border-pink-500/30 text-pink-400 bg-pink-500/10'
  },
  {
    name: 'Cardano Blockchain',
    category: 'Specialized Technologies',
    description: 'Decentralized smart contracts, Aiken language & eUTXO model.',
    iconName: 'Blocks',
    level: 'Specialized',
    badgeColor: 'border-cyan-400/30 text-cyan-300 bg-cyan-400/10'
  }
];
