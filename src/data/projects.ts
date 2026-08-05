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
    tags: ['React', 'Supabase', 'Healthcare', 'Smart City', 'AI Triage', 'GPS Dispatch'],
    metrics: [
      { label: 'Hackathon Rank', value: 'Top 5 Finalist' },
      { label: 'Competing Teams', value: '200+ Teams' },
      { label: 'Triage Speed', value: '3.5x Faster' }
    ],
    accentColor: '#8B5CF6',
    bgGradient: 'from-purple-900/30 via-slate-900 to-purple-950/60',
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
  }
];
