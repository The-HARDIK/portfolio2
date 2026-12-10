export interface NavLinkItem {
  label: string;
  href: string;
  sectionId?: string;
  hideMobile?: boolean;
  external?: boolean;
}

export interface ActionLink {
  label: string;
  hoverLabel: string;
  href: string;
  arrow: '→' | '↗';
  primary?: boolean;
  external?: boolean;
  sectionId?: string;
}

export interface EmbeddingCluster {
  name: string;
  chip: string;
  hex: number;
  tags: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  highlight: string;
  description: string;
  stack: string[];
  wide?: boolean;
  image: string;
  imageAlt: string;
  links: ActionLink[];
}

export interface TimelineItem {
  year: string;
  title: string;
  description: string;
  note: string;
  now?: boolean;
}

export interface PaletteItem {
  title: string;
  hint: string;
  sectionId?: string;
  href?: string;
  action?: 'copy-email' | 'sudo-hire';
}

export const SITE = {
  name: 'Hardik Agarwal',
  title: 'Hardik Agarwal Portfolio',
  description:
    'CSE student at VIT Vellore who builds React, Node and RAG projects. Recent software developer intern at Priyam Infosystems and Vice Chair of the IEEE PELS chapter.',
  url: 'https://hardik-agarwal.vercel.app',
  logo: {
    text: 'HA',
    dot: '.',
  },
  email: 'hardik.agarwal253@gmail.com',
  resumeUrl: '/resume.pdf',
  githubUrl: 'https://github.com/The-HARDIK',
  linkedinUrl: 'https://www.linkedin.com/in/hardik-agar',
  footer: {
    copyright: '© 2026 Hardik Agarwal',
    hint: 'Preview build · press Ctrl/⌘ + K',
  },
} as const;

export const NAV = {
  links: [
    { label: 'Work', href: '#work', sectionId: 'work', hideMobile: true },
    { label: 'Journey', href: '#journey', sectionId: 'journey', hideMobile: true },
    { label: 'Experience', href: '#leadership', sectionId: 'leadership', hideMobile: true },
    { label: 'Contact', href: '#contact', sectionId: 'contact', hideMobile: false },
    {
      label: 'Resume ↗',
      href: SITE.resumeUrl,
      hideMobile: true,
      external: true,
    },
  ] satisfies NavLinkItem[],
  paletteShortcut: '⌘K',
  paletteText: 'Jump to…',
  paletteAriaLabel: 'Open command palette',
} as const;

export const HERO = {
  eyebrow: 'Open to internships · jobs · freelance',
  nameLines: ['Hardik', 'Agarwal'] as const,
  rolePrefix: "I'm a",
  roles: [
    'full-stack developer',
    'AI builder',
    'team leader',
    'DSA grinder',
    'bug squasher',
  ],
  lede: 'CSE student at VIT Vellore who builds React, Node and RAG projects. Recent software developer intern at Priyam Infosystems and Vice Chair of the IEEE PELS chapter. I turn rough ideas into shipped products and keep the team on schedule while doing it.',
  ctas: [
    {
      label: 'View projects',
      hoverLabel: 'Explore',
      href: '#work',
      sectionId: 'work',
      arrow: '→',
      primary: true,
    },
    {
      label: 'Download CV',
      hoverLabel: 'Hire',
      href: SITE.resumeUrl,
      arrow: '↗',
      external: true,
    },
  ] satisfies ActionLink[],
  stats: [
    { value: '7.6', label: 'CGPA' },
    { value: '4', label: 'Projects shipped' },
    { value: '200+', label: 'Students reached' },
    { value: '1', label: 'Internship done' },
  ],
  stage: {
    cursorLabel: 'Query',
    hudLine1: 'Embedding space',
    hudLine2: 'hardik.vec · 5 clusters',
    hudLine3: 'Move to query · drag to spin',
    fallbackText: '3D view needs WebGL',
    clusters: [
      {
        name: 'Frontend',
        chip: 'Frontend',
        hex: 0x7480ff,
        tags: [
          'React.js',
          'Next.js',
          'Tailwind CSS',
          'HTML',
          'CSS',
          'JavaScript',
          'TypeScript',
          'Responsive UI',
        ],
      },
      {
        name: 'Backend',
        chip: 'Backend',
        hex: 0xecebe5,
        tags: [
          'Node.js',
          'Express.js',
          'REST APIs',
          'PostgreSQL',
          'Prisma ORM',
          'JWT auth',
          'WebSockets',
          'SQL',
        ],
      },
      {
        name: 'AI and RAG',
        chip: 'AI',
        hex: 0xff7b54,
        tags: [
          'RAG',
          'LLMs',
          'Embeddings',
          'ChromaDB',
          'ONNX',
          'FastAPI',
          'Gemini',
          'Python',
        ],
      },
      {
        name: 'Mobile and real-time',
        chip: 'Mobile',
        hex: 0x5fd0c0,
        tags: [
          'Flutter',
          'Dart',
          'SQLite',
          'Drift',
          'Supabase',
          'WebRTC',
          'LiveKit',
          'FFmpeg',
        ],
      },
      {
        name: 'CS and leadership',
        chip: 'Leadership',
        hex: 0xb79cff,
        tags: [
          'C++',
          'Java',
          'DSA',
          'OOPs',
          'IEEE PELS',
          'Mentoring',
          'Event ops',
          'Team lead',
        ],
      },
    ] satisfies EmbeddingCluster[],
  },
} as const;

export const MARQUEE = {
  ariaLabel: 'Skills',
  row1: [
    'C++',
    'Java',
    'TypeScript',
    'Python',
    'React',
    'Next.js',
    'Node.js',
    'PostgreSQL',
    'RAG',
    'LLMs',
    'Flutter',
    'WebSockets',
  ],
  row2: [
    'VIT Vellore',
    'IEEE PELS Vice Chair',
    'Priyam Infosystems',
    'Internships',
    'Full-time roles',
    'Freelance gigs',
    'Collabs',
    'Say hi',
  ],
} as const;

export const PROJECTS_SECTION = {
  eyebrow: 'Selected work',
  heading: "Things I've shipped.",
  sub: 'Four builds across AI, real-time systems, full-stack web and mobile.',
  items: [
    {
      id: 'docpilot',
      title: 'DocPilot AI',
      category: 'AI · RAG',
      highlight: 'Page-level citations',
      wide: true,
      description:
        "An AI document assistant that answers questions over multi-page PDFs and links each answer to the page it came from. Asynchronous extraction, chunking and semantic retrieval run on locally generated ONNX embeddings in ChromaDB. The retrieved context grounds Gemini's responses, and sessions are stored in PostgreSQL.",
      stack: [
        'Python',
        'FastAPI',
        'LLMs',
        'ONNX',
        'ChromaDB',
        'Neon PostgreSQL',
      ],
      image: '/projects/docpilot.png',
      imageAlt: 'DocPilot AI application preview',
      links: [
        {
          label: 'Live demo',
          hoverLabel: 'Launch',
          href: 'https://doc-pilot-os.vercel.app/',
          arrow: '↗',
          primary: true,
          external: true,
        },
        {
          label: 'Frontend',
          hoverLabel: 'Source',
          href: 'https://github.com/The-HARDIK/DocPilotAi_front',
          arrow: '↗',
          external: true,
        },
        {
          label: 'Backend',
          hoverLabel: 'Source',
          href: 'https://github.com/The-HARDIK/DocPilotAi_back',
          arrow: '↗',
          external: true,
        },
      ],
    },
    {
      id: 'krishna-hands',
      title: 'Krishna Hands',
      category: 'Full-stack',
      highlight: 'Admin dashboard',
      description:
        'A responsive e-commerce storefront with category filtering, JWT authentication and an admin dashboard, backed by REST APIs for product and category management. Cloudinary and Google Gemini automate product image processing and catalog listings.',
      stack: [
        'React',
        'Next.js',
        'Node.js',
        'Express.js',
        'PostgreSQL',
        'Prisma',
      ],
      image: '/projects/krishna-hands.png',
      imageAlt: 'Krishna Hands e-commerce storefront preview',
      links: [
        {
          label: 'Live demo',
          hoverLabel: 'Launch',
          href: 'https://krishnahandscrafts.vercel.app/',
          arrow: '↗',
          primary: true,
          external: true,
        },
        {
          label: 'Code',
          hoverLabel: 'Source',
          href: 'https://github.com/The-HARDIK/krishnahandscrafts',
          arrow: '↗',
          external: true,
        },
      ],
    },
    {
      id: 'syncwave',
      title: 'SyncWave',
      category: 'Real-time',
      highlight: 'Multi-device',
      description:
        'A synchronized music room for multiple devices, with room codes, shared queues and playback control from a phone. Streams are resolved and transcoded with FFmpeg, then published through LiveKit and WebRTC for real-time playback.',
      stack: [
        'React.js',
        'Node.js',
        'Express.js',
        'Socket.io',
        'WebRTC',
        'FFmpeg',
      ],
      image: '/projects/syncwave.png',
      imageAlt: 'SyncWave synchronized music room preview',
      links: [
        {
          label: 'Live demo',
          hoverLabel: 'Launch',
          href: 'https://sync-wave-sw.vercel.app',
          arrow: '↗',
          primary: true,
          external: true,
        },
        {
          label: 'Code',
          hoverLabel: 'Source',
          href: 'https://github.com/The-HARDIK/syncwave',
          arrow: '↗',
          external: true,
        },
      ],
    },
    {
      id: 'expense-book',
      title: 'Expense Book',
      category: 'Mobile',
      highlight: 'Offline-first',
      description:
        'An Android and iOS expense manager with group splitting, contact-picker integration, party archiving, dark mode and pending or recent balance views. Data lives locally in SQLite with Drift, including schema migrations and soft deletes, and syncs to Supabase in the background. Updates are announced through GitHub Releases.',
      stack: ['Flutter', 'Dart', 'SQLite', 'Drift', 'Supabase'],
      image: '/projects/expense-book.png',
      imageAlt: 'Expense Book mobile application preview',
      links: [
        {
          label: 'Download app',
          hoverLabel: 'Releases',
          href: 'https://github.com/The-HARDIK/my-exp-releases/releases',
          arrow: '↗',
          primary: true,
          external: true,
        },
      ],
    },
  ] satisfies ProjectItem[],
  moreCard: {
    cursorLabel: 'Open',
    tag: 'More on GitHub',
    title: 'The rest of the repos.',
    description:
      'DSA solutions in C++ and Java, experiments and half-finished ideas live on my GitHub.',
    link: {
      label: 'Open GitHub',
      hoverLabel: 'Explore',
      href: SITE.githubUrl,
      arrow: '↗',
      external: true,
    } satisfies ActionLink,
  },
} as const;

export const TOOLBOX_SECTION = {
  eyebrow: 'Toolbox',
  heading: 'What I build with.',
  sub: 'Languages, frameworks and tools I use across my projects and my internship.',
  groups: [
    {
      caption: 'Languages',
      items: ['C++', 'Java', 'JavaScript', 'TypeScript', 'Python', 'SQL'],
    },
    {
      caption: 'Full-stack web',
      items: [
        'React.js',
        'Next.js',
        'HTML',
        'CSS',
        'Tailwind CSS',
        'Node.js',
        'Express.js',
        'REST APIs',
        'WebSockets',
        'PostgreSQL',
        'Prisma ORM',
      ],
    },
    {
      caption: 'Core and AI',
      items: [
        'Data structures & algorithms',
        'OOPs',
        'JWT authentication',
        'RAG pipelines',
        'LLMs',
      ],
    },
    {
      caption: 'Tools',
      items: [
        'Git',
        'GitHub',
        'Cloudinary',
        'VS Code',
        'MATLAB (fundamentals)',
      ],
    },
  ],
} as const;

export const JOURNEY_SECTION = {
  eyebrow: 'Timeline',
  heading: 'How I got here.',
  hint: 'Scroll to travel · 2022 → now',
  items: [
    {
      year: '2022',
      title: 'SVM Public School',
      description: 'Class X (2022) 75% · Class XII (2024) 71%',
      note: 'Schooling, then computer science.',
    },
    {
      year: '2024',
      title: 'B.Tech CSE',
      description: 'VIT Vellore · CGPA 7.6 · 2024–2028',
      note: 'Core CS, DSA and OOPs.',
    },
    {
      year: '2025',
      title: 'Vice Chair, IEEE PELS',
      description:
        'Leading a core team on workshops, hackathons and guest lectures.',
      note: 'June 2025 to present.',
    },
    {
      year: '2026',
      title: 'Software Developer Intern',
      description:
        'Priyam Infosystems. Built a Quotation Maker with React, Node and PostgreSQL.',
      note: 'May to June 2026.',
    },
    {
      year: 'Now',
      title: '3rd year, building',
      description:
        'Open to internships, full-time roles and freelance projects.',
      note: 'Ready for the next team.',
      now: true,
    },
  ] satisfies TimelineItem[],
} as const;

export const EXPERIENCE_SECTION = {
  eyebrow: 'Experience and leadership',
  headingLines: ['Shipped code.', 'Led people.'] as const,
  sub: 'An internship building a client-facing product, plus a chapter and a campus event to run.',
  internship: {
    cursorLabel: 'View',
    tags: [
      { label: 'Internship', highlight: true },
      { label: 'May to June 2026', highlight: false },
    ],
    title: 'Software Developer Intern at Priyam Infosystems',
    description:
      'Built Quotation Maker, a web app that automates client quote generation, itemized pricing and tax calculations, from the database schema to the interface.',
    wins: [
      'Built the app on React.js, Node.js, Express.js and PostgreSQL.',
      'Designed REST APIs and relational schemas for customer details, product catalogs and quotation history.',
      'Worked with the team in Git to debug API endpoints, improve UI responsiveness and fix bugs.',
    ],
    stack: [
      'React.js',
      'Node.js',
      'Express.js',
      'PostgreSQL',
      'REST APIs',
      'Git',
    ],
    links: [
      {
        label: 'Live demo',
        hoverLabel: 'Launch',
        href: 'https://quotation-studio-sigma.vercel.app',
        arrow: '↗',
        primary: true,
        external: true,
      },
      {
        label: 'Code',
        hoverLabel: 'Source',
        href: 'https://github.com/The-HARDIK/Quotation',
        arrow: '↗',
        external: true,
      },
    ] satisfies ActionLink[],
    docMock: {
      title: 'QUOTATION',
      status: 'DRAFT',
      columns: ['Item', 'Qty', 'Rate'] as const,
      rows: [72, 55, 84, 46],
      subtotal: 'Subtotal',
      tax: 'Tax',
      total: 'Total',
    },
  },
  viceChair: {
    watermark: 'PELS',
    cap: 'IEEE PELS Chapter · VIT Vellore · June 2025 to present',
    title: 'Vice Chair: mentoring a core team and running the calendar.',
    description:
      'Leading and mentoring a core team to organize technical workshops, hackathons and international guest lectures for 200+ students.',
    pillars: [
      { title: 'Workshops', subtitle: 'Technical sessions' },
      { title: 'Hackathons', subtitle: 'Build events' },
      { title: 'Guest lectures', subtitle: 'International speakers' },
    ],
    tags: ['Team leadership', 'Mentoring', 'Event planning'],
  },
  riviera: {
    cap: 'Riviera Bouncy Castle · VIT Vellore · Point of contact',
    title: 'Three days, many chapters, one schedule.',
    description:
      'Coordinated a large-scale campus event, managing logistics, scheduling and crowd operations across multiple student chapters.',
  },
  counters: [
    {
      to: 3,
      suffix: '',
      cap: 'Days of event ops at Riviera Bouncy Castle',
      variant: 'accent' as const,
    },
    {
      to: 200,
      suffix: '+',
      cap: 'Students reached through chapter events',
      variant: 'glass' as const,
    },
  ],
} as const;

export const CONTACT_SECTION = {
  eyebrow: 'Contact',
  headingLead: "Let's",
  headingOutline: 'talk.',
  sub: 'Hiring for an internship, a full-time role or a freelance project? Or sitting on an idea that needs a developer? Send it over. I reply fast and I ship.',
  chips: [
    { label: 'Internships', highlight: true },
    { label: 'Full-time', highlight: true },
    { label: 'Freelance', highlight: true },
    { label: 'Collabs', highlight: false },
  ],
  copyButton: {
    label: 'Copy email',
    hoverLabel: 'Click',
  },
  socials: [
    {
      label: 'GitHub',
      hoverLabel: 'Follow',
      href: SITE.githubUrl,
      arrow: '↗',
      external: true,
    },
    {
      label: 'LinkedIn',
      hoverLabel: 'Connect',
      href: SITE.linkedinUrl,
      arrow: '↗',
      external: true,
    },
    {
      label: 'Resume',
      hoverLabel: 'Download',
      href: SITE.resumeUrl,
      arrow: '↗',
      external: true,
    },
  ] satisfies ActionLink[],
  form: {
    nameLabel: 'Name',
    namePlaceholder: 'Your name',
    emailLabel: 'Email',
    emailPlaceholder: 'you@company.com',
    messageLabel: 'Message',
    messagePlaceholder: 'Tell me about the role, the project or the idea.',
    submitLabel: 'Send message',
    submitHoverLabel: 'Send',
    submittingLabel: 'Sending…',
  },
} as const;

export const COMMAND_PALETTE = {
  ariaLabel: 'Command palette',
  inputAriaLabel: 'Command',
  placeholder: 'Type a command or a section…',
  footer: '↑↓ move · Enter run · Esc close',
  items: [
    { title: 'Go to home', hint: 'Navigate', sectionId: 'home' },
    { title: 'Go to projects', hint: 'Navigate', sectionId: 'work' },
    { title: 'Go to toolbox', hint: 'Navigate', sectionId: 'toolbox' },
    { title: 'Go to timeline', hint: 'Navigate', sectionId: 'journey' },
    { title: 'Go to experience', hint: 'Navigate', sectionId: 'leadership' },
    { title: 'Go to contact', hint: 'Navigate', sectionId: 'contact' },
    { title: 'Copy email address', hint: 'Action', action: 'copy-email' },
    { title: 'Open GitHub', hint: 'Link', href: SITE.githubUrl },
    { title: 'Open LinkedIn', hint: 'Link', href: SITE.linkedinUrl },
    { title: 'Open resume (PDF)', hint: 'Link', href: SITE.resumeUrl },
    { title: 'sudo hire hardik', hint: 'Secret', action: 'sudo-hire' },
  ] satisfies PaletteItem[],
} as const;
