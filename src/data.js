// Real details taken from your GitHub account (chaithanya-43) and the READMEs of your projects.
// Update your name, city, or social links here if you want to change them.
export const profile = {
  name: 'Chaithanya',
  firstName: 'Chaithanya',
  role: 'full-stack developer',
  title: 'Full-stack developer',
  email: 'g.s.s.chaithanya@gmail.com',
  city: 'India',
  availability: 'Open to work',
  socials: [
    { label: 'GitHub', url: 'https://github.com/chaithanya-43' },
  ],
};

export const skills = [
  {
    id: 'languages',
    name: 'Languages',
    short: 'The base of every project',
    color: '#c8ff4d',
    description:
      'Python and JavaScript do most of the work. SQL handles the data, and HTML and CSS shape the screen.',
    related: ['fintrace', 'fintrace-phase-2', 'paisamitra', 'pricelens'],
    tools: [
      { name: 'Python', note: 'APIs, data pipelines and scripts' },
      { name: 'JavaScript', note: 'Interface logic and browser tools' },
      { name: 'SQL', note: 'Queries and schema work' },
      { name: 'HTML', note: 'Semantic page structure' },
      { name: 'CSS', note: 'Layout, motion and responsive design' },
    ],
  },
  {
    id: 'frontend',
    name: 'Frontend',
    short: 'Screens people can use',
    color: '#9de8ff',
    description:
      'React and Vite power the interfaces. I build clear flows, responsive layouts and readable feedback on each step.',
    related: ['fintrace', 'fintrace-phase-2', 'paisamitra'],
    tools: [
      { name: 'React', note: 'Component-driven interfaces' },
      { name: 'Vite', note: 'Fast development and build tool' },
      { name: 'Responsive CSS', note: 'Layouts down to 360px wide' },
      { name: 'Tesseract.js', note: 'Local OCR in the browser' },
    ],
  },
  {
    id: 'backend',
    name: 'Backend',
    short: 'APIs and business rules',
    color: '#ffb86b',
    description:
      'FastAPI and Flask serve the data and enforce the rules. Clear endpoints, safe auth and predictable behaviour.',
    related: ['fintrace', 'fintrace-phase-2', 'paisamitra', 'pricelens'],
    tools: [
      { name: 'FastAPI', note: 'Typed REST APIs for the FINTRACE apps and PaisaMitra' },
      { name: 'Flask', note: 'The PriceLens web app' },
      { name: 'REST APIs', note: 'Clear, resource-based endpoints' },
      { name: 'JWT + Argon2id', note: 'Login and password hashing in FINTRACE' },
    ],
  },
  {
    id: 'data',
    name: 'Data',
    short: 'Where the truth is kept',
    color: '#c9a7ff',
    description:
      'PostgreSQL and SQLite store the records. I care about clean schemas, safe changes and a full history of what happened.',
    related: ['fintrace', 'fintrace-phase-2', 'paisamitra', 'pricelens'],
    tools: [
      { name: 'PostgreSQL', note: 'Relational data for FINTRACE' },
      { name: 'SQLite', note: 'Light storage for PriceLens and PaisaMitra' },
      { name: 'SQLAlchemy 2.0', note: 'Typed models and queries' },
      { name: 'Alembic', note: 'Database migrations' },
    ],
  },
  {
    id: 'tools',
    name: 'Tools',
    short: 'How I build and check',
    color: '#ff8fa3',
    description:
      'Git keeps the work safe. Tests and scripts make each run repeatable, so a project starts the same way on any machine.',
    related: ['fintrace', 'fintrace-phase-2', 'pricelens'],
    tools: [
      { name: 'Git + GitHub', note: 'Version control and public repos' },
      { name: 'Pytest', note: 'Backend tests, with a coverage gate in Phase 2' },
      { name: 'Playwright', note: 'Headless browser fallback for pages built with JavaScript' },
      { name: 'PowerShell', note: 'Start, test and performance scripts' },
    ],
  },
  {
    id: 'integrations',
    name: 'Integrations',
    short: 'Outside services, done safely',
    color: '#7dffb2',
    description:
      'Voice, OCR and email services connect to the apps. Each one has a clear job, and nothing is sent or saved without the user seeing it first.',
    related: ['paisamitra', 'pricelens', 'fintrace-phase-2'],
    tools: [
      { name: 'Sarvam AI', note: 'Speech and language adapters in PaisaMitra' },
      { name: 'Local OCR', note: 'Tesseract.js reads evidence on the device' },
      { name: 'SMTP + OTP', note: 'Email one-time codes for PriceLens accounts' },
      { name: 'Ed25519 + SHA-256', note: 'Evidence signing and hashing in FINTRACE' },
    ],
  },
];

export const projects = [
  {
    id: 'fintrace',
    title: 'FINTRACE',
    category: 'Fintech · Full-stack development',
    year: '2026',
    role: 'Full-stack developer',
    team: null,
    github: 'https://github.com/chaithanya-43/FINTRACE',
    demo: null,
    demoNote: 'No public live demo is online. The project runs locally from the GitHub repo.',
    image: '/images/project-ledger.jpg',
    imageAlt: 'Dark glass dashboard panels with glowing lime charts and a case-tracking view.',
    description: 'A platform that helps fraud victims save evidence, follow the rules, and track recovery.',
    tags: ['FastAPI', 'PostgreSQL', 'React', 'Vite'],
    summary:
      'FINTRACE is a platform for India’s financial fraud intelligence and recovery ecosystem. It registers incidents and cases, keeps evidence safe, and tracks recovery step by step.',
    challenge:
      'Victims and investigators often work across fragmented complaint channels and evidence sources. Cases are hard to follow, evidence is easy to lose, and the rules are hard to apply the same way every time.',
    approach:
      'I built a modular monolith with a FastAPI and PostgreSQL backend and a React/Vite dashboard that uses the real API. It has secure login with JWT and Argon2id hashing, three roles (citizen, investigator, administrator), a controlled case lifecycle, and versioned rules that are evaluated in a clear, repeatable way. Evidence is stored privately with SHA-256 hashing and Ed25519 signing, and every important action goes into an append-only audit trail.',
    outcome:
      'The result is a working end-to-end prototype. A user can register an incident, add transactions, get a structured analysis, follow a recovery roadmap, and keep a full history of complaints and evidence checks. The rules stay deterministic and traceable; AI is not used to make legal decisions.',
    architecture: [
      { layer: 'Interface', tech: 'React + Vite', detail: 'Citizen, investigator and admin dashboards that call the real API.' },
      { layer: 'API', tech: 'FastAPI', detail: 'Typed endpoints, JWT auth with Argon2id hashing, and role checks.' },
      { layer: 'Rules', tech: 'Versioned rule engine', detail: 'Deterministic rules produce a structured analysis and a recovery roadmap.' },
      { layer: 'Data', tech: 'PostgreSQL + SQLAlchemy 2.0 + Alembic', detail: 'Cases, transactions, evidence records and an append-only audit trail.' },
      { layer: 'Evidence', tech: 'SHA-256 + Ed25519', detail: 'Private files are hashed and signed so any change can be detected.' },
    ],
    contribution: [
      'Designed the database schema and the migration flow with Alembic.',
      'Built the FastAPI services, role checks and the versioned rule evaluation.',
      'Connected the React/Vite dashboard to the live API for all three roles.',
      'Added evidence hashing and signing, plus the append-only audit log.',
    ],
    features: [
      'Incident registration and a controlled case lifecycle.',
      'Deterministic, versioned rules with a traceable result.',
      'Private evidence store with SHA-256 hashes and Ed25519 signatures.',
      'Recovery roadmap and full history of complaints and evidence checks.',
      'Three roles: citizen, investigator and administrator.',
    ],
    challenges: [
      'Keeping rule results repeatable and easy to explain.',
      'Protecting evidence files and proving they were not changed.',
      'Showing the right screen and the right actions for each role.',
    ],
    results: [
      'A working end-to-end prototype from the database to the dashboard.',
      'Backend covered by Pytest and frontend by Vitest.',
      'No legal decision is made by AI; every rule result can be traced.',
    ],
    metrics: [
      { value: '3', label: 'Roles: citizen, investigator and admin' },
      { value: 'SHA-256', label: 'Evidence hashing with Ed25519 signing' },
      { value: 'Full', label: 'Working prototype: API, database and dashboard' },
    ],
  },
  {
    id: 'fintrace-phase-2',
    title: 'FINTRACE Phase 2',
    category: 'Hackathon · Voice-first product',
    year: '2026',
    role: 'Team member, VISIONARY CODERS',
    team: 'Team VISIONARY CODERS · HWA26 hackathon',
    github: 'https://github.com/chaithanya-43/FINTRACE-Phase2',
    demo: null,
    demoNote: 'No public live demo is online. Phase 2 starts locally with the PowerShell launcher in the repo.',
    image: '/images/project-atelier.jpg',
    imageAlt: 'Three phone mockups showing a voice assistant app on a warm cream and orange backdrop.',
    description: 'A voice-first, multilingual helper for small-business owners facing financial fraud.',
    tags: ['React', 'FastAPI', 'PostgreSQL', 'Tesseract.js'],
    summary:
      'Built with team VISIONARY CODERS for the HWA26 hackathon. FINTRACE Phase 2 helps victims of UPI, card, loan-app and investment fraud make a response plan and a complaint, keep evidence safe, and follow the case to closure.',
    challenge:
      'Fraud victims lose time and money while they look for what to do next. The app must be quick to use, work in more than one language, and be easy to speak to, not only to type into.',
    approach:
      'I worked on a React and Vite front end backed by one FastAPI service. Cases and audit data live in PostgreSQL under a dedicated schema, and evidence images are read locally with Tesseract.js OCR so files do not leave the machine. A PowerShell launcher sets up missing dependencies, checks the database and the evidence key, starts both services, and can stop them cleanly.',
    outcome:
      'The team delivered a working Phase 2 build with a repeatable start-up flow and a database schema that applies its own setup in a transaction. The app guides a user from a first report to a saved case with evidence and a complaint record.',
    architecture: [
      { layer: 'Interface', tech: 'React + Vite', detail: 'English, Telugu and Hindi screens, built to work at 360px wide, with audio guidance.' },
      { layer: 'API', tech: 'FastAPI (one service)', detail: 'Cases, evidence, complaints and guidance endpoints.' },
      { layer: 'OCR', tech: 'Tesseract.js', detail: 'Reads evidence images on the device; checked on 72 of 72 synthetic fields.' },
      { layer: 'Suggestions', tech: 'TF-IDF + Logistic Regression', detail: 'Suggests a fraud type; the user always confirms it.' },
      { layer: 'Data', tech: 'PostgreSQL (own schema)', detail: 'Cases and audit data; setup runs in a single transaction.' },
    ],
    contribution: [
      'Built parts of the React/Vite interface and its API calls.',
      'Worked on the multilingual and 360px layouts.',
      'Wrote PowerShell scripts to start, test and check performance.',
      'Set up the Pytest run with a 60% coverage gate.',
    ],
    features: [
      'Voice-first flows for UPI, card, loan-app and investment fraud.',
      'English, Telugu and Hindi interface with audio guidance.',
      'Local OCR with Tesseract.js, so evidence files stay on the device.',
      'Fraud-type suggestion that the user must confirm.',
      'One-command start, test and performance scripts.',
    ],
    challenges: [
      'Keeping one clear action on each screen for a user under stress.',
      'Reading evidence images without sending them to a server.',
      'Making the same flow work in three languages and on small screens.',
    ],
    results: [
      'A working Phase 2 build with a repeatable startup flow.',
      'Synthetic OCR check: 72 of 72 fields read correctly.',
      'Pytest runs with a 60% coverage gate.',
    ],
    metrics: [
      { value: '3', label: 'Languages: English, Telugu and Hindi' },
      { value: '72 / 72', label: 'Synthetic OCR fields read correctly' },
      { value: '360px', label: 'Layouts checked down to this width' },
    ],
  },
  {
    id: 'paisamitra',
    title: 'PaisaMitra',
    category: 'Hackathon · Voice-first bookkeeping',
    year: '2026',
    role: 'Team member, Team 404 NOT FOUND',
    team: 'Team 404 NOT FOUND · Sarvam AI Year-End Hackathon',
    github: 'https://github.com/chaithanya-43/PaisaMitra',
    demo: null,
    demoNote: 'No public live demo is online. PaisaMitra is a prototype that runs locally from the GitHub repo.',
    image: '/images/project-paisamitra.svg',
    imageAlt: 'A dark glass bookkeeping screen with a voice waveform, rupee amounts and a list of reviewable transactions.',
    description: 'Voice-first bookkeeping for Indian small businesses, built for Telugu and English speakers.',
    tags: ['React', 'FastAPI', 'SQLite', 'Sarvam AI'],
    summary:
      'PaisaMitra turns a spoken, typed or photographed transaction into a draft entry that the owner checks before it is saved. It is made for small businesses, with one clear action per screen.',
    challenge:
      'Small-business owners often keep books by hand or in memory. Typing entries is slow, and an AI that posts entries on its own cannot be trusted. The app had to accept natural speech in Telugu and English, then keep the owner in control of every entry.',
    approach:
      'The front end is React and Vite; the back end is FastAPI with SQLite. Spoken input goes through Sarvam speech adapters (Saaras and Dictate), and the language model drafts an entry. Amounts are stored as integer paise, and every correction is an append-only reversal, so the history is never rewritten. No AI output is saved without a user confirmation step.',
    outcome:
      'The team delivered a working prototype: a user can speak, type or send a receipt, review the draft, confirm it, and see the books update. The prototype has unit tests but no field study with real businesses yet.',
    architecture: [
      { layer: 'Interface', tech: 'React + Vite', detail: 'One action per screen, in Telugu and English.' },
      { layer: 'Voice and language', tech: 'Sarvam adapters', detail: 'Saaras, Dictate, the 105B model, Token Factory and Bulbul text-to-speech.' },
      { layer: 'API', tech: 'FastAPI', detail: 'Draft entries, confirmation, reversals and book views.' },
      { layer: 'Data', tech: 'SQLite', detail: 'Integer paise amounts and an append-only reversal log.' },
    ],
    contribution: [
      'Built front-end screens and the API calls for the review flow.',
      'Connected the Sarvam speech and language adapters.',
      'Added the confirmation step so nothing posts without the owner.',
      'Wrote unit tests for the back end and a small Node test for the front end.',
    ],
    features: [
      'Spoken, typed or receipt-based transactions, all turned into a draft.',
      'A review step before any entry is saved.',
      'Integer paise amounts and append-only reversals.',
      'Telugu and English interface.',
      'One clear action on each screen.',
    ],
    challenges: [
      'Turning natural speech with mixed words into a correct entry.',
      'Keeping the owner in control without adding extra steps.',
      'Storing money without rounding errors.',
    ],
    results: [
      'A working prototype shown at the Sarvam AI Year-End Hackathon.',
      'Unit tests on the back end (unittest) and on the front end (node test).',
      'No AI output is posted without a user confirmation.',
    ],
    metrics: [
      { value: '2', label: 'Languages: Telugu and English' },
      { value: '0', label: 'AI entries posted without confirmation' },
      { value: 'Paise', label: 'Amounts kept as whole integers' },
    ],
  },
  {
    id: 'pricelens',
    title: 'PriceLens',
    category: 'Web scraping · Data analysis',
    year: '2025',
    role: 'Full-stack developer',
    team: null,
    github: 'https://github.com/chaithanya-43/web-scraping-product-price-analysis-system',
    demo: null,
    demoNote: 'No public live demo is online. PriceLens runs locally from the GitHub repo.',
    image: '/images/project-pricelens.svg',
    imageAlt: 'A glass price comparison dashboard with product cards, price tags and a line chart on an indigo background.',
    description: 'A Flask app that compares product prices from public pages and saves each analysis to your account.',
    tags: ['Flask', 'Python', 'Web scraping', 'Charts'],
    summary:
      'PriceLens collects product data from public pages and listings, compares prices, and turns the result into charts, filters and a saved history you can reopen.',
    challenge:
      'Product listings are messy. Some pages publish clean structured data, some hide prices in plain HTML, and many listings are missing details. Comparing them by hand is slow.',
    approach:
      'I built a Flask app that reads schema.org product data first and falls back to Open Graph and common HTML patterns. It fills gaps from same-site product pages with polite per-host pacing and robots.txt checks, and can use a headless browser for pages that need JavaScript. Accounts get analysis history, email OTP password recovery, interactive charts and sorting, and CSV or Excel import and export.',
    outcome:
      'The app turns a list of links into a clear price comparison with summaries and charts. Each analysis is saved per account, so users can reopen past results and compare them over time.',
    architecture: [
      { layer: 'Interface', tech: 'Flask templates + charts', detail: 'Comparison tables, filters, sorting and saved history.' },
      { layer: 'Collection', tech: 'Parsers + scraper', detail: 'JSON-LD first, Open Graph and HTML fallback, then same-host enrichment.' },
      { layer: 'Browser fallback', tech: 'Playwright', detail: 'Reads pages that need JavaScript, within a 20-page limit.' },
      { layer: 'Data', tech: 'SQLite (users.db)', detail: 'Accounts, search history and saved analyses.' },
      { layer: 'Export', tech: 'CSV + XLSX', detail: 'Import and export of product data.' },
    ],
    contribution: [
      'Built the whole Flask app, from scrapers to accounts.',
      'Wrote the layered parsing chain (JSON-LD, Open Graph, HTML).',
      'Added per-host pacing, robots.txt checks and the browser fallback.',
      'Built the charts, filters, history and CSV/XLSX pipeline.',
    ],
    features: [
      'Reads structured product data first and falls back to page markup.',
      'Enriches up to 160 incomplete listings from the same host.',
      'Polite scraping: 1 second per host and robots.txt checks.',
      'Accounts with history, charts and email OTP password recovery.',
      'CSV and Excel import and export.',
    ],
    challenges: [
      'Reading prices from pages that share no common format.',
      'Staying polite to sites while still collecting enough data.',
      'Keeping past analyses useful and easy to compare.',
    ],
    results: [
      'A list of links becomes a clear price comparison with charts.',
      'Every analysis is saved per account and can be reopened.',
      'Export works in CSV and XLSX.',
    ],
    metrics: [
      { value: '160', label: 'Incomplete listings enriched per run' },
      { value: 'CSV + XLSX', label: 'Import and export in one pipeline' },
      { value: 'JSON-LD', label: 'Structured data first, HTML fallback second' },
    ],
  },
];

export const journey = [
  {
    year: '2025',
    title: 'PriceLens',
    kind: 'Project',
    text: 'Built a Flask app that compares product prices from public pages. It reads structured data first, falls back to HTML, and saves each analysis to a user account with charts and CSV/XLSX export.',
    tags: ['Flask', 'SQLite', 'Playwright'],
  },
  {
    year: '2026',
    title: 'FINTRACE',
    kind: 'Project',
    text: 'Built a platform for financial fraud recovery. It has three roles, versioned rules, signed evidence and an append-only audit trail, from the database to the dashboard.',
    tags: ['FastAPI', 'PostgreSQL', 'React'],
  },
  {
    year: '2026',
    title: 'FINTRACE Phase 2',
    kind: 'Hackathon · Team VISIONARY CODERS',
    text: 'Joined the HWA26 hackathon and helped build a voice-first, multilingual version for small-business owners. Evidence images are read on the device with local OCR.',
    tags: ['React', 'FastAPI', 'Tesseract.js'],
  },
  {
    year: '2026',
    title: 'PaisaMitra',
    kind: 'Hackathon · Team 404 NOT FOUND',
    text: 'Joined the Sarvam AI Year-End Hackathon and helped build voice-first bookkeeping for Indian small businesses. Every AI draft needs the owner’s confirmation before it is saved.',
    tags: ['React', 'FastAPI', 'Sarvam AI'],
  },
  {
    year: '2026',
    title: 'This portfolio',
    kind: 'Project',
    text: 'Rebuilt my portfolio as an interactive 3D space with Three.js and GSAP: a draggable sculpture, a 3D skills universe, and full case studies for each project.',
    tags: ['Three.js', 'GSAP', 'Vite'],
  },
];
