const ASSET = 'https://karthikbio.vercel.app'

export const personal = {
  name: 'Karthik M',
  email: 'karthikeya2.dev@gmail.com',
  avatar: `${ASSET}/about/karthik-avatar.png`,
  github: 'https://github.com/devzeromax',
  linkedin: 'https://in.linkedin.com/in/m-karthik-4127b02bb',
  openToWork: true,
  roles: [
    'Full-Stack Developer',
    'AI Enthusiast',
    'Cybersecurity',
    'Ethical Hacker',
    'Machine Learning',
    'Computer Vision',
    'IoT Developer',
  ],
  // Apollo structure: "Hi, I'm Ray 💫 I develop Mobile Apps and Web Experiences."
  bioLead: "Hi, I'm Karthik 💫",
  bioRegular: 'I develop',
  bioStrong: 'Secure AI Systems',
  bioAnd: 'and',
  bioSerif: 'Web Experiences',
}

export const techIcons = [
  { name: 'Python', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
  { name: 'TypeScript', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
  { name: 'React', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
  { name: 'Node.js', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
  { name: 'OpenCV', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/opencv/opencv-original.svg' },
  { name: 'TensorFlow', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg' },
  { name: 'PostgreSQL', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg' },
  { name: 'Firebase', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg' },
  { name: 'Git', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
]

export type Project = {
  id: string
  category: string
  title: string
  description: string
  image: string
  href: string
  glow: string
  icon: string
}

export const projects: Project[] = [
  {
    id: 'null-threat',
    category: 'AI & Cybersecurity',
    title: 'Null Threat',
    description: 'Free offline malware scanner — four local engines, no cloud uploads, no telemetry.',
    image: `${ASSET}/projects/null-threat-macbook-mockup.png`,
    href: 'https://null-threat.vercel.app/',
    glow: 'rgba(55, 212, 133, 0.35)',
    icon: '🛡',
  },
  {
    id: 'nxtrive',
    category: 'AI & Desktop',
    title: 'Nxtrive',
    description: 'Offline local RAG — chat with PDFs and documents on your machine.',
    image: `${ASSET}/projects/nxtrive-macbook-mockup.png`,
    href: 'https://nxtrive.vercel.app/',
    glow: 'rgba(80, 120, 255, 0.4)',
    icon: '📄',
  },
  {
    id: 'zerotrace',
    category: 'AI & Cybersecurity',
    title: 'ZeroTrace',
    description: 'Privacy-first file sanitizer — strip metadata, blur faces, catch secrets on-device.',
    image: `${ASSET}/projects/zerotrace-macbook-mockup.png`,
    href: 'https://github.com/devzeromax/ZeroTrace',
    glow: 'rgba(180, 80, 220, 0.35)',
    icon: '🔒',
  },
  {
    id: 'captions-forge',
    category: 'AI & Desktop',
    title: 'Captions Forge',
    description: 'Offline subtitle generation with local Whisper — privacy-first, GPU-ready.',
    image: `${ASSET}/projects/captions-forge-ipad-mockup.png`,
    href: 'https://github.com/devzeromax/Captions-Forge',
    glow: 'rgba(255, 140, 60, 0.35)',
    icon: '🎙',
  },
  {
    id: 'face-recognition',
    category: 'AI & Security',
    title: 'Face Recognition',
    description: 'Secure full-stack face recognition for real-time identity verification.',
    image: `${ASSET}/projects/face-recognition-macbook-mockup.png`,
    href: 'https://github.com/devzeromax',
    glow: 'rgba(60, 180, 220, 0.35)',
    icon: '👁',
  },
  {
    id: 'phishing-detector',
    category: 'AI & Cybersecurity',
    title: 'Phishing URL Detector',
    description: 'ML system that classifies URLs as phishing or legitimate with PhiUSIIL.',
    image: `${ASSET}/projects/phishing-detector-macbook-mockup.png`,
    href: 'https://github.com/devzeromax',
    glow: 'rgba(220, 60, 80, 0.35)',
    icon: '🔗',
  },
]

export const contactVisual = `${ASSET}/projects/handsense-esp32.jpg`
