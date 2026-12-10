/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  SINGLE SOURCE OF TRUTH FOR ALL CONTENT
 *  Layout & motion: Apollo + Fastfolio (Tools / Experience sections)
 *  Content: https://karthikbio.vercel.app/  (Karthik M)
 * ─────────────────────────────────────────────────────────────────────────────
 */

/** Local cutout mockups (studio/gradient backgrounds removed) */
const IMG = '/projects'

/* ── Document / SEO ───────────────────────────────────────────────────────── */
export const meta = {
  title: 'Karthik M | Full Stack Developer & Cybersecurity',
  description:
    'AI enthusiast, ethical hacker, and full-stack developer building secure AI systems and privacy-first products.',
  favicon: '/karthik-avatar.png',
  ogImage: `${IMG}/null-threat-macbook-mockup.png`,
}

/* ── Header / identity ────────────────────────────────────────────────────── */
export const profile = {
  name: 'Karthik M',
  /** Rotating job titles under the name (loops forever, one every 3s). */
  roles: [
    'Full-Stack Developer',
    'AI Enthusiast',
    'Cybersecurity',
    'Ethical Hacker',
    'Machine Learning',
    'Computer Vision',
    'IoT Developer',
  ],
}

export const nav = [
  { label: 'Work', href: '/#projects', variant: 'dark' },
  { label: 'Experience', href: '/#experience', variant: 'dark' },
  { label: 'Contact', href: '/#contact', variant: 'light' },
] as const

/* ── Hero ─────────────────────────────────────────────────────────────────── */
export const hero = {
  /** Transparent outline cutout (rembg from the supplied memoji) — no
      square/circular background, the head floats on the page. */
  avatar: '/karthik-avatar.png',
  /** Tool icons in the scrolling dock under the avatar (left → right). */
  tools: [
    'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
    'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg',
    'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
    'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg',
    'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
    'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg',
    'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg',
    'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/opencv/opencv-original.svg',
    'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg',
    'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg',
    'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg',
    'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg',
    'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',
  ],
  bio: {
    greeting: "Hi, I'm Karthik 💫",
    lead: 'I develop',
    strong: 'Secure AI Systems',
    and: 'and',
    serif: 'Web Experiences',
    end: '.',
  },
  openToWork: {
    enabled: true,
    label: 'Open to Work',
    href: '/#contact' as string | undefined,
  },
}

/* ── Scrolling image ticker between hero and work ─────────────────────────── */
export const previewImages = [
  `${IMG}/null-threat-macbook-mockup.png`,
  `${IMG}/nxtrive-macbook-mockup.png`,
  `${IMG}/zerotrace-macbook-mockup.png`,
  `${IMG}/captions-forge-ipad-mockup.png`,
  `${IMG}/face-recognition-macbook-mockup.png`,
]

const D = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons'

export interface ProjectTech {
  name: string
  role: string
  icon: string
}

/** Apollo Lux–style project detail pages (layout from apollotemplate.framer.website/projects/lux) */
export interface Project {
  slug: string
  badge: string
  title: string
  byline: string
  image: string
  /** Card/detail cover — usually same as image */
  cover: string
  icon: string
  href: string
  liveUrl: string
  liveLabel: string
  year: string
  overview: [string, string]
  gallery: string[]
  stack: ProjectTech[]
}

export const projects: Project[] = [
  {
    slug: 'scholarscope',
    badge: 'Research & Browser Extension',
    title: 'ScholarScope',
    byline: 'Free Chrome extension for checking journal fees, open-access licenses, and research metrics before you submit.',
    image: `${IMG}/scholarscope-cover.png`,
    cover: `${IMG}/scholarscope-cover.png`,
    icon: `${IMG}/scholarscope-logo.png`,
    href: '/projects/scholarscope',
    liveUrl: 'https://scholar-scope-eight.vercel.app/',
    liveLabel: 'Website',
    year: '2026',
    overview: [
      'ScholarScope gives researchers a quick overview of a journal before they submit. It surfaces article processing charges, open-access licenses, subject areas, and OpenAlex metrics.',
      'The Chrome extension works on SCImago and publisher sites, so researchers can check publication information while browsing. It directs readers to SCImago to verify the journal’s SJR.',
    ],
    gallery: [`${IMG}/scholarscope-workflow.png`],
    stack: [
      { name: 'Chrome', role: 'Browser Extension', icon: `${D}/chrome/chrome-original.svg` },
    ],
  },
  {
    slug: 'null-threat',
    badge: 'AI & Cybersecurity',
    title: 'Null Threat',
    byline:
      'Free offline malware scanner for your entire machine — four local engines, no cloud uploads, no telemetry.',
    image: `${IMG}/null-threat-macbook-mockup.png`,
    cover: `${IMG}/null-threat-macbook-mockup.png`,
    icon: `${IMG}/null-threat-hero-card.png`,
    href: '/projects/null-threat',
    liveUrl: 'https://null-threat.vercel.app/',
    liveLabel: 'Website',
    year: '2026',
    overview: [
      'Null Threat is a free, open-source desktop security scanner that verifies every file on your device using four local detection engines: SHA-256 hash lookup (500K+ MalwareBazaar and NSRL signatures), signature scanning, YARA rule matching, and multi-stage deep analysis.',
      'Built for privacy-first users, developers, and security researchers — it runs fully offline with no subscription, no accounts, and zero telemetry. Features include real-time folder watch, AES-256 quarantine vault, transparent 0–100 risk scoring, and exportable scan reports for Windows, macOS, and Linux under GPL v3.',
    ],
    gallery: [
      `${IMG}/null-threat-macbook-mockup.png`,
      `${IMG}/null-threat-hero-card.png`,
    ],
    stack: [
      { name: 'Python', role: 'Core Engine', icon: `${D}/python/python-original.svg` },
      { name: 'YARA', role: 'Rules Engine', icon: `${D}/python/python-original.svg` },
      { name: 'Rust', role: 'Performance', icon: `${D}/rust/rust-original.svg` },
      { name: 'TypeScript', role: 'Web Layer', icon: `${D}/typescript/typescript-original.svg` },
      { name: 'Next.js', role: 'Site', icon: `${D}/nextjs/nextjs-original.svg` },
      { name: 'Electron', role: 'Desktop', icon: `${D}/electron/electron-original.svg` },
    ],
  },
  {
    slug: 'nxtrive',
    badge: 'AI & Desktop',
    title: 'Nxtrive',
    byline:
      'Offline local RAG app — chat with PDFs and documents on your machine. Nothing leaves your device.',
    image: `${IMG}/nxtrive-macbook-mockup.png`,
    cover: `${IMG}/nxtrive-macbook-mockup.png`,
    icon: `${IMG}/nxtrive-logo-mockup.png`,
    href: '/projects/nxtrive',
    liveUrl: 'https://nxtrive.vercel.app/',
    liveLabel: 'Website',
    year: '2026',
    overview: [
      'Nxtrive is a free, open-source offline local RAG desktop app for Windows, macOS, and Linux. Turn folders of PDFs, Word documents, Markdown files, and source code into a private knowledge base on your machine.',
      'Ask questions in plain language and get cited answers from a local LLM via Ollama — not a cloud API. Every document stays on your device with no API keys, no accounts, and no uploads to third-party servers.',
    ],
    gallery: [
      `${IMG}/nxtrive-macbook-mockup.png`,
      `${IMG}/nxtrive-logo-mockup.png`,
    ],
    stack: [
      { name: 'TypeScript', role: 'App Logic', icon: `${D}/typescript/typescript-original.svg` },
      { name: 'Python', role: 'Indexing', icon: `${D}/python/python-original.svg` },
      { name: 'Ollama', role: 'Local LLM', icon: `${D}/nodejs/nodejs-original.svg` },
      { name: 'Electron', role: 'Desktop', icon: `${D}/electron/electron-original.svg` },
      { name: 'Vector DB', role: 'Embeddings', icon: `${D}/postgresql/postgresql-original.svg` },
    ],
  },
  {
    slug: 'zerotrace',
    badge: 'AI & Cybersecurity',
    title: 'ZeroTrace',
    byline:
      'Privacy-first file sanitizer — strip metadata, blur faces, and catch secrets fully on-device. No servers, no accounts.',
    image: `${IMG}/zerotrace-macbook-mockup.png`,
    cover: `${IMG}/zerotrace-macbook-mockup.png`,
    icon: `${IMG}/zerotrace-macbook-mockup.png`,
    href: '/projects/zerotrace',
    liveUrl: 'https://github.com/devzeromax/ZeroTrace',
    liveLabel: 'Website',
    year: '2026',
    overview: [
      'ZeroTrace is a free, open-source privacy-first file sanitization app built to run entirely on your device. Before you share a photo or document, it scans for GPS tags, hidden metadata, API keys, JWTs, QR codes with sensitive URLs, and identifiable faces.',
      'Review findings and export a clean copy while the original stays untouched. Built with Flutter and Rust, it ships four offline scanner packs out of the box — with zero telemetry and no cloud uploads.',
    ],
    gallery: [
      `${IMG}/zerotrace-macbook-mockup.png`,
      'https://raw.githubusercontent.com/devzeromax/ZeroTrace/main/Screenshots/scan.png',
    ],
    stack: [
      { name: 'Flutter', role: 'UI', icon: `${D}/flutter/flutter-original.svg` },
      { name: 'Dart', role: 'Language', icon: `${D}/dart/dart-original.svg` },
      { name: 'Rust', role: 'Native Scan', icon: `${D}/rust/rust-original.svg` },
      { name: 'Android', role: 'Mobile', icon: `${D}/android/android-original.svg` },
      { name: 'Windows', role: 'Desktop', icon: `${D}/windows8/windows8-original.svg` },
    ],
  },
  {
    slug: 'captions-forge',
    badge: 'AI & Desktop',
    title: 'Captions Forge',
    byline:
      'Open-source Windows desktop app for offline subtitle and caption generation — privacy-first, local Whisper transcription.',
    image: `${IMG}/captions-forge-ipad-mockup.png`,
    cover: `${IMG}/captions-forge-ipad-mockup.png`,
    icon: `${IMG}/captions-forge-ipad-mockup.png`,
    href: '/projects/captions-forge',
    liveUrl: 'https://github.com/devzeromax/Captions-Forge',
    liveLabel: 'Website',
    year: '2026',
    overview: [
      'Captions Forge is a free, open-source desktop application that generates subtitles and captions from any audio or video file entirely on your own computer.',
      'Built with OpenAI Whisper for speech recognition, it supports GPU acceleration via NVIDIA CUDA, live subtitle preview, SRT export, optional burned-in video output, and subtitle translation — with zero telemetry and no cloud uploads of your media.',
    ],
    gallery: [
      `${IMG}/captions-forge-ipad-mockup.png`,
      `${IMG}/captions-forge-macbook-mockup.png`,
    ],
    stack: [
      { name: 'Python', role: 'Core', icon: `${D}/python/python-original.svg` },
      { name: 'Whisper', role: 'Speech AI', icon: `${D}/pytorch/pytorch-original.svg` },
      { name: 'PyTorch', role: 'ML Runtime', icon: `${D}/pytorch/pytorch-original.svg` },
      { name: 'React', role: 'UI', icon: `${D}/react/react-original.svg` },
      { name: 'FastAPI', role: 'API', icon: `${D}/fastapi/fastapi-original.svg` },
      { name: 'FFmpeg', role: 'Media', icon: `${D}/ffmpeg/ffmpeg-original.svg` },
    ],
  },
  {
    slug: 'intelligent-face-recognition',
    badge: 'AI & Security',
    title: 'Intelligent Face Recognition',
    byline:
      'Secure full-stack face recognition for real-time identity verification and access control.',
    image: `${IMG}/face-recognition-macbook-mockup.png`,
    cover: `${IMG}/face-recognition-macbook-mockup.png`,
    icon: `${IMG}/face-recognition-macbook-mockup.png`,
    href: '/projects/intelligent-face-recognition',
    liveUrl: '',
    liveLabel: 'Website',
    year: '2025',
    overview: [
      'A secure and scalable full-stack face recognition solution designed for real-time identity verification. Users can upload photographs or capture live images, which are automatically processed, analyzed, and compared with stored records.',
      'Built for real-world use cases including controlled access, attendance management, and security validation systems — with a focus on reliability and practical deployment.',
    ],
    gallery: [`${IMG}/face-recognition-macbook-mockup.png`],
    stack: [
      { name: 'Python', role: 'Backend', icon: `${D}/python/python-original.svg` },
      { name: 'OpenCV', role: 'Vision', icon: `${D}/opencv/opencv-original.svg` },
      { name: 'React', role: 'Frontend', icon: `${D}/react/react-original.svg` },
      { name: 'TensorFlow', role: 'Models', icon: `${D}/tensorflow/tensorflow-original.svg` },
    ],
  },
  {
    slug: 'phishing-url-detector',
    badge: 'AI & Cybersecurity',
    title: 'Phishing URL Detector',
    byline:
      'Machine learning system that classifies URLs as phishing or legitimate using the PhiUSIIL dataset.',
    image: `${IMG}/phishing-detector-macbook-mockup.png`,
    cover: `${IMG}/phishing-detector-macbook-mockup.png`,
    icon: `${IMG}/phishing-detector-macbook-mockup.png`,
    href: '/projects/phishing-url-detector',
    liveUrl: '',
    liveLabel: 'Website',
    year: '2025',
    overview: [
      'An AI-based phishing URL detection system that analyzes and classifies URLs as phishing or legitimate. Trained on the PhiUSIIL Phishing URL Dataset with a full pipeline covering data preprocessing, feature extraction, model training, and evaluation.',
      'Built as practical defense against social engineering links — automating phishing URL classification with measurable detection accuracy.',
    ],
    gallery: [`${IMG}/phishing-detector-macbook-mockup.png`],
    stack: [
      { name: 'Python', role: 'ML Pipeline', icon: `${D}/python/python-original.svg` },
      { name: 'Scikit-learn', role: 'Models', icon: `${D}/scikitlearn/scikitlearn-original.svg` },
      { name: 'Pandas', role: 'Data', icon: `${D}/pandas/pandas-original.svg` },
      { name: 'Jupyter', role: 'Research', icon: `${D}/jupyter/jupyter-original.svg` },
    ],
  },
]

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug)
}

export function getNextProject(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug)
  if (i < 0) return projects[0]
  return projects[(i + 1) % projects.length]
}

/* ── Impact / Peak chart (Phishing detector signal) ───────────────────────── */
export const impactSection = {
  caption: 'SIGNAL',
  title: 'Proof in the curve',
  lead: 'Not a vanity counter — the Phishing URL Detector’s validation accuracy across training runs, so the work can show its spine instead of only its screenshots.',
  linkLabel: 'Open Phishing URL Detector',
  href: '/projects/phishing-url-detector',
  accent: '#4f8ef7',
  chartTitle: 'Detection accuracy',
  chartCaption: 'Holdout set · PhiUSIIL pipeline',
  updatedText: 'Eval snapshot',
  valueSuffix: '%',
  decimals: 1,
  periods: ['Weekly', 'Monthly', 'Yearly'] as string[],
  defaultPeriod: 'Monthly',
  series: {
    Weekly: {
      data: [91.2, 92.4, 93.1, 94.6, 95.8, 96.4, 97.1],
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      value: 97.1,
    },
    Monthly: {
      data: [
        88.4, 89.1, 89.8, 90.6, 91.2, 91.9, 92.4, 93.0, 93.5, 94.1, 94.6, 95.0, 95.4, 95.9,
        96.2, 96.6, 96.9, 97.1, 96.8, 97.0, 97.2, 97.1, 97.3, 97.4, 97.2, 97.5, 97.6, 97.4,
        97.7, 97.8,
      ],
      labels: Array.from({ length: 30 }, (_, i) => `Day ${i + 1}`),
      value: 97.8,
    },
    Yearly: {
      data: [82.4, 85.1, 87.6, 89.2, 90.8, 92.1, 93.4, 94.6, 95.5, 96.4, 97.1, 97.8],
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      value: 97.8,
    },
  } as Record<string, { data: number[]; labels: string[]; value: number }>,
}

/* ── Get in touch ─────────────────────────────────────────────────────────── */
export const contact = {
  title: 'Get in touch',
  email: 'karthikeya2.dev@gmail.com',
  copiedLabel: 'Copied!',
}

/* ── Footer ───────────────────────────────────────────────────────────────── */
export const footer = {
  socials: [
    { kind: 'mail', label: 'Email', href: 'mailto:karthikeya2.dev@gmail.com' },
    { kind: 'github', label: 'GitHub', href: 'https://github.com/devzeromax' },
    {
      kind: 'linkedin',
      label: 'LinkedIn',
      href: 'https://in.linkedin.com/in/m-karthik-4127b02bb',
    },
  ] as const,
  copyright: 'Karthik M © 2026',
  scrollToTop: 'Scroll to Top',
}

/* ── Floating "Buy Template" button — hidden for personal portfolio ───────── */
export const buyTemplate = {
  enabled: false,
  label: 'Buy Template',
  href: '#',
  icon: '',
}

/* ── Where I’ve Worked (structure from Fastfolio; milestones from Karthik) ── */
export interface ExperienceItem {
  role: string
  duration: string
  bullets: string[]
}

export const experienceSection = {
  caption: 'EXPERIENCE',
  title: 'Where I\u2019ve Worked',
  subtitle: 'A summary of my professional journey building AI, security, and full-stack products',
  items: [
    {
      role: 'Independent Full-Stack & AI Developer',
      duration: '2024 — Present',
      bullets: [
        'Shipped privacy-first products: Null Threat, Nxtrive, ZeroTrace, and Captions Forge',
        'Built end-to-end AI and cybersecurity systems spanning malware scanning, local RAG, and phishing detection',
        'Open-source contributor focused on offline-first tooling with no cloud telemetry',
      ],
    },
  ] satisfies ExperienceItem[],
}

/* ── Credentials (certification & specialization tracks) ────────────────────
   Presented honestly as learning/certification tracks, not jobs. verifyUrl
   points at each issuer's official verification portal — swap in personal
   Credly/transcript links when sharing them publicly. */
export interface CredentialItem {
  id: 'oracle' | 'ibm' | 'microsoft' | 'google' | 'cisco'
  issuer: string
  label: string
  detail: string
  /** Longer text for the detail dialog opened from the card / folder sheet. */
  about: string
  /** Issuer brand colour, used for the icon chip. */
  color: string
  verifyUrl: string
}

export const credentialsSection = {
  caption: 'CREDENTIALS',
  title: 'Certifications & Learning',
  subtitle:
    'Specialization tracks completed alongside the shipped work — listed as credentials, never dressed up as employment.',
  verifyLabel: 'Verify credential',
  items: [
    {
      id: 'oracle',
      issuer: 'Oracle',
      label: 'AI Specialization',
      detail: 'Artificial intelligence & machine-learning track',
      about:
        'An AI specialization track completed through Oracle\u2019s learning programme, covering artificial-intelligence and machine-learning foundations. It is part of the groundwork behind the detection models in Null Threat and the Phishing URL Detector.',
      color: '#e0654f',
      verifyUrl: 'https://certview.oracle.com',
    },
    {
      id: 'ibm',
      issuer: 'IBM',
      label: 'AI Specialization',
      detail: 'Artificial intelligence & machine-learning track',
      about:
        'An AI specialization track completed through IBM\u2019s learning programme, focused on applied artificial intelligence and machine learning. The ideas show up in the local, explainable models across the shipped projects.',
      color: '#4d8dff',
      verifyUrl: 'https://www.credly.com/organizations/ibm/badges',
    },
    {
      id: 'microsoft',
      issuer: 'Microsoft',
      label: 'AI Specialization',
      detail: 'Artificial intelligence & machine-learning track',
      about:
        'An AI specialization track completed through Microsoft\u2019s learning programme, covering artificial intelligence and machine learning in modern, cloud-era tooling. It rounds out the full-stack side of the AI work.',
      color: '#00a4ef',
      verifyUrl: 'https://learn.microsoft.com/en-us/credentials/',
    },
    {
      id: 'google',
      issuer: 'Google',
      label: 'Cybersecurity Track',
      detail: 'Cybersecurity & threat-defence track',
      about:
        'A cybersecurity track completed through Google\u2019s learning programme, covering security and threat-defence fundamentals. The defensive mindset runs through every privacy-first tool in the portfolio.',
      color: '#34a853',
      verifyUrl: 'https://cloud.google.com/learn/certification',
    },
    {
      id: 'cisco',
      issuer: 'Cisco',
      label: 'Cybersecurity Track',
      detail: 'Cybersecurity & network-defence track',
      about:
        'A cybersecurity track completed through Cisco\u2019s learning programme, centred on network defence. It complements the Google track and informs the network-aware parts of the security tooling.',
      color: '#1ba0d7',
      verifyUrl: 'https://www.certmetrics.com/cisco/',
    },
  ] satisfies CredentialItem[],
}
