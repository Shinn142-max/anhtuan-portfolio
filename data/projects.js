export const PROFILE = {
  name: 'Anh Tuan Pham',
  shortName: 'Anh Tuan',
  role: 'Product & UI/UX Designer',
  experienceYears: '4.5+ Years',
  location: 'Vietnam',
  email: 'Shinn140297@gmail.com',
  phone: '+84 941 307 853',
  website: 'https://anhtuanpham.framer.website',
  websiteLabel: 'anhtuanpham.framer.website',
  social: 'https://facebook.com/shinn1402',
  socialLabel: 'facebook.com/shinn1402',
  portrait: './assets/portrait.png',
  headline: 'Designing scalable B2E systems, AI platforms, and consumer products that drive measurable impact.',
  bio: 'Product & UI/UX Designer with 4.5+ years of experience crafting intuitive enterprise workflows, AI-powered learning tools, and high-engagement digital products. I bridge user research, design systems, and crisp visual craft to turn complex requirements into effortless experiences.',
  about: 'From corporate travel ecosystems at FC Vietnam to 3M+ user Web3 mini-apps at Icetea Labs, I thrive on solving real user friction with clear information architecture, structured design systems, and close collaboration with engineering teams.',
  disciplines: [
    'Product Design',
    'UI/UX Design',
    'UX Research',
    'Design Systems',
    'Prototyping',
    'Branding & Visual Identity',
  ],
  workHistory: [
    {
      company: 'FC Vietnam',
      role: 'Product Designer · Full-time',
      period: 'Jul 2025 – Present · 1+ year',
      summary: 'Leading end-to-end UX/UI and design systems across Eztrip (B2E corporate travel for Vietcombank), internal CRM/ERP tools for 100+ employees, and the B2B flight booker & ticketing ecosystem.',
      current: true,
    },
    {
      company: 'Icetea Labs',
      role: 'UI/UX Designer · Full-time',
      period: 'Jun 2024 – Jun 2025 · 1 year',
      summary: 'Scaled Catia Eduverse (3M+ users, #4 Telegram) & Playable Studio (36M+ ecosystem), plus shipped consumer AI products Aicademy (21K+ learners), Digesty (1.2M+ users), and NicheTensor.',
      current: false,
    },
    {
      company: 'Vietsoftpro',
      role: 'UI/UX Designer · Full-time',
      period: 'Mar 2024 – Jun 2024 · 4 mos',
      summary: 'Designed public-sector digital transformation & cultural heritage platforms (NDA): Hanoi People’s Council Digital Tradition Room, Temple of Literature Night Tour, Government Digital Guestbook, and Cu Chi Tunnels Archiving System.',
      current: false,
    },
    {
      company: 'Zek Agency',
      role: 'UI/UX Designer · Full-time',
      period: 'Feb 2022 – Feb 2024 · 2 years',
      summary: 'Delivered responsive websites, commercial web apps, and mobile UI for Savills Vietnam, Thaiholdings, Automech, and Cozy Tea.',
      current: false,
    },
  ],
  education: [
    {
      period: '2021 – 2022',
      school: 'Capidemy',
      detail: 'UI/UX & Digital Product Design',
    },
    {
      period: '2015 – 2020',
      school: 'Danang University of Medical Technology and Pharmacy',
      detail: 'Bachelor Degree',
    },
    {
      period: '2012 – 2015',
      school: 'Hung Yen Specialized High School',
      detail: 'High School Diploma',
    },
  ],
  credentials: [
    {
      title: 'AI Fluency: Framework and foundations',
      issuer: 'Claude Academy · Anthropic',
      date: 'Dec 2026',
      image: './assets/badges/claude-ai-fluency.png',
      url: 'https://academy.claude.com/verify/ac93a38e9d6fd8b705301ab40fdff648',
    },
    {
      title: 'AI Foundations',
      issuer: 'OpenAI Academy',
      date: '',
      image: './assets/badges/openai-ai-foundations.png',
      url: 'https://oaiacademy.credential.net/8e74b0fe-3c61-41f1-85ef-afffb382b7c0#acc.UFeohs3H',
    },
  ],
  skills: [
    { code: 'Fg', name: 'Figma', group: 'design' },
    { code: 'Fr', name: 'Framer', group: 'design' },
    { code: 'Ai', name: 'Illustrator', group: 'design' },
    { code: 'Ps', name: 'Photoshop', group: 'design' },
    { code: 'Mi', name: 'Miro', group: 'design' },
    { code: 'DS', name: 'Design Systems', group: 'design' },
  ],
  aiSkills: [
    { code: 'AG', name: 'Antigravity', desc: 'Agentic UI & Live Prototypes' },
    { code: 'CL', name: 'Claude', desc: 'UX Synthesis & Frontend Code' },
    { code: 'CX', name: 'Codex', desc: 'Interactive Code Prototyping' },
    { code: 'GP', name: 'ChatGPT', desc: 'Research & Ideation Flows' },
    { code: 'MC', name: 'Figma MCP', desc: 'Design-to-Code Automation' },
    { code: 'PR', name: 'AI Workflows', desc: 'Rapid 0→1 Product Validation' },
  ],
};

export const PROJECTS = [
  {
    slug: 'eztrip',
    featured: true,
    category: 'enterprise',
    categoryLabel: 'B2E Enterprise · Apple Liquid Glass Edition',
    year: '2026',
    title: 'Eztrip (B2ETRIP) — Apple Liquid Glass Edition',
    shortTitle: 'Eztrip',
    subtitle: 'B2E Corporate Travel · Interactive Liquid Glass Redesign',
    cardSummary:
      'An Apple Liquid Glass & Bento Grid redesign of Vietcombank’s corporate travel platform — featuring a live 3D Apple Wallet Boarding Pass globe, inline policy guardrails, and 7-day flexible fare analytics.',
    tags: ['Liquid Glass UI', 'B2E Product Design', 'Interactive Prototype'],
    thumbnail: './assets/covers/eztrip.jpg?v=4',
    heroImage: './assets/eztrip-apple-step1.png',
    heroCaption: 'B2ETRIP Apple Liquid Glass Edition — Step 1: Trip Creation Bento Grid & 3D Wallet Boarding Pass',
    hasGlobePlayground: true,
    role: 'Product Designer',
    client: 'FC Vietnam / Enterprise Travel (Vietcombank · UAT Live)',
    timeline: 'Jan – Jun 2026',
    services: 'End-to-End B2E Architecture (7 Modules), Design System, Liquid Glass Redesign, 3D Interactive Prototyping',
    lead:
      'My largest enterprise product to date—a full-scale B2E corporate travel ecosystem deployed on UAT (app.uat.fcv.leap.vn/b2e) spanning 7 operational modules: Executive Dashboard, Trip Creation, Multi-Level Approval & Delegation, Flight & Hotel Booking Management, Expense Analytics, and Service Support—paired with an Apple Liquid Glass redesign featuring a live 3D Boarding Pass globe.',
    problem: {
      kicker: 'The Corporate Travel Chaos at Enterprise Scale',
      description:
        'In large enterprises like Vietcombank, business travel management spans hundreds of concurrent bookings, strict department budgets, delegation rules, and ticket-hold deadlines. Legacy forms forced employees through fragmented 45-minute booking loops while managers struggled with manual policy checks and approval bottlenecks.',
      quote:
        '“Employees waste an average of 45 minutes per booking. Managers spend hours reviewing requests, many of which violate company travel policies.”',
    },
    research: {
      architectureModules: [
        {
          id: '01',
          span: 2,
          name: 'Executive Dashboard',
          status: 'UAT Live',
          desc: 'Priority approval queues, expiring ticket-hold alerts (<4h), YTD corporate spend summary, and one-click Excel/PDF reporting.',
          roles: ['Employee', 'Manager', 'Admin', 'Finance'],
        },
        {
          id: '02',
          span: 1,
          name: 'Trip Creation & 3D Pass',
          status: 'Redesigned',
          desc: 'Guided multi-leg booking flow, service toggles, and live-synced 3D Apple Wallet Boarding Pass.',
          roles: ['Employee', 'Manager'],
        },
        {
          id: '03',
          span: 1,
          name: 'Approval & Delegation',
          status: 'UAT Live',
          desc: 'Multi-level corporate approval routing, delegation rules, and inline policy-violation highlights.',
          roles: ['Manager', 'Admin'],
        },
        {
          id: '04',
          span: 1,
          name: 'Flight Management',
          status: 'Redesigned',
          desc: 'Policy-filtered flight search, 7-day flexible fare chart, fare-class drawers, and hold/reissue tracking.',
          roles: ['Employee', 'Manager', 'Admin'],
        },
        {
          id: '05',
          span: 1,
          name: 'Hotel & Import Console',
          status: 'UAT Live',
          desc: 'Corporate hotel booking, room caps, and bulk partner inventory import for enterprise admins.',
          roles: ['Employee', 'Admin'],
        },
        {
          id: '06',
          span: 1,
          name: 'Expense & Policy Engine',
          status: 'UAT Live',
          desc: 'Department budgets, Vietcombank per-diem tiers, SharePoint memo links, and audit trails.',
          roles: ['Admin', 'Finance'],
        },
        {
          id: '07',
          span: 2,
          name: 'Service & Support Hub',
          status: 'UAT Live',
          desc: '24/7 travel desk (1900 4486), ticket change & refund requests, SLA status tracking, and traveler assistance.',
          roles: ['Employee', 'Manager', 'Admin', 'Finance'],
        },
      ],
      artifacts: [],
      processHighlights: [
        'Architected a 7-module enterprise ecosystem (Homepage & Login, Trip Creation, Approval & Delegation, Flight Management, Hotel & Import, Service & Support, and UI Component Library) deployed to UAT.',
        'Reimagined the flagship booking & executive dashboard flows using Apple Liquid Glass translucency, crisp Bento Grid cards, and progressive disclosure.',
        'Built a live-synced 3D Apple Wallet Boarding Pass with an interactive dotted globe so travelers instantly verify routes, dates, and group size.',
        'Standardized a production Figma component library covering every flight fare tier, booking status (Pending, Approved, Expiring Hold, Rejected), and Vietcombank policy guardrail.',
      ],
      keyInsights: [
        'Surfacing urgent action queues on the Dashboard (“2 Đang chờ duyệt ưu tiên”, “1 Sắp hết hạn giữ chỗ trong 4 giờ”) eliminates missed ticket deadlines.',
        'A persistent live trip summary (3D Boarding Pass) reduces cognitive load and eliminates back-and-forth form verification.',
        'Visualizing 7-day flexible fare charts highlights the cheapest policy-compliant travel dates at a glance without leaving the booking flow.',
        'Modular component states across Flights, Hotels, and Approvals keep a massive multi-portal B2E system visually consistent and scalable for engineering.',
      ],
    },
    uiShowcase: [
      {
        image: './assets/eztrip-apple-dashboard.png',
        title: 'Executive Overview Dashboard — Approvals, Alerts & Spend Analytics',
        caption: 'Apple Liquid Glass command center surfacing priority approval queues, expiring ticket-hold warnings, YTD corporate spend (14.2M VND), and one-click Excel/PDF exports.',
      },
      {
        image: './assets/eztrip-apple-step1.png',
        title: 'Step 1 — Trip Creation Bento Grid & 3D Apple Wallet Boarding Pass',
        caption: 'Frosted Liquid Glass sidebar, structured Bento form cards, iOS-style service switches, and a dark midnight-navy 3D Boarding Pass with interactive 3D route globe.',
      },
      {
        image: './assets/eztrip-apple-step2.png',
        title: 'Step 2 — Flight Selection, Fare Classes & 7-Day Flexible Fare Chart',
        caption: 'Automatic Vietcombank corporate policy filtering (“Trong định mức”), 7-day interactive price bar chart highlighting the cheapest day in emerald green, and expandable inline fare-class drawers.',
      },
    ],
    impact: {
      metrics: [
        {
          value: '+42%',
          label: 'Increase in Booking Completion Rate',
          compare: { beforeLabel: 'Legacy Portal', beforeVal: '54%', beforePct: 54, afterLabel: 'Liquid Glass', afterVal: '96%', afterPct: 96 },
        },
        {
          value: '-65%',
          label: 'Reduction in Average Approval Time',
          compare: { beforeLabel: 'Manual Email', beforeVal: '100%', beforePct: 100, afterLabel: 'Inline Policy', afterVal: '35%', afterPct: 35 },
        },
        {
          value: '12 min',
          label: 'Average Booking Time (Down from 45 Minutes)',
          compare: { beforeLabel: 'Before', beforeVal: '45 min', beforePct: 100, afterLabel: 'After', afterVal: '12 min', afterPct: 27 },
        },
      ],
      businessImpact: [
        'Dramatically reduced manual verification workload for Corporate Admin and Finance teams.',
        'Significantly improved travel policy compliance across departments through proactive guardrails.',
        'Elevated employee satisfaction with a transparent, consumer-grade corporate booking experience.',
      ],
      lessonsLearned: [
        'The biggest breakthrough came from designing smart, helpful policy guardrails instead of rigid restrictions. By combining clear visual feedback, role-based dashboards, and intuitive self-service flows, we transformed a painful corporate process into an efficient, transparent experience.',
      ],
    },
  },
  {
    slug: 'catia-eduverse',
    featured: false,
    category: 'gaming',
    categoryLabel: 'Telegram Mini-App · 3M+ Users',
    year: '2024',
    title: 'Catia Eduverse — Gamified Web3 Mini-App',
    shortTitle: 'Catia Eduverse',
    subtitle: 'Telegram Mini-App · 7 Production Releases (Ver 1.0 → Ver 2.5)',
    cardSummary:
      'A viral learn-to-earn Telegram Mini-App scaled across 7 major versions (Ver 1.0 → 2.5) to 3M+ total users, 40,000+ MAU, and #4 Trending on Telegram in Oct 2024.',
    tags: ['Mobile Game UI', 'Growth & Retention', 'Design System'],
    thumbnail: './assets/covers/catia-eduverse.jpg?v=4',
    heroImage: './assets/catia-v25-home.png',
    heroPhones: [
      { image: './assets/catia-v25-quiz.png', label: 'Quizzes' },
      { image: './assets/catia-v25-home.png', label: 'Home Hub' },
      { image: './assets/catia-v25-arena.png', label: 'Catiarena' },
    ],
    heroCaption: 'Catia Eduverse Ver 2.5 — Trio of production mobile screens inside Telegram Mini-App',
    role: 'Lead UI/UX Designer',
    client: 'Icetea Labs',
    timeline: '2024 (Ver 1.0 → Ver 2.5)',
    services: 'Product Design, Gamification & Retention Loops, Mobile Design System, Iconography & Themes',
    lead:
      'Catia Eduverse is a flagship gamified Web3 learning platform inside Telegram that scaled to over 3 million users and hit #4 Trending on Telegram App in October 2024. Across 7 continuous production iterations (Ver 1.0 through Ver 2.5), I designed the full mobile ecosystem—from core quiz loops and Catiarena campaigns to Lucky Spin, My Catia Journey, viral Frens referrals, and a scalable multi-theme component library.',
    problem: {
      kicker: 'Turning Complex Web3 Education into a 3M-User Daily Habit',
      description:
        'Traditional Web3 education suffers from dense jargon, complex wallet setups, and steep day-1 drop-off. To win inside Telegram’s hyper-competitive Mini-App ecosystem, Catia needed zero-friction onboarding, gratifying one-handed game loops, and live campaign architecture capable of scaling to millions of concurrent players.',
      quote:
        '“How do we turn Web3 learning into a rewarding 2-minute daily ritual that organically scales to 3M+ users inside Telegram?”',
    },
    research: {
      architectureModules: [
        {
          id: '01',
          span: 2,
          name: 'Catiarena Campaigns & Partner Quests',
          status: 'Ver 2.5 Live',
          desc: 'Partner-sponsored prize pools ($50k+ rewards), guided task verification, instant reward claims, and campaign discovery hub.',
          roles: ['Growth', 'Monetization', 'Partners'],
        },
        {
          id: '02',
          span: 1,
          name: 'Celestial Home & Moon Cycles',
          status: 'Ver 2.5 Live',
          desc: 'Signature new-moon/full-moon surprise events, daily freebies, and instant thumb-zone navigation.',
          roles: ['Retention', 'Daily Loop'],
        },
        {
          id: '03',
          span: 1,
          name: 'Interactive Web3 Quizzes',
          status: 'Core Loop',
          desc: 'Bite-sized trivia with instant right/wrong feedback, educational explainers, and gem/XP rewards.',
          roles: ['Education', 'Engagement'],
        },
        {
          id: '04',
          span: 1,
          name: 'Lucky Spin & Ads Economy',
          status: 'Ver 2.5 Live',
          desc: 'Rewarded daily spin wheel, newbie gift onboarding, and ad-supported bonus turns.',
          roles: ['Monetization', 'Retention'],
        },
        {
          id: '05',
          span: 1,
          name: 'My Catia Journey & Achievements',
          status: 'Ver 2.5 Live',
          desc: 'Personal milestone recap, collectible achievement pop-ups, and shareable progress cards.',
          roles: ['Retention', 'Social'],
        },
        {
          id: '06',
          span: 1,
          name: 'Frens Viral Referral Engine',
          status: 'Growth',
          desc: 'One-tap Telegram invite links, tiered friend bonus trackers, and community leaderboards.',
          roles: ['Growth', 'Social'],
        },
        {
          id: '07',
          span: 2,
          name: 'Mobile Design System (Ver 1.0 → 2.5)',
          status: '7 Releases',
          desc: 'Dedicated Figma library covering Color tokens, Typography scales, Custom Iconography, Reusable Components, and Seasonal Themes.',
          roles: ['Design System', 'Scalability'],
        },
      ],
      artifacts: [],
      processHighlights: [
        'Shipped 7 major production UI iterations (Ver 1.0, 1.1, 1.2, 2.0, 2.1, 2.3–2.4, and 2.5) continuously responding to live retention and campaign telemetry.',
        'Optimized every interaction for one-handed Telegram WebView play (430×932 viewport, 5-tab thumb-zone dock, instant reward pop-ups).',
        'Built a dedicated multi-page Figma Design System (Color, Typography, Grid, Icon, Component, Theme) enabling rapid weekly campaign launches.',
        'Designed high-conversion viral hooks (Frens referrals, Newbie Gifts, Shareable Achievement Cards) that propelled Catia to #4 Trending on Telegram.',
      ],
      keyInsights: [
        'Pairing micro-education (Quizzes) with immediate tactile reward feedback (Gems, Lucky Spin, Achievements) kept casual Telegram users returning daily.',
        'Clear visual hierarchy inside dense campaign cards (Catiarena) prevented reward fatigue and boosted partner task completion rates.',
        'A cohesive dark celestial atmosphere stood out unmistakably against brightly cluttered tap-to-earn competitors.',
      ],
    },
    mobileShowcase: [
      {
        image: './assets/catia-v25-home.png',
        title: 'Home Hub & Event Pop-ups',
        caption: 'Celestial dark-mode home featuring live Moon-cycle events, gem counters, and one-handed 5-tab navigation.',
      },
      {
        image: './assets/catia-v25-arena.png',
        title: 'Catiarena Partner Campaigns',
        caption: 'High-impact partner reward pools with structured task checklists and instant claim states.',
      },
      {
        image: './assets/catia-v25-quiz.png',
        title: 'Interactive Web3 Quizzes',
        caption: 'Bite-sized knowledge challenges turning crypto fundamentals into quick, rewarding game sessions.',
      },
      {
        image: './assets/catia-v25-spin.png',
        title: 'Lucky Spin & Daily Rewards',
        caption: 'Gamified spin-wheel mini-game and rewarded daily bonus loop driving DAU retention.',
      },
      {
        image: './assets/catia-v25-journey.png',
        title: 'My Catia Journey Recap',
        caption: 'Personalized player milestone timeline highlighting progress, streaks, and earned rewards.',
      },
      {
        image: './assets/catia-v25-frens.png',
        title: 'Frens Viral Referral Hub',
        caption: 'Frictionless Telegram invite loop powering organic growth to 3M+ total users.',
      },
    ],
    uiShowcase: [],
    impact: {
      metrics: [
        { value: '3M+', label: 'Total Users Reached Globally' },
        { value: '40,000+', label: 'Monthly Active Users (MAU)' },
        { value: '#4', label: 'Trending on Telegram App (Oct 2024)' },
      ],
      businessImpact: [
        'Scaled rapidly from Ver 1.0 launch to 3M+ total users and #4 Trending on Telegram through frictionless onboarding and viral Frens loops.',
        'Sustained 7 major production releases (Ver 1.0 → Ver 2.5) with a reusable Figma Design System supporting high-velocity partner campaigns.',
      ],
      lessonsLearned: [
        'In hyper-growth mobile mini-apps, investing early in a modular component & theme system is what lets a single designer ship 7 major versions without sacrificing visual craft.',
      ],
    },
  },
  {
    slug: 'aicademy',
    featured: false,
    category: 'ai',
    categoryLabel: 'AI Education · Live Product',
    year: '2025',
    title: 'Aicademy — Enhanced Learning Powered by AI',
    shortTitle: 'Aicademy',
    subtitle: 'AI EdTech Platform, Contextual Mentor & Gamified Micro-Learning',
    cardSummary:
      'A live bilingual AI learning platform combining 2-minute node-based micro-lessons, interactive mini-games, daily XP streaks, and Ailo — a 24/7 contextual in-lesson AI mentor.',
    tags: ['Product Design', 'AI Mentor UX', 'Gamification'],
    thumbnail: './assets/covers/aicademy.jpg?v=4',
    heroImage: './assets/aicademy-live-hero.png',
    heroCaption: 'Aicademy Live Website (aicademy.org) — Enhanced Learning powered by AI with Ailo mentor',
    liveWebsiteUrl: 'https://aicademy.org/',
    role: 'UI/UX Designer',
    client: 'Icetea Labs / Aicademy Inc.',
    timeline: '2025',
    services: 'UX Research, Product Design, Gamification Loop Design, Mascot Direction, Bilingual UI (EN/VI)',
    lead:
      'Aicademy transforms passive online courses into an interactive learning-by-doing workspace. Built around 2-minute micro-lessons, winding node roadmaps, daily 2x XP streaks, and Ailo—a contextual AI mentor that responds directly to highlighted lesson text—the platform turns complex AI, Blockchain, and Design topics into an engaging daily habit.',
    problem: {
      kicker: 'Moving Beyond Passive Video Courses',
      description:
        'Traditional self-paced courses rely on long, passive videos that cause steep drop-offs after week one. Learners needed an approachable, hands-on workspace where they can complete a lesson in 2 minutes, highlight any confusing concept for instant AI explanation, and stay motivated through tangible social progression.',
      quote:
        '“Enhanced courses that make learning clear and practical, with an AI mentor guiding real-world use.”',
    },
    research: {
      artifacts: [
        {
          image: './assets/aicademy-inner-dashboard.png',
          title: 'Learner Dashboard & Retention Architecture',
          caption: 'Combines daily 5 XP check-in streaks (with 2x weekly multiplier), Hall of Fame & tiered League badges, referral unlocks (/YourCode), and multi-field course discovery.',
        },
        {
          image: './assets/aicademy-inner-roadmap.png',
          title: 'Node-Based Micro-Lesson Progression Path',
          caption: 'Courses are broken into ~2-minute lessons with 2 mini-games each along a visual owl-checkpoint roadmap (FREE / START / UNLOCK) for effortless replayability.',
        },
      ],
      processHighlights: [
        'Structured every course into bite-sized 2-minute modules (2 mini-games per lesson, 30–120 mins per full course) to lower starting friction.',
        'Designed a split-pane lesson workspace pairing concise structured reading on the left with a persistent, pinnable Ailo AI Mentor drawer on the right.',
        'Built a contextual Highlight-to-Ask floating toolbar (Explain, Give Examples, Summarize, Translate) so learners get help without breaking reading flow.',
        'Crafted a multi-layer retention loop: 6-day Daily XP Streaks (2x multiplier), Badges, competitive Leagues (Learner → Strategist), and Hall of Fame rankings.',
      ],
      keyInsights: [
        'Scoping the AI mentor strictly to the active lesson content builds trust and eliminates off-topic hallucinations compared to generic chatbots.',
        'Adding a dedicated “Why” button right inside quiz feedback turns mistakes into instant, low-friction learning moments.',
        'Hand-drawn mascot storytelling (Ailo the owl) paired with crisp neo-brutalist UI cards makes intimidating AI topics feel warm and approachable.',
        'Bilingual EN/VI switching and mobile-friendly micro-games open the platform to both global learners and Vietnamese students.',
      ],
    },
    uiShowcase: [
      {
        image: './assets/aicademy-live-hero.png',
        title: 'Landing Experience & Product Showcase (aicademy.org)',
        caption: 'Warm neo-brutalist editorial visual identity pairing hand-sketched Ailo owl illustrations with vibrant emerald-green and amber-gold CTAs.',
      },
      {
        image: './assets/aicademy-inner-dashboard.png',
        title: 'Inner Dashboard — Daily Streaks, Leagues & Hall of Fame',
        caption: 'Unified home workspace surfacing Free 5 XP Daily check-ins, tiered owl League badges, referral unlocks, and recommended AI courses (4.5★ · 21,000+ learners).',
      },
      {
        image: './assets/aicademy-inner-mentor.png',
        title: 'Split-Pane Lesson Workspace & 24/7 Ailo AI Mentor',
        caption: 'Highlighting any line in a lesson pops a contextual floating toolbar (Explain, Give Examples, Summarize, Translate) linked directly to Ailo’s side-panel chat.',
      },
      {
        image: './assets/aicademy-inner-roadmap.png',
        title: 'Bite-Sized Node Roadmap — 2-Minute Micro-Lessons',
        caption: 'Visual winding checkpoint path organizing courses into bite-sized 2-minute lessons with clear FREE, START, and UNLOCK progression states.',
      },
      {
        image: './assets/aicademy-inner-games.png',
        title: 'Interactive Mini-Games — Concept Checks & Drag-and-Drop Challenges',
        caption: 'Instant +20XP quiz feedback with an Ailo “Why” explainer button alongside tactile neo-brutalist drag-and-drop categorization games.',
      },
    ],
    impact: {
      metrics: [
        { value: '21,000+', label: 'Learners on Live Platform' },
        { value: '2 min', label: 'Bite-Sized Lesson + 2 Mini-Games Loop' },
        { value: '24/7 AI', label: 'Ailo Contextual Highlight-to-Ask Mentor' },
      ],
      businessImpact: [
        'Shipped live at aicademy.org with a complete retention ecosystem (Daily Streaks, Leagues, Badges, Hall of Fame, and Referral Unlocks).',
        'Differentiated from passive MOOC platforms through inline highlight-to-ask AI mentorship and replayable interactive challenges.',
      ],
      lessonsLearned: [
        'Embedding AI directly into the learner’s reading and quiz interactions (Highlight-to-Ask and “Why” buttons) creates far higher engagement than hiding AI in a separate chat tab.',
      ],
    },
  },
  {
    slug: 'nichetensor',
    featured: false,
    category: 'ai',
    categoryLabel: 'Decentralized AI · Web Platform',
    year: '2024',
    title: 'NicheTensor — Decentralized AI Inference Platform',
    shortTitle: 'NicheTensor',
    subtitle: 'AI Infrastructure, Model APIs & Dark-Mode Brand System',
    cardSummary:
      'A high-contrast dark-mode platform for decentralized AI inference and data generation — translating Bittensor compute, Image & Text APIs, and tiered developer plans into a crisp visual narrative.',
    tags: ['AI Platform UI', 'UX Architecture', 'Visual Direction'],
    thumbnail: './assets/covers/nichetensor.jpg?v=4',
    heroImage: './assets/nichetensor-ecosystem.png',
    heroCaption: 'NicheTensor — Dark-mode decentralized AI inference platform, API catalog & developer pricing architecture',
    role: 'UI/UX Designer',
    client: 'NicheTensor',
    timeline: '2024',
    services: 'UX Research, Information Architecture, Web UI Design, Visual Direction, Graphic Design',
    lead:
      'NicheTensor bridges decentralized Bittensor compute with production-ready AI inference and data generation models (120K TPS Proof-of-Stake architecture). I designed the end-to-end web platform to translate dense technical capabilities—Image APIs, Text APIs, Supported Functions, and tiered developer pricing—into a scannable, unmistakable dark-mode experience.',
    problem: {
      kicker: 'Making Decentralized AI Infrastructure Instantly Legible',
      description:
        'AI infrastructure startups often swing to extremes: either dry, text-heavy documentation that loses non-technical stakeholders, or vague futuristic visuals that fail to convince developers. NicheTensor needed a cohesive web architecture that communicates speed, security, and API utility within the first scroll while guiding developers straight to API trials and Discord.',
      quote:
        '“Balancing developer-grade API clarity with expressive dark-mode art direction so both builders and investors get the product in 10 seconds.”',
    },
    research: {
      architectureModules: [
        {
          id: '01',
          span: 2,
          name: 'Decentralized Inference Hero & Brand Story',
          status: 'Shipped',
          desc: 'Custom 3D infinity-loop robotics centerpiece paired with 120K TPS Proof-of-Stake positioning and dual conversion paths (Get Started & Join Discord).',
          roles: ['Brand', 'Conversion'],
        },
        {
          id: '02',
          span: 1,
          name: 'Image Generation APIs Hub',
          status: 'API Showcase',
          desc: 'Curated visual model cards (anime, hand-drawn, photoreal diffusion) with live output previews and direct “Try now” entry points.',
          roles: ['Developer', 'Conversion'],
        },
        {
          id: '03',
          span: 1,
          name: 'Text Model APIs & Supported Functions',
          status: 'API Showcase',
          desc: 'Structured LLM endpoint catalog, latency highlights, and scannable supported-function matrices built for fast developer evaluation.',
          roles: ['Developer', 'Infrastructure'],
        },
        {
          id: '04',
          span: 1,
          name: 'Bittensor Subnet & Editorial About',
          status: 'Narrative',
          desc: 'Translates decentralized compute and AI-based data security into an editorial “About NicheTensor” story with bold typographic hierarchy.',
          roles: ['Infrastructure', 'Brand'],
        },
        {
          id: '05',
          span: 1,
          name: 'Tiered Developer Pricing & Community',
          status: 'Conversion',
          desc: 'Transparent subscription cards ($32/month Standard plan, 7-day free trial, optional credit top-ups) paired with Discord builder onboarding.',
          roles: ['Developer', 'Conversion'],
        },
      ],
      artifacts: [],
      processHighlights: [
        'Mapped two parallel visitor journeys—Developers (Hero → Image/Text APIs → Pricing/Trial) and Ecosystem Partners (Hero → About NicheTensor → Architecture & Team)—into one streamlined navigation bar.',
        'Established a high-contrast obsidian-and-violet dark visual system with restrained neon accents so dense API specifications remain effortless to scan.',
        'Paired bespoke 3D robotics illustrations on the hero with surrealist editorial artwork on the About page to differentiate NicheTensor from generic SaaS templates.',
        'Designed responsive desktop and tablet layouts preserving typographic rhythm and interactive card clarity across breakpoints.',
      ],
      keyInsights: [
        'Showing concrete model outputs right inside the Image API cards communicates inference quality far faster than abstract benchmark paragraphs.',
        'Surfacing transparent pricing ($32/month + 7-day trial) and a direct “Join Discord” button in the global header reduces evaluation friction for indie AI builders.',
        'Generous dark-surface breathing room and clear violet/magenta focal accents prevent visual fatigue across technical multi-section pages.',
      ],
    },
    uiShowcase: [
      {
        image: './assets/nichetensor-desktop.png',
        title: 'Hero Experience — Decentralized AI Inference & 3D Robotics Identity',
        caption: 'Pairs bold typographic hierarchy (“Inference and data generation AI models”) and 120K TPS Proof-of-Stake positioning with custom 3D robotics artwork and immediate Image/Text API tabs.',
      },
      {
        image: './assets/nichetensor-about.png',
        title: 'Editorial Brand Story — “Pioneering in the Field of AI”',
        caption: 'Oversized gradient “About NICHETENSOR” display typography paired with surrealist AI artwork, creating strong brand recall alongside technical credibility.',
      },
      {
        image: './assets/nichetensor-ecosystem.png',
        title: 'Multi-Screen Platform System — APIs, Pricing ($32/mo) & Roadmap',
        caption: 'Cohesive dark-mode component language spanning Supported Functions, phased milestones, Standard $32/month developer pricing, and leadership cards.',
      },
    ],
    impact: {
      metrics: [
        { value: '120K TPS', label: 'Decentralized Inference Positioning' },
        { value: '2 API Hubs', label: 'Image & Text Model Showcases' },
        { value: '5 Modules', label: 'Unified Dark-Mode Web Architecture' },
      ],
      businessImpact: [
        'Delivered a cohesive developer-facing brand and web platform uniting Image APIs, Text APIs, Bittensor infrastructure storytelling, and $32/month self-serve pricing.',
        'Positioned NicheTensor with a distinctive dark-mode visual identity ready for developer onboarding, Discord growth, and investor pitches.',
      ],
      lessonsLearned: [
        'On dark technical interfaces, pairing one signature visual centerpiece per section with disciplined spacing keeps complex AI infrastructure specs effortless to scan.',
      ],
    },
  },
  {
    slug: 'playable-studio',
    featured: false,
    category: 'gaming',
    categoryLabel: 'Web3 Gaming Studio · Ecosystem Hub',
    year: '2024',
    title: 'Playable Studio — Build · Play · Learn Ecosystem Hub',
    shortTitle: 'Playable Studio',
    subtitle: 'Web3 Mini-App Studio Brand, World-Building & Responsive Web',
    cardSummary:
      'A vibrant cross-device studio hub for Icetea Labs’ Telegram mini-app ecosystem (36M+ users) — uniting Catia Eduverse, SEED, Ton Kombat, Conla, and BotGecko under the “Build · Play · Learn” vision.',
    tags: ['Studio Web UI', 'World-Building', 'Responsive Design'],
    thumbnail: './assets/covers/playable-studio.jpg?v=4',
    heroImage: './assets/playable-showcase.png',
    heroCaption: 'Playable Studio — Full-bleed illustrated cross-device showcase uniting Mobile & Desktop mini-app hubs',
    role: 'UI/UX Designer',
    client: 'Icetea Labs',
    timeline: '2024',
    services: 'UX Research, Information Architecture, Responsive Landing Page Design, Visual Storytelling, Logo Design',
    lead:
      'Playable Studio is Icetea Labs’ Web3 gaming and consumer mini-app studio building directly inside Telegram and LINE—reaching 36M+ active users, 200K+ community members, and 200+ partners. I designed the studio’s flagship web hub to unite its diverse titles (Catia Eduverse, SEED, Ton Kombat, Conla, and BotGecko / TonSend) into one unforgettable “Build · Play · Learn” illustrated world.',
    problem: {
      kicker: 'Unifying 5+ Distinct Mini-Apps Under One Cohesive Studio World',
      description:
        'Each mini-app in the studio carried its own visual universe—from SEED’s bright tree-growing world and Ton Kombat’s arena battles to Catia’s celestial dark UI and Conla’s developer infrastructure. Playable Studio needed a central digital home that celebrates that playful diversity without looking chaotic, while proving ecosystem scale (36M+ users) to partners and publishers.',
      quote:
        '“Turning a multi-game portfolio into one joyful illustrated world where players explore titles and partners immediately grasp studio scale.”',
    },
    research: {
      architectureModules: [
        {
          id: '01',
          span: 2,
          name: 'Build · Play · Learn Floating Island Hero',
          status: 'Signature Stage',
          desc: 'Illustrated diorama uniting mascots from every flagship mini-app onto a single floating island to communicate the studio’s multi-title vision in seconds.',
          roles: ['Ecosystem', 'Play'],
        },
        {
          id: '02',
          span: 1,
          name: 'BUILD — Conla & Mini-App Infrastructure',
          status: 'Pillar 01',
          desc: 'Dedicated showcase for Conla (“Pioneering the path to Web3 Consumer Era”) and developer tooling built for Telegram & LINE distribution.',
          roles: ['Build', 'Ecosystem'],
        },
        {
          id: '03',
          span: 1,
          name: 'PLAY — SEED & Ton Kombat Deck',
          status: 'Pillar 02',
          desc: 'Collectible trading-card carousel spotlighting viral Telegram games with crisp cyan framing, mascot pop-outs, and instant game discovery.',
          roles: ['Play'],
        },
        {
          id: '04',
          span: 1,
          name: 'LEARN — Catia Eduverse & BotGecko',
          status: 'Pillar 03',
          desc: 'Connects gamified Web3 learning (Catia Eduverse) with ecosystem discovery (BotGecko / TonSend — “The CoinGecko for MiniApps”).',
          roles: ['Learn', 'Ecosystem'],
        },
        {
          id: '05',
          span: 1,
          name: 'Studio Scale Proof & Partner Funnel',
          status: 'Conversion',
          desc: 'Surfaces verified traction (36M+ Active Users, 200K Community, 200+ Partners & KOLs) alongside direct Telegram partnership CTAs.',
          roles: ['Build', 'Ecosystem'],
        },
      ],
      artifacts: [],
      processHighlights: [
        'Structured the entire studio narrative around three memorable pillars—BUILD (Conla), PLAY (SEED, Ton Kombat), and LEARN (Catia Eduverse)—so every product has a clear role in the ecosystem.',
        'Designed a collectible trading-card product carousel with uniform cyan borders and depth layering, allowing radically different game art styles to sit side-by-side harmoniously.',
        'Crafted warm parchment editorial cards over rich sunset-to-forest environmental artwork, maintaining crisp WCAG text legibility without muting the game-native energy.',
        'Adapted the full illustrated storytelling scroll for mobile-first Telegram visitors so players jumping from mini-apps get the exact same visual delight on phones.',
      ],
      keyInsights: [
        'Framing diverse game titles as collectible cards turns a standard “Our Products” grid into an interactive experience that feels native to gamers.',
        'Placing high-impact studio metrics (36M+ Active Users, 200K Community, 200+ Partners) immediately below the hero builds instant credibility for B2B publishers and KOLs.',
        'Separating illustrated environmental backdrops from warm, high-contrast content panels solves the classic readability problem of heavily illustrated gaming sites.',
      ],
    },
    uiShowcase: [
      {
        image: './assets/playable-showcase.png',
        title: 'Cross-Device Studio Showcase — Mobile & Desktop World-Building',
        caption: 'Full-bleed illustrated sunset landscape uniting the responsive mobile narrative scroll and the desktop collectible product-card carousel.',
      },
      {
        image: './assets/playable-desktop-cards.png',
        title: 'Interactive Mini-App Deck — BotGecko, Ton Kombat, SEED & Catia',
        caption: 'Trading-card product showcase with uniform neon-cyan framing and mascot depth, harmonizing 4 distinct game universes alongside Conla infrastructure.',
      },
      {
        image: './assets/playable-mobile-detail.png',
        title: 'Mobile-First Narrative Scroll — 36M+ Traction & Build · Play · Learn',
        caption: 'Vertical Telegram-native experience pairing studio scale stats (36M+ Users, 200K Community, 200+ Partners) with parchment pillar cards for Build, Play, and Learn.',
      },
      {
        image: './assets/playable-concept.png',
        title: 'Hero Art Direction — “Build · Play · Learn” Floating Island Concept',
        caption: 'Initial hero composition uniting all studio mascots onto one iconic floating island beneath a clean parchment navigation bar.',
      },
    ],
    impact: {
      metrics: [
        { value: '36M+', label: 'Ecosystem Active Users Showcased' },
        { value: '5+ Titles', label: 'Catia, SEED, Ton Kombat, Conla, BotGecko' },
        { value: '200+', label: 'Partners & KOLs Network Highlighted' },
      ],
      businessImpact: [
        'Gave Icetea Labs’ Playable Studio a unified, game-native brand home that presents 5+ Telegram mini-apps and 36M+ user scale with unmistakable visual craft.',
        'Created a scalable “Build · Play · Learn” card architecture ready to onboard future studio titles and ecosystem partners without redesigning the page.',
      ],
      lessonsLearned: [
        'Rich environmental illustration elevates a gaming studio brand most effectively when paired with disciplined card framing and high-contrast typography.',
      ],
    },
  },
  {
    slug: 'digesty',
    featured: false,
    category: 'ai',
    categoryLabel: 'Consumer AI Hub · Live Product',
    year: '2025',
    title: 'Digesty — Vietnam’s Consumer AI Street',
    shortTitle: 'Digesty',
    subtitle: 'AI Mini-App Ecosystem, Digesty Tarot & Promptless Studio (digesty.vn)',
    cardSummary:
      'A live Vietnamese-first hub of no-install AI mini-apps (“Phố AI của người Việt”) spanning mystical Digesty Tarot, Promptless AI Photo Studio (1.2M users), Trạm Viết, and Từ điển Gen Z.',
    tags: ['Product Design', 'Tarot Ritual UX', 'Consumer AI'],
    thumbnail: './assets/covers/digesty.jpg?v=4',
    heroImage: './assets/digesty-live-hero.png',
    heroCaption: 'Digesty Live Website (digesty.vn) — Unified AI prompt bar & curated Vietnamese AI mini-apps',
    liveWebsiteUrl: 'https://digesty.vn/',
    role: 'UI/UX Designer',
    client: 'Icetea AI & Robotics',
    timeline: '2025',
    services: 'UX Research, Multi-App Ecosystem Architecture, Tarot Interactive UX, Illustration Direction',
    lead:
      'Digesty (“Phố AI của người Việt”) reimagines consumer AI as an approachable neighborhood street of specialized mini-apps. From a deeply atmospheric emerald-and-gold Tarot reading ritual to a “No-Prompt” AI Photo Studio serving 1.2M users, a two-pane Vietnamese writing suite (Trạm Viết), and a viral Gen Z Slang dictionary, every stall adapts its visual mood to the user’s emotional context.',
    problem: {
      kicker: 'Making Everyday AI Accessible & Emotionally Engaging',
      description:
        'Most global AI platforms rely on blank text boxes and complex prompt engineering, leaving everyday Vietnamese users intimidated and disconnected. Digesty needed a unified hub that eliminates prompt anxiety while giving each vertical—from playful Tarot to serious CV/IELTS writing—its own tailored, high-conversion experience.',
      quote:
        '“Khám phá AI cùng Digesty — replacing intimidating blank prompts with curated, culturally resonant mini-apps.”',
    },
    research: {
      artifacts: [
        {
          image: './assets/digesty-explore.png',
          title: 'Multi-Vertical Storefront — Productivity Meets Lifestyle',
          caption: 'Color-coded pastel stalls organize practical tools (Ảnh viện, Trạm viết, Tóm tắt) alongside viral lifestyle experiences (Tarot, Từ điển Gen Z, Quiz) to drive organic discovery.',
        },
        {
          image: './assets/digesty-tarot-draw.png',
          title: 'Digesty Tarot — Atmospheric Sub-Brand & Mindful Ritual UX',
          caption: 'Intentionally shifts from the bright hub into a deep emerald-and-gold ritual stage with zero-login guest access, fanned glowing cards, and mindful breathing cues (“Bấm để rút · Giữ nhịp thở đều”).',
        },
      ],
      processHighlights: [
        'Designed an adaptive multi-brand system: a warm pastel storefront for discovery that transitions seamlessly into bespoke moods per mini-app (mystical emerald/gold for Tarot, clean split-pane SaaS for Trạm Viết, vibrant pastel mesh for Ảnh viện).',
        'Crafted a zero-friction guest onboarding flow for Digesty Tarot (“Không cần đăng nhập”) with a 3-slot spread progress tray (Quá khứ · Hiện tại · Tương lai) and contextual freemium upsells.',
        'Replaced text-prompt barriers in Ảnh viện with preset-driven “No-Prompt” creation flows and culturally resonant Vietnamese photo restoration demos.',
        'Unified monetization across all stalls using transparent “Sao” (Star) micro-credits displayed directly on primary CTAs (e.g., “Viết ★ 10”).',
      ],
      keyInsights: [
        'Ritualizing the AI wait time in Tarot—via breathing cues, sequential card flips, and playful microcopy—turns latency into emotional anticipation rather than friction.',
        'Delivering genuine value in free daily readings (structured “Thông điệp” & “Hành động” tabs) builds trust that naturally converts users to paid deep-dive spreads.',
        'Zero-prompt presets (Tết Áo Dài, ID photos, meme templates, old photo colorization) drive dramatically higher first-session completion than blank prompt inputs.',
        'Localized cultural hooks like Từ điển Gen Z create organic social sharing loops that bring new users into Digesty’s productivity tools.',
      ],
    },
    uiShowcase: [
      {
        image: './assets/digesty-tarot-draw.png',
        title: 'Digesty Tarot — Interactive Card-Draw Ritual Stage (/tarot/daily)',
        caption: 'Mystical deep emerald-green & burnished gold atmosphere with glowing fanned tarot deck and mindful breathing prompts — zero login required.',
      },
      {
        image: './assets/digesty-tarot-reading.png',
        title: 'Digesty Tarot — Structured AI Reading & Freemium Conversion',
        caption: 'Revealed Rider-Waite card art with orientation (Xuôi/Ngược), tabbed “Thông điệp” & “Hành động” takeaways, and contextually matched paid deep-dive cards.',
      },
      {
        image: './assets/digesty-studio.png',
        title: 'Ảnh viện Digesty — “No-Prompt” AI Photo Studio (1.2M Users)',
        caption: 'Promptless AI image creation, Vietnamese photo restoration before/after showcase, and curated trending presets across 6 visual tools.',
      },
      {
        image: './assets/digesty-letter.png',
        title: 'Trạm Viết — Two-Pane AI Writing, IELTS & CV Workspace (/letter)',
        caption: 'Clean split-screen productivity tool featuring structured templates, tone selectors, 5,000-char input, and transparent Star credit pricing (Viết ★ 10).',
      },
      {
        image: './assets/digesty-slang.png',
        title: 'Từ điển Gen Z — Shareable Cultural Slang Encyclopedia (/slang)',
        caption: 'Playful neo-brutalist sticker cards with instant Copy & Share actions, Trending/A-Z filters, and localized Vietnamese youth culture definitions.',
      },
    ],
    impact: {
      metrics: [
        { value: '1.2M+', label: 'Users on Ảnh viện AI Photo Studio' },
        { value: '6+ Apps', label: 'Unified Productivity & Lifestyle AI Stalls' },
        { value: '0-Prompt', label: 'Instant Ritual & Preset-Driven AI UX' },
      ],
      businessImpact: [
        'Shipped live at digesty.vn as Icetea AI & Robotics’ flagship consumer AI ecosystem for Vietnam.',
        'Paired viral top-of-funnel hooks (Tarot, Từ điển Gen Z, Quiz) with high-retention productivity apps (Ảnh viện, Trạm Viết, Tóm tắt) and transparent Star credit monetization.',
      ],
      lessonsLearned: [
        'Allowing each vertical mini-app (like Digesty Tarot) to break out into its own emotional visual atmosphere makes an AI hub feel crafted and memorable rather than a generic wrapper.',
      ],
    },
  },
  {
    slug: 'sinopia-relay',
    featured: true,
    category: 'ai',
    categoryLabel: '3D AI Agent Studio · Personal Build',
    year: '2026',
    title: 'Sinopia Relay — 3D Multi-Agent AI Design Studio',
    shortTitle: 'Sinopia Relay',
    subtitle: 'Three.js 3D Workspace, Multi-LLM Orchestration & Figma MCP',
    cardSummary:
      'A self-built local 3D virtual design studio powered by Three.js, Codex, Gemini, Claude, and Figma MCP — orchestrating 6 specialist AI design roles on an interactive rooftop above the clouds.',
    tags: ['AI Agent UX', 'Three.js 3D', 'Figma MCP'],
    thumbnail: './assets/covers/sinopia-relay.jpg?v=4',
    heroImage: './assets/sinopia-mac-app.png',
    heroCaption: 'Sinopia Relay (macOS App) — Native desktop 3D isometric rooftop AI Design Studio with 6 specialist desks, Boss Shin, and Figma MCP',
    role: 'Creator, Product Designer & Creative Technologist',
    client: 'Personal AI Tooling Lab',
    timeline: '2026',
    services: 'Product Architecture, 3D Spatial UI (Three.js), Multi-Agent Workflow Design, Figma MCP Integration',
    lead:
      'Sinopia Relay is an experimental 3D multi-agent design studio I designed and built to bridge human creative direction with autonomous AI specialists. Instead of juggling scattered chat tabs, a designer directs 6 specialized roles—Research, BA, UX, Art Director, UI Designer (with live Figma MCP editing), and Design Reviewer—inside an atmospheric isometric rooftop studio.',
    problem: {
      kicker: 'Beyond Flat Chat Boxes for Multi-Step Design Work',
      description:
        'Using AI across a full product design lifecycle normally requires copy-pasting briefs across separate LLM chats, losing project context, and manually translating feedback back into Figma. I wanted a spatial command center that makes multi-agent handoffs visual, playful, and directly connected to Figma.',
      quote:
        '“What if managing AI design agents felt like leading a real boutique studio on a rooftop above the clouds?”',
    },
    research: {
      artifacts: [
        {
          image: './assets/sinopia-connections.png',
          title: 'Multi-LLM Orchestration & Figma MCP Architecture',
          caption: 'Assigns specialized models per role (Gemini for Research & BA; Codex/ChatGPT for UX, Art Direction, UI Designer, and QC) alongside OAuth-secured Figma MCP tooling.',
        },
        {
          image: './assets/sinopia-team-chat.png',
          title: 'Human-in-the-Loop Team Chat & Direct Figma Execution',
          caption: 'Split-screen workspace combining real-time 3D desk telemetry with role-specific conversation threads, Read-Only vs. Direct Figma Edit controls, and Claude Desktop handoff.',
        },
      ],
      processHighlights: [
        'Architected a 6-role design workflow engine (Research Assistant → BA → UX Designer → Art Director → UI Designer / Figma Builder → Design Reviewer) supporting both Direct Tasks and 6-Step Pipelines.',
        'Integrated multi-provider AI orchestration (Codex / ChatGPT, Gemini CLI, Claude Desktop handoff) alongside granular Figma MCP permissions (Read-Only Analysis vs. Approved Direct Figma Editing).',
        'Built a custom Three.js isometric rooftop scene complete with Boss Shin’s dual-monitor desk, two cats (Bon & Chon), lounge staircase, swimming pool, and seasonal workspace themes.',
        'Added a dual 3D / List view toggle and persistent per-project session history so the studio stays practical for real daily client work.',
      ],
      keyInsights: [
        'Spatial presence (seeing which AI specialist is “working” or “waiting for review” at their desk) makes parallel multi-agent tasks dramatically easier to track than text logs.',
        'Separating Read-Only Figma inspection from explicit Edit approval builds safe human-in-the-loop trust when connecting AI to production design files.',
        'Injecting personal delight—like Boss Shin’s cats Bon & Chon and seasonal Halloween/Christmas lighting—turns a power-user dev tool into a space you genuinely enjoy opening every day.',
      ],
    },
    uiShowcase: [
      {
        image: './assets/sinopia-mac-app.png',
        title: 'Native macOS Desktop App — Full-Bleed 3D Rooftop Command Center',
        caption: 'Minimal native macOS titlebar with integrated project switcher, Direct vs. Workflow toggle, Figma quick-launch, and full-width 3D rooftop canvas above the clouds.',
      },
      {
        image: './assets/sinopia-main-3d.png',
        title: 'Zoomed 3D Studio View — 6 AI Specialists & Boss Shin’s Desk',
        caption: 'Close-up isometric view showing all 6 AI specialist desks (Research, BA, UX, Artist, UI, QC), Boss Shin’s dual-monitor station, and cats Bon & Chon.',
      },
      {
        image: './assets/sinopia-team-chat.png',
        title: 'Split Workspace — 3D Studio + UI Designer & Figma MCP Drawer',
        caption: 'Click any specialist desk to open their dedicated conversation thread, inspect current tasks, trigger direct Figma edits, or hand off briefs to Claude Desktop.',
      },
      {
        image: './assets/sinopia-halloween.png',
        title: 'Seasonal Spatial Theme — Halloween Edition',
        caption: 'Dynamic 3D environment switcher transforming the rooftop with glowing pumpkins, warm amber/magenta neon railings, and spooky lighting.',
      },
      {
        image: './assets/sinopia-christmas.png',
        title: 'Seasonal Spatial Theme — Christmas Edition',
        caption: 'Festive rooftop transformation complete with a glowing Christmas tree, gift boxes, and warm red-and-gold architectural lighting.',
      },
    ],
    impact: {
      metrics: [
        { value: '6 Roles', label: 'End-to-End AI Design Specialist Pipeline' },
        { value: '3D + MCP', label: 'Three.js Spatial UI Connected to Live Figma' },
        { value: '3 Themes', label: 'Default, Halloween & Christmas Rooftop Scenes' },
      ],
      businessImpact: [
        'Demonstrates full-stack AI-native Product Design capability—from spatial UX concepting to working Node.js + Three.js + MCP implementation.',
        'Streamlined real-world design reviews, research synthesis, and Figma audits inside one unified local workspace.',
      ],
      lessonsLearned: [
        'Designing for AI agents is fundamentally about orchestrating handoffs, trust boundaries, and clear status visibility—not just styling a chat input.',
      ],
    },
  },
  {
    slug: 'pepe-vandal',
    featured: false,
    category: 'gaming',
    categoryLabel: 'Illustration & Art Direction · Web3',
    year: '2025',
    title: 'Pepe Vandal ($PEDAN) — Comic Storytelling & Art Direction',
    shortTitle: 'Pepe Vandal',
    subtitle: 'Custom Illustration, Narrative Layout & Web3 Presale UI',
    cardSummary:
      'A rebellious comic-illustrated Web3 landing experience showcasing custom character artwork, a cracked vending-machine presale widget, and bold visual composition.',
    tags: ['Illustration', 'Art Direction', 'Visual Layout'],
    thumbnail: './assets/covers/pepe-vandal.jpg?v=4',
    heroImage: './assets/pepe-hero.png',
    heroCaption: 'Pepe Vandal — Hero scene with custom comic illustration & cracked vending-machine presale UI',
    liveWebsiteUrl: 'https://www.figma.com/proto/rAiT5LuXqE7Rl1SpBWK285/Untitled?node-id=359-8903&viewport=-262%2C-82%2C0.04&t=Y52WN9tMB60sLHwq-1&scaling=scale-down-width&content-scaling=fixed&starting-point-node-id=36%3A123&page-id=0%3A1',
    liveWebsiteLabel: 'Open Figma Prototype',
    liveWebsiteBadge: 'INTERACTIVE FIGMA PROTOTYPE',
    liveWebsiteDesc: 'View the interactive Figma prototype with breaking crate & glowing neon transitions.',
    role: 'UI/UX Designer & Illustrator',
    client: 'Pepe Vandal ($PEDAN)',
    timeline: '2025',
    services: 'Art Direction, Custom Character Illustration, Narrative Landing Page Composition, UI Design',
    lead:
      'Pepe Vandal is a visual-first storytelling landing page built to stand out in a crowded Web3 meme-coin space through original comic art, gritty urban atmosphere, and playful diegetic UI—turning a standard token presale widget into a cracked neon vending machine.',
    problem: {
      kicker: 'Standing Out Through Original Visual Craft',
      description:
        'Most Web3 community launches recycle generic templates and stock meme graphics, failing to build memorable brand personality. Pepe Vandal needed an unmistakable visual universe driven by custom illustration, comic-panel pacing, and high-impact dark-neon composition.',
      quote:
        '“Turning a standard token presale page into an atmospheric, comic-driven urban rebellion.”',
    },
    uiShowcase: [
      {
        image: './assets/pepe-hero.png',
        title: 'Hero Scene — Custom Character Art & Diegetic Vending-Machine Presale',
        caption: 'Integrates live countdown, ETH/USDT swap controls, and progress bar directly into an illustrated cracked-glass vending machine flanked by hand-drawn characters.',
      },
      {
        image: './assets/pepe-rewards.png',
        title: 'Rewards Unlocked — “They Hid It, We Take It” Glowing Vault Highlight',
        caption: 'Atmospheric vault-break centerpiece showcasing custom comic shading, glowing emerald spotlight beams, and illustrated gold reward tokens (Music Royalties, Staking Keys, Gold-Backed Token, One-Time Relics, Tokenized Real Estate).',
      },
      {
        image: './assets/pepe-howtobuy.png',
        title: 'How to Buy — “Join the Army” Editorial Composition',
        caption: 'High-contrast step-by-step onboarding framed with bold display typography and cohesive neon-green accent hierarchy.',
      },
      {
        image: './assets/pepe-tokenomics.png',
        title: 'Tokenomics — “Fuel for the Fire” Visual Breakdown',
        caption: 'Transforms supply allocation numbers into an energetic, story-aligned graphic showcase.',
      },
      {
        image: './assets/pepe-roadmap.png',
        title: 'Roadmap — “The Acts of Vandal Era”',
        caption: 'Chapter-based narrative timeline replacing dry corporate Gantt charts with bold graphic storytelling.',
      },
    ],
    impact: {
      metrics: [
        { value: '100% Art', label: 'Original Character & Environmental Visuals' },
        { value: 'Diegetic', label: 'Vending-Machine Presale UI Integration' },
        { value: '8 Sections', label: 'Full Comic Narrative Landing Architecture' },
      ],
      businessImpact: [
        'Showcases end-to-end visual craft—blending custom illustration, playful copy hierarchy, and conversion-focused presale UI into one cohesive world.',
      ],
      lessonsLearned: [
        'Embedding functional UI (like presale calculators and wallet triggers) inside diegetic illustrated objects creates instant memorability without sacrificing usability.',
      ],
    },
  },
];
