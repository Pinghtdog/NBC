export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  award?: string;
  tags: string[];
  metrics: { label: string; value: string }[];
  accentColor: string;
  bgGradient: string;
  iconName: string;
  details: string[];
  overview?: string;
  coreFeatures?: { title: string; desc: string }[];
  whyNow?: string;
  phases?: { phase: string; title: string; desc: string }[];
}

export const PROJECTS: Project[] = [
  {
    id: 'ataman',
    title: 'ATAMAN',
    category: 'Smart City / Telehealth',
    description: 'Automated Telehealth and Medical Assistance Network — a city-wide healthcare coordination platform unifying patients, hospitals, emergency responders, and LGUs into one real-time digital ecosystem.',
    award: '🏅 Top 5 Finalist — 1st Naga City Mayoral Hackathon (among 200+ teams)',
    tags: ['React', 'Supabase', 'Healthcare', 'Smart City', 'AI Triage'],
    metrics: [
      { label: 'Hackathon Rank', value: 'Top 5 Finalist' },
      { label: 'Competing Teams', value: '200+ Teams' },
      { label: 'Triage Speed', value: '3.5x Faster' }
    ],
    accentColor: '#3B82F6',
    bgGradient: 'from-blue-600/20 via-slate-900 to-slate-950',
    iconName: 'Activity',
    details: [
      'Top 5 Finalist at 1st Naga City Mayoral Hackathon out of 200+ competing teams.',
      'Solves hospital congestion, fragmented referrals, and manual record delays.',
      'GPS-enabled "Uber-for-Ambulance" dispatch transmitting vital patient data instantly.',
      'AI-assisted patient triage directing patients to appropriate levels of care.'
    ],
    overview: 'ATAMAN is a city-wide healthcare coordination platform that unifies patients, hospitals, emergency responders, and LGUs into one digital system. Developed during the 1st Naga City Mayoral Hackathon as a Top 5 Finalist among 200+ teams, based on real healthcare system gaps observed during immersion in Naga City. It addresses hospital congestion, fragmented referrals, manual records, delayed coordination, and lack of real-time capacity visibility across facilities.',
    coreFeatures: [
      {
        title: 'Intelligent Patient Triage',
        desc: 'Uses AI-assisted protocols to prioritize patients and direct them to the appropriate level of care.'
      },
      {
        title: 'Live Resource Tracking',
        desc: 'Provides a real-time dashboard for ER and ward bed availability to prevent "patient bouncing" between facilities.'
      },
      {
        title: 'Rapid Referral System',
        desc: 'Enables one-click digital transfers of patient records between hospitals, replacing inefficient manual phone-call referrals.'
      },
      {
        title: '"Uber-for-Ambulance" Coordination',
        desc: 'GPS-enabled dispatch that transmits vital patient data to emergency units instantly, reducing response delays.'
      },
      {
        title: 'E-Consultation & Booking',
        desc: 'Integrated telemedicine and appointment scheduling to reduce physical foot traffic for non-emergencies.'
      },
      {
        title: 'Automated Documentation',
        desc: 'Simplifies clinical workflows through automated medical summarization and digital charting.'
      }
    ],
    whyNow: 'Healthcare systems in fast-growing cities like Naga and Cebu are under increasing pressure due to overcrowding, fragmented systems, and manual processes. Hospitals operate in silos, leading to delays in referrals, inefficient resource use, and preventable congestion in emergency rooms. ATAMAN addresses this gap by enabling real-time coordination and interoperability across healthcare facilities, improving response time, reducing administrative burden, and ensuring patients are directed to the right care faster.',
    phases: [
      {
        phase: 'Phase 1',
        title: 'Foundation',
        desc: 'Pilot rollout of referral management, hospital capacity tracking, and basic telemedicine integration.'
      },
      {
        phase: 'Phase 2',
        title: 'Intelligence Expansion',
        desc: 'AI-assisted triage, automated documentation, and improved referral optimization.'
      },
      {
        phase: 'Phase 3',
        title: 'System Integration',
        desc: 'Full LGU integration with interoperability across hospitals and existing health systems.'
      }
    ]
  },
  {
    id: 'trash-dash',
    title: 'Trash Dash',
    category: 'Multiplayer 2D Game',
    description: 'A fast-paced 6-player competitive multiplayer pixel-art game highlighting environmental awareness and waste management challenges.',
    award: '🏆 1st Place Winner — DOST Esports Game Dev Challenge',
    tags: ['Godot Engine', 'Aseprite', 'Multiplayer', 'Pixel Art'],
    metrics: [
      { label: 'Award', value: '1st Place' },
      { label: 'Max Players', value: '6-Player Netcode' },
      { label: 'Frame Rate', value: '60 FPS Pixel Perfect' }
    ],
    accentColor: '#10B981',
    bgGradient: 'from-emerald-600/20 via-slate-900 to-slate-950',
    iconName: 'Trophy',
    details: [
      'Built in Godot Engine with custom physics and predictive rollback netcode.',
      'Hand-crafted 16-bit pixel graphics and sprite sheet animations authored in Aseprite.',
      'Awarded top honors at the Department of Science and Technology (DOST) Game Dev Challenge.'
    ]
  },
  {
    id: 'multisig-manager',
    title: 'Decentralized Multi-Sig Transaction Manager',
    category: 'Web3 / Blockchain',
    description: 'Local CLI and web interface utilities for compiling, signing, and executing complex multi-signature transactions on distributed networks.',
    tags: ['Cardano CLI', 'Shell', 'Web3'],
    metrics: [
      { label: 'Security Standard', value: 'eUTXO Native' },
      { label: 'Key Signatures', value: 'M-of-N Threshold' },
      { label: 'Execution Cost', value: 'Zero Middleman Fee' }
    ],
    accentColor: '#06B6D4',
    bgGradient: 'from-cyan-600/20 via-slate-900 to-slate-950',
    iconName: 'ShieldCheck',
    details: [
      'Generates and manages multi-key witness signatures directly via local Cardano CLI tools.',
      'Interactive Web dashboard to visualize pending transaction proposals and quorum status.',
      'Zero third-party custodian dependencies; 100% self-hosted security model.'
    ]
  }
];
