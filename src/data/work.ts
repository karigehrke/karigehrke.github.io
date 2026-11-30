export type Art = 'overprint' | 'diff' | 'stack' | 'domains';

export type CaseStudySection = {
  label: string;
  body: string;
};

export type CaseStudy = {
  slug: string;
  title: string;
  role: string;
  year?: string;
  client?: string;
  summary: string;
  technologies: string[];
  sections: CaseStudySection[];
  /* Full-page capture shown in a scrolling browser frame */
  capture?: { src: string; host: string; alt: string };
  /* Short demo recording; takes the place of the art panel when present */
  video?: { src: string; poster?: string; label: string };
  art?: Art;
  liveUrl?: string;
  status?: string;
};

export type OtherWork = {
  title: string;
  note: string;
  year: string;
  group?: string;
  liveUrl?: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: 'ai-visual-qa',
    title: 'AI Visual QA Tool',
    role: 'Architect + Engineer',
    year: '2021–Pres.',
    summary:
      'An internal AI tool that compares live frontend output against Figma source files, so design drift gets caught before it ships instead of after.',
    technologies: ['AI Tooling', 'Figma'],
    art: 'diff',
    status: 'Internal tool',
    sections: [
      {
        label: 'The problem',
        body: 'As more teams, and more AI coding tools, ship UI, small gaps between the Figma file and the built page add up: spacing, type, color tokens. Checking by eye does not scale with that.',
      },
      {
        label: 'How it works',
        body: 'The tool reads the Figma source file, looks at the live frontend output, and compares the two, turning visual QA from a manual review into an automated check.',
      },
    ],
  },
  {
    slug: 'txu-energy',
    title: 'TXU Energy Shop',
    role: 'Lead Engineer',
    year: 'Current',
    summary:
      'Led the build of the homepage-to-offers experience on shop.txu.com: a ZIP-first hero, popular plans for that area, and plan types matched to how a home actually uses energy.',
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    capture: {
      src: '/txu-monarch.jpg',
      host: 'shop.txu.com',
      alt: 'Full-page screenshot of the TXU Energy shop homepage',
    },
    liveUrl: 'https://shop.txu.com/?monarchPreview=exp:24',
    sections: [
      {
        label: 'How I built it',
        body: 'Made the categories repeated across its pages global and dynamic, so they can be updated without engineering help. Maintain the Tailwind design tokens that map Figma to production.',
      },
      {
        label: 'The result',
        body: 'Now the lead experience, with its wins rolling into other tests.',
      },
    ],
  },
  {
    slug: 'usge-platform',
    title: 'Multi-State Energy Platform',
    role: 'Frontend Architecture',
    client: 'USG&E',
    summary: 'One codebase serving seven energy shopping domains.',
    technologies: [],
    art: 'domains',
    status: 'Not publicly live',
    sections: [
      {
        label: 'The setup',
        body: 'One codebase serves seven domains, each its own energy shopping site.',
      },
    ],
  },
];

export const otherWork: OtherWork[] = [
  {
    title: 'Energy Harbor',
    note: 'Carbon-free plan comparison across two regions',
    year: '2021–Pres.',
    group: 'Energy platforms',
    liveUrl: 'https://shop.energyharbor.com/',
  },
  {
    title: 'TriEagle Energy',
    note: 'Scalable architecture backed by a full Cypress suite',
    year: '2021–Pres.',
    group: 'Energy platforms',
    liveUrl: 'https://shop.trieagleenergy.com/',
  },
  {
    title: 'SaveOnEnergy.com',
    note: 'Full site rebuild serving millions of users',
    year: '2022',
    liveUrl: 'https://www.saveonenergy.com/',
  },
  {
    title: 'Solar Estimator Widget',
    note: 'One themeable widget shipped across Bankrate, CNET, and SaveOnEnergy',
    year: '2022',
    liveUrl: 'https://www.saveonenergy.com/solar-energy/solar-estimator/',
  },
];
