/**
 * Centralized portfolio content and configuration.
 * Keeping copy, skills, education, projects, and contact details in one place
 * makes future updates (like enabling GitHub or adding Bhubaneswar Live) effortless.
 */

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]

export const HERO_DATA = {
  name: 'Mondira Das',
  role: 'WEB DESIGNER AND WEB DEVELOPER',
  splitTitle: {
    topLeft: 'Po',
    bottomLeft: 'rt',
    topRight: 'fó',
    bottomRight: 'lio',
  },
}

export const ABOUT_DATA = {
  bio: "I'm a curious and creative individual passionate about web design and development, who loves turning ideas into beautiful and meaningful digital experiences. I enjoy exploring the world around me, observing little details and finding inspiration to create something new. I'm always excited to experiment, learn, and bring my ideas to life. I love collaborating with people, sharing ideas and creating something amazing together.",
  education: [
    {
      id: 'bachelors',
      title: "Bachelor's Degree",
      institution: 'Gandhi Engineering College, Bhubaneswar',
      detail: 'CSE (AI-ML)  •  2nd Year',
      icon: 'graduation',
    },
    {
      id: 'class-12',
      title: 'Class 12',
      institution: 'Saraswati Vidya Mandir',
      location: 'Kishanganj, Bihar',
      detail: 'Percentage: 87.8%',
      icon: 'book',
    },
    {
      id: 'class-10',
      title: 'Class 10',
      institution: 'Kendriya Vidyalaya BSF',
      location: 'Kishanganj, Bihar',
      detail: 'Percentage: 95.8%',
      icon: 'trophy',
    },
  ],
}

export const SKILLS_DATA = [
  {
    id: 'frontend',
    category: 'Frontend',
    items: [
      { id: 'html', name: 'HTML', icon: 'html', level: 'Semantic Markup & Accessibility' },
      { id: 'css', name: 'CSS', icon: 'css', level: 'Editorial Layouts & Responsive UI' },
      { id: 'javascript', name: 'JavaScript', icon: 'javascript', level: 'Modern ES6+ & Interactivity' },
      { id: 'react', name: 'React', icon: 'react', level: 'Reusable Components & Hooks' },
    ],
  },
  {
    id: 'backend-database',
    category: 'Backend & Database',
    items: [
      { id: 'sql', name: 'SQL', icon: 'sql', level: 'Relational Queries & Modeling' },
      { id: 'mongodb', name: 'MongoDB', icon: 'mongodb', level: 'Document Databases & Schemas' },
      { id: 'excel', name: 'Excel', icon: 'excel', level: 'Data Organization & Analysis' },
    ],
  },
]

export const PROJECTS_DATA = {
  subtitle: 'Curated Showcase',
  note: 'My upcoming work is currently being crafted. This space will feature live case studies once Bhubaneswar Live launches.',
  featured: {
    id: 'bhubaneswar-live',
    title: 'Bhubaneswar Live',
    status: 'In Development',
    category: 'Featured Upcoming Project',
    summary:
      'An interactive city guide and live local experience platform for Bhubaneswar — blending editorial storytelling, clean navigation, and real-time community discovery.',
    plannedStack: ['React', 'Vite', 'Responsive Design', 'Interactive UI'],
    highlights: [
      'Clean editorial layout inspired by print magazines',
      'Mobile-first experience for local discovery',
      'Live launch & interactive demo coming soon',
    ],
  },
  upcomingSlots: [
    {
      id: 'slot-ui-studies',
      number: '02',
      title: 'Design & Frontend Explorations',
      status: 'Placeholder',
      description: 'Future interactive UI components, micro-interactions, and responsive web experiments.',
    },
    {
      id: 'slot-fullstack',
      number: '03',
      title: 'Full-Stack Web Applications',
      status: 'Placeholder',
      description: 'Upcoming projects pairing React interfaces with SQL and MongoDB backends.',
    },
  ],
}

export const CONTACT_DATA = {
  subheading: "Let's Connect",
  intro:
    "I'd love to hear from you! Whether you have a project in mind, an opportunity, or just want to say hello — feel free to reach out.",
  email: 'mondira.das.work@gmail.com',
  linkedinLabel: 'linkedin.com/in/mondira-das-ba0706378',
  linkedinUrl: 'https://www.linkedin.com/in/mondira-das-ba0706378',
  githubUrl: null, // Intentionally inactive until profile URL is provided
  location: 'Bhubaneswar, Odisha, India',
}
