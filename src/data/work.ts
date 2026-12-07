export type Art = 'overprint' | 'diff' | 'stack' | 'domains';

export type CaseStudySection = {
  label: string;
  /* One paragraph, or several */
  body: string | string[];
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
    title: 'AI Visual QA Workflow',
    role: 'Designer + Engineer',
    year: '2026',
    summary:
      'A two-stage AI workflow that checks Figma designs and built code against our design tokens, using measured values instead of eyeballing.',
    technologies: ['Claude Code', 'Figma MCP', 'Browser automation', 'Google Sheets'],
    art: 'diff',
    status: 'Being integrated into an internal company tool',
    sections: [
      {
        label: 'The problem',
        body: [
          'As our token work and AI coding tools sped up UI work on shop.txu.com, small drift slipped through manual QA: a hardcoded hex, an off-scale radius, the wrong type class.',
          'The designs had gaps too, such as values with no token, or a mobile frame that missed an update the desktop frame got.',
          'Both problems surfaced too late. Builds stalled mid-task when we discovered missing styles and tokens, which meant back-and-forth with creative and context switching for both teams. Once components were done, creative and business stakeholders spent their review time checking hex values, spacing and type styles instead of functionality. I built this so they could spend that time on what actually needs their judgment.',
        ],
      },
      {
        label: 'The approach',
        body: [
          'Two skills for two moments. A pre-build design audit reads only Figma and checks a whole page across desktop, tablet and mobile for missing tokens, misnamed styles and viewports that drifted apart. It is built for design and creative.',
          'A pre-PR design-to-code check compares Figma with the locally built page, one component or page at a time, for token violations and visual or structural drift. It is built for engineers.',
          'I split it in two so a token gap gets decided once, upstream, instead of being re-argued for every component.',
        ],
      },
      {
        label: 'How it works',
        body: [
          'It reads Figma through the Figma MCP server, read-only. A static scan of the branch diff flags hardcoded colors, wrong type classes, off-scale values and leftover Figma asset URLs, and Claude checks each hit against the token rules before calling it a finding.',
          'Then it walks the page section by section: it pulls the Figma reference, opens the live page at the same viewport width, and reads computed styles from the browser. Font, weight, size, line-height and color are measured, and colors must match by hex. If two viewports agree and the third differs, it flags a likely missed update.',
          'The output is a report people can act on: a sign-off banner, then a priority table with the location, both values, why it matters and the exact fix, plus a Figma match percentage and a confidence level. Findings export to a Google Sheet with a Decision column, and the skill reads creative’s decisions back on the next run.',
        ],
      },
      {
        label: 'Key decisions',
        body: [
          'Measured, not judged: I tried an internal pixel-diffing tool first, but it flagged too many inconsistencies to be useful. After researching design engineering practices for building with AI, I made tokens the source of truth for precision and consistency, and coordinated with our creative team to align on token values so handoffs match the specs.',
          'A QA pass, not an auto-fixer: it only applies fixes after approval, as reversible local edits.',
          'Built for trust: a known-gaps ledger means a value creative confirms as intentional is never flagged again, a false-positive list covers known noise like dynamic prices, hidden layers and rounding, and anything ambiguous goes to human review instead of a guess.',
          'Portable: the core workflow is separate from three per-repo config files, so adding a new repo means rewriting only those.',
        ],
      },
      {
        label: 'Results',
        body: [
          'On a handful of new component builds, the pre-build audit caught many inconsistencies and missing token values before work started. That cut rework during the build and let stakeholder reviews focus on functionality instead of double-checking values Figma already specified.',
          'It started as my own proof of concept on shop.txu.com and has been kept in sync with the design system’s token work. I shared the pre-build report with creative stakeholders in November 2026, and an internal team building a company-wide AI tool has since added the skills to their codebase and is testing them ahead of rollout.',
        ],
      },
      {
        label: 'What I learned',
        body: 'Designing an AI tool is mostly designing for trust. Measured evidence, clear confidence levels and a human decision step make findings something people act on instead of argue with.',
      },
    ],
  },
  {
    slug: 'txu-energy',
    title: 'TXU Energy Shop',
    role: 'Engineer',
    year: '2025–Present',
    summary:
      'I’m an engineer on shop.txu.com and lead the projects I own. I led and built intra-template testing, a modular A/B testing system the business now uses to build and test experiences without engineering.',
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    status: 'Project lead, intra-template testing',
    capture: {
      src: '/txu-shop.jpg',
      host: 'shop.txu.com',
      alt: 'Full-page screenshot of the TXU Energy shop homepage',
    },
    liveUrl: 'https://shop.txu.com/',
    sections: [
      {
        label: 'Intra-template testing',
        body: [
          'Before this system, every A/B test meant building whole separate experiences and splitting traffic between them, with engineering time for each. I led and built intra-template testing, a component-level A/B testing system in the homepage and offers page layouts.',
          'Engineers build components and connect them to our experimentation and content platform, where variants of each component are made. The business team then picks components, swaps them in or out, and edits their content, so they can assemble whole experiences, target them to different audiences, and test them without engineering support.',
          'The idea came from another team. I worked with them to understand their implementation and what they learned, then adapted it to our use case, which was harder. Most teams using this pattern have simple template-based landing pages or greenfield builds. Ours had legacy code, a site split across repos that other teams also use, and a partner who approves every test. Other teams swap out whole sections; ours uses nested slots and conditional category experiences. If a shopper picks one plan type, they see a nested slot that can run several tests at once, and another category shows different components. All of it is configurable. It sits under both the homepage and the offers page, so any future test on those pages can use it.',
          'Instead of comparing whole experiences, the business can now test parts of a page, such as two heroes inside one experience, which reaches statistical significance sooner. The business team has run at least five tests on it so far.',
          'I also raised a concern early: testing parts of one experience can be an anti-pattern, because reporting only sees one experience running, so a winner is hard to quantify. That pushed the business team to define what a win means up front and add the right events for reporting.',
        ],
      },
      {
        label: 'Testing what shoppers see',
        body: [
          'These tests run on intra-template testing, so the business team builds and launches each variant without engineering.',
          'Plan hierarchy test: shoppers were choosing fewer higher-value plans than the target mix. The new hierarchy closed that gap from 33–49% short of target to within about 4%. A premium 12-month plan went from under 1% to 18% of cart orders on day one, and the cheaper segment’s go-to-cart rate held steady.',
          'Dropdown language test: new category language lifted dropdown engagement from 49% to 69%, about 40% over control, and the result repeated in a second round. Conversion stayed flat, so this changed how people shop, not how many buy.',
        ],
      },
      {
        label: 'Homepage to offers',
        body: 'A ZIP-first hero, popular plans for that area, and plan types matched to how a home actually uses energy. I made the plan categories that repeat across pages global and dynamic, so the business can update them without engineering help.',
      },
      {
        label: 'Auditing the cart',
        body: [
          'I audited the cart end to end with Lighthouse, New Relic, LogRocket and code review across both repos. I found and prioritized 160 issues, 25 of them high-effort, and measured where orders were being lost.',
          'I then shipped the first fixes: retries and timeouts for qualification and enrollment, a saved snapshot of the review page before the order is placed, a fix for a stuck Continue spinner, and per-step tracking so the next round of fixes can be measured.',
          'The audit started a conversation with senior leadership about rebuilding the cart on a newer, cleaner codebase. I’m part of that planning: mapping the cart’s flows and processes with my manager, weighing which compromises reach the goal without stretching the team too thin, and auditing outdated alerts toward automated runbooks for whoever is on call.',
        ],
      },
      {
        label: 'Design system',
        body: 'I maintain the Tailwind token system that maps Figma to production, from the foundations through atoms, molecules and organisms. The design system has 41 components, 18 of them linked to Figma through Code Connect. Largest Contentful Paint sits at 2.19s at the 75th percentile, inside Google’s “good” range.',
      },
      {
        label: 'What I learned',
        body: 'Not every test is a conversion win, and saying so plainly builds trust. Auditing before fixing meant we fixed the leaks that mattered first. And building a tool the business can use on its own, rather than one more feature, multiplied what the whole team could test.',
      },
    ],
  },
  {
    slug: 'trieagle-energy',
    title: 'TriEagle Energy Shop',
    role: 'Project Lead + Engineer',
    year: '2025',
    summary:
      'I led the build of shop.trieagleenergy.com from the first commit to launch: a new Texas shopping site for one of our energy partner’s brands.',
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Cypress', 'New Relic'],
    art: 'stack',
    liveUrl: 'https://shop.trieagleenergy.com/',
    sections: [
      {
        label: 'The challenge',
        body: 'TriEagle needed its own shop, sharing a layout with our partner’s other sites while showing its own brand content. Plan and serviceability data came from internal APIs, creative, plan catalog, homepage and offers ran as parallel workstreams, and shoppers hand off to TriEagle’s existing cart flow. The goal was to take over the partner’s TriEagle subdomain and build it ourselves, so we could eventually run tests on it to increase conversion.',
      },
      {
        label: 'My role',
        body: 'I scoped the project, wrote the tickets, and led two contractors while writing a large share of the code myself, including handling a staffing change partway through the build. I partnered closely with the creative team to resolve design inconsistencies, and helped lead the demo of the finished site with the partner.',
      },
      {
        label: 'What I built',
        body: [
          'Pages and components: footer, hero, banners, plan cards, and a Ways to Save page with tips, a weekly usage report and a ZIP-edit modal.',
          'Speed shoppers can feel: skeleton loading states for plan cards. Quality: two QA rounds, accessible hidden text, and responsive fixes for desktop and mobile banners.',
        ],
      },
      {
        label: 'Built in from day one',
        body: 'I added tracking and observability during the build, not after: element-viewed events and a session ID passed to New Relic early in the app.',
      },
      {
        label: 'Results',
        body: [
          'Largest Contentful Paint of 1.28s at the 75th percentile, well under Google’s 2.5s “good” line, and Interaction to Next Paint of about 0.11s, also in the “good” range.',
          'After launch, the site ran for about a year with only security patches and dependency upgrades, which I shared with teammates depending on sprint capacity.',
        ],
      },
      {
        label: 'What I learned',
        body: 'Building tracking, observability and QA in from the start paid off later. The site needed almost no attention for a year, and when a metric slipped, the monitoring was already there to catch it.',
      },
    ],
  },
  {
    slug: 'usge-platform',
    title: 'One Codebase, Seven State Brands',
    role: 'Frontend Engineer',
    client: 'USG&E',
    year: '2024–2025',
    summary:
      'I built the customer-facing and compliance layer of one shopping experience serving seven state energy brands: Illinois, Massachusetts, Maryland, Michigan, New Jersey, Ohio and Pennsylvania.',
    technologies: ['Next.js', 'React', 'TypeScript', 'Cypress', 'New Relic'],
    art: 'domains',
    status: 'Paused; relaunch under discussion',
    sections: [
      {
        label: 'The challenge',
        body: 'Each state brand has its own domain, legal details and required disclosures. The business needed one shopping flow, from ZIP lookup to plan grid, review and enrollment handoff, across all seven without maintaining seven sites.',
      },
      {
        label: 'How the platform works',
        body: 'One Next.js app resolves the brand for each request from the domain. A typed config supplies each state’s logo, legal name, contact details, footer links and analytics keys. Plans come from a catalog service, and state-specific disclaimers come from our experimentation and content platform’s rules, with per-brand fallbacks. Our staff engineer built this multi-brand foundation, and I built the customer-facing layer on top of it.',
      },
      {
        label: 'What I built',
        body: [
          'Compliance content: a disclaimer system for the footer, price-to-compare and savings banners. It splits gas and electric rules, applies utility-specific logic, and falls back to safe defaults if the platform doesn’t load, so required legal language stays correct per brand and utility.',
          'Utility selection: the modal logic for ZIPs that map to several utilities or to both gas and electric, including an option to skip one, with tests.',
          'Shopping flow: the plan grid and review pages, plan sorting with featured plans, an accessible sort modal, skip links, homepage heroes and hero test variants, and funnel tracking. I also wrote component tests across these areas and led the Next.js upgrade in March 2025.',
        ],
      },
      {
        label: 'The hard parts',
        body: [
          'Legal copy that depends on location and a remote service: disclaimers vary by state and utility, and the source can be slow or down. The fallback went through a few iterations before it held. We decided that if the platform didn’t load, the site would show every hardcoded disclaimer. Over-disclosing is safer than leaving out language the law requires.',
          'Many shapes of ZIP: one ZIP can map to several utilities and one or both commodities, and each combination needed the right choices and the right disclosures. We tested electric-only, gas-only, multiple-utility, and gas-and-electric ZIPs across experiences, with extensive manual testing plus Cypress tests that walk through each experience.',
        ],
      },
      {
        label: 'Results',
        body: 'Built by a team of three to four engineers, all seven state brands launched. Some states were turned off shortly after, and the domain was later paused for business reasons. Re-enabling it is under discussion.',
      },
      {
        label: 'What I’d do differently',
        body: 'Collapse the near-duplicate brand configs into shared defaults plus per-state overrides.',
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
