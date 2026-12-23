/** Change the site name, repository link and section list here. */
export const site = {
  name: 'Vehicle Cybersecurity Handbook',
  description:
    'A free, defensive learning resource on how modern vehicles are secured: regulations, TARA, architecture, attack vectors, controls and safe labs.',
  /** Date the regulatory sources were last checked as a set. */
  sourcesChecked: '2026-12-23',
};

export const sectionIds = [
  'regulations',
  'risk-assessment',
  'architecture',
  'attack-vectors',
  'defenses',
  'lifecycle',
  'labs',
] as const;

export type SectionId = (typeof sectionIds)[number];

export const sections: { id: SectionId; title: string; nav: string; blurb: string }[] = [
  {
    id: 'regulations',
    title: 'Regulations and standards',
    nav: 'Regulations',
    blurb:
      'What is legally required, what is recommended, and how UN R155, UN R156 and the ISO standards fit together.',
  },
  {
    id: 'risk-assessment',
    title: 'Risk assessment (TARA)',
    nav: 'TARA',
    blurb:
      'Work through a threat analysis and risk assessment step by step, with a complete fictional example.',
  },
  {
    id: 'architecture',
    title: 'Vehicle architecture',
    nav: 'Architecture',
    blurb:
      'Networks, control units, diagnostics, wireless links and cloud services, and where trust changes hands.',
  },
  {
    id: 'attack-vectors',
    title: 'Attack vectors',
    nav: 'Attack vectors',
    blurb: 'Thirteen categories of weakness explained for defenders: consequences, detection and mitigation.',
  },
  {
    id: 'defenses',
    title: 'Technical defenses',
    nav: 'Defenses',
    blurb: 'Security controls grouped by the problem they solve, each with its limits.',
  },
  {
    id: 'lifecycle',
    title: 'Engineering lifecycle',
    nav: 'Lifecycle',
    blurb: 'What happens from concept to decommissioning, and how to trace a threat to its test evidence.',
  },
  {
    id: 'labs',
    title: 'Learning labs',
    nav: 'Labs',
    blurb: 'Eight exercises with synthetic data. No vehicle needed.',
  },
];

/** Pages that are not part of a content section. */
export const extraPages = [
  { path: '/glossary/', nav: 'Glossary' },
  { path: '/resources/', nav: 'Resources' },
  { path: '/about/', nav: 'About' },
];
