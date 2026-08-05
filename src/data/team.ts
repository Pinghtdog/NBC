import { getAssetPath } from '../utils/assets';

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  category: 'Full-Stack' | 'Web Dev' | 'Mobile Dev' | 'Lead' | 'AI & Web3';
  phone: string;
  email: string;
  image: string;
  bio: string;
  responsibilities: string[];
  skills: string[];
  github?: string;
  linkedin?: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'aliyah-regacho',
    name: 'Aliyah Khaet Regacho',
    role: 'Team Leader & Full-Stack Web Developer',
    category: 'Lead',
    phone: '09662231048',
    email: 'liyahregacho@gmail.com',
    image: getAssetPath('assets/Aliyah.jpg'),
    bio: 'Leads project strategy, system architecture planning, and end-to-end full-stack web integration for high-performance applications.',
    responsibilities: [
      'Overall project management and coordination',
      'System architecture planning and integration strategy',
      'Backend and web development',
      'Pitch development and stakeholder communication'
    ],
    skills: ['Project Management', 'System Architecture', 'React', 'Node.js', 'PostgreSQL', 'API Design'],
    github: 'https://github.com',
    linkedin: 'https://linkedin.com'
  },
  {
    id: 'ashlee-abac',
    name: 'Ashlee Sean Abac',
    role: 'Web Developer',
    category: 'Web Dev',
    phone: '09953997871',
    email: 'ashleesean2015@gmail.com',
    image: getAssetPath('assets/Ashlee.jpg'),
    bio: 'Crafts responsive user interfaces, dynamic frontend components, and ensures seamless client-side integration with backend services.',
    responsibilities: [
      'Frontend web development',
      'UI implementation and responsiveness',
      'Integration with backend services',
      'Support in system testing and debugging'
    ],
    skills: ['Frontend Dev', 'React', 'Tailwind CSS', 'TypeScript', 'UI/UX', 'System Debugging'],
    github: 'https://github.com',
    linkedin: 'https://linkedin.com'
  },
  {
    id: 'janeen-lim',
    name: 'Janeen Gabrielle Lim',
    role: 'Mobile Developer',
    category: 'Mobile Dev',
    phone: '09452559844',
    email: 'janeengabrielle4@gmail.com',
    image: getAssetPath('assets/Janeen.jpg'),
    bio: 'Specializes in intuitive mobile UI/UX design, cross-platform app performance, and seamless user experience optimization.',
    responsibilities: [
      'Mobile application development',
      'UI/UX implementation for mobile interfaces',
      'Integration of mobile features with backend systems',
      'User experience optimization'
    ],
    skills: ['Mobile Dev', 'Flutter', 'React Native', 'UI/UX Design', 'API Integration', 'Mobile UX'],
    github: 'https://github.com',
    linkedin: 'https://linkedin.com'
  },
  {
    id: 'lee-adolfo',
    name: 'Lee Jasmin Adolfo',
    role: 'Mobile Developer',
    category: 'Mobile Dev',
    phone: '09452235495',
    email: 'leejasminadolfo@gmail.com',
    image: getAssetPath('assets/Lee_Jasmin.jpg'),
    bio: 'Focuses on core mobile feature development, backend logic integration, performance tuning, and fluid user flow experiences.',
    responsibilities: [
      'Mobile feature development and testing',
      'Interface design support',
      'Performance optimization for mobile applications',
      'Collaboration on user flow and usability',
      'Backend logic and API integration'
    ],
    skills: ['Mobile Architecture', 'API Integration', 'Performance Tuning', 'Usability Testing', 'Flutter'],
    github: 'https://github.com',
    linkedin: 'https://linkedin.com'
  },
  {
    id: 'kelvin-kierulf',
    name: 'Kelvin Pehrson P. Kierulf',
    role: 'Full-Stack Developer (Web & Mobile)',
    category: 'Full-Stack',
    phone: '09923375882',
    email: 'kierulfkelvin@gmail.com',
    image: getAssetPath('assets/Kelvin.jpg'),
    bio: 'Drives cross-platform engineering, backend logic design, local system debugging, and scalable edge & Web3 integrations.',
    responsibilities: [
      'Cross-platform development support',
      'Backend logic and API integration',
      'System debugging and optimization',
      'Assistance in both web and mobile development pipelines'
    ],
    skills: ['Full-Stack Dev', 'Python', 'Node.js', 'System Debugging', 'Edge AI', 'Web3 / Cardano'],
    github: 'https://github.com',
    linkedin: 'https://linkedin.com'
  }
];
