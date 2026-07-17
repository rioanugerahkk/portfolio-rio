import { IconType } from 'react-icons';
import { SiReact, SiJavascript, SiLaravel, SiPython, SiMysql, SiVuedotjs, SiPostgresql, SiDocker, SiGit, SiTailwindcss, SiTypescript, SiSpringboot, SiNextdotjs } from 'react-icons/si';
import { BrainCircuit, ShieldCheck, DatabaseZap, BarChart3, Eye, Bot } from 'lucide-react';

export const CATEGORIES = {
  ALL: 'all',
  FRONTEND: 'frontend',
  BACKEND: 'backend',
  DATABASE_DEVOPS: 'database-tools',
  AI_QA: 'ai-qa',
} as const;

export type CategoryType = (typeof CATEGORIES)[keyof typeof CATEGORIES];

export interface TechItem {
  id: string;
  name: string;
  icon: IconType | React.ComponentType<{ size?: number; className?: string }>;
  color: string;
  category: CategoryType;
  description: string;
  core?: boolean;
  experience?: string;
}

export const CATEGORY_TABS = [
  { id: CATEGORIES.ALL, label: 'All Stack' },
  { id: CATEGORIES.FRONTEND, label: 'Frontend' },
  { id: CATEGORIES.BACKEND, label: 'Backend' },
  { id: CATEGORIES.DATABASE_DEVOPS, label: 'DB & DevOps' },
  { id: CATEGORIES.AI_QA, label: 'AI & QA' },
] as const;

export const TECHNOLOGIES: TechItem[] = [
  // 7 CORE SKILLS
  { id: 'python', name: 'Python', icon: SiPython, color: '#3776AB', category: CATEGORIES.BACKEND, description: 'AI & Scripting', core: true, experience: '3 Yrs Exp' },
  { id: 'react', name: 'React', icon: SiReact, color: '#61DAFB', category: CATEGORIES.FRONTEND, description: 'Modern UI Library', core: true, experience: '3 Yrs Exp' },
  { id: 'vue', name: 'Vue.js', icon: SiVuedotjs, color: '#42B883', category: CATEGORIES.FRONTEND, description: 'Progressive Framework', core: true, experience: '2 Yrs Exp' },
  { id: 'laravel', name: 'Laravel', icon: SiLaravel, color: '#FF2D20', category: CATEGORIES.BACKEND, description: 'PHP Ecosystem', core: true, experience: '3 Yrs Exp' },
  { id: 'javascript', name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E', category: CATEGORIES.FRONTEND, description: 'Web Scripting', core: true, experience: '4 Yrs Exp' },
  { id: 'mysql', name: 'MySQL', icon: SiMysql, color: '#4479A1', category: CATEGORIES.DATABASE_DEVOPS, description: 'Relational DB', core: true, experience: '3 Yrs Exp' },
  { id: 'ml', name: 'Machine Learning', icon: BrainCircuit, color: '#8B5CF6', category: CATEGORIES.AI_QA, description: 'AI & Data Intelligence', core: true, experience: '2 Yrs Exp' },

  // AI & QA (Tambahan Sesuai Revisi)
  { id: 'ai', name: 'Artificial Intelligence', icon: Bot, color: '#6366F1', category: CATEGORIES.AI_QA, description: 'AI Engineering & Models', experience: '2 Yrs Exp' },
  { id: 'computer-vision', name: 'Computer Vision', icon: Eye, color: '#06B6D4', category: CATEGORIES.AI_QA, description: 'Image Processing & Vision', experience: '2 Yrs Exp' },
  { id: 'data-analyst', name: 'Data Analyst', icon: BarChart3, color: '#F59E0B', category: CATEGORIES.AI_QA, description: 'Data Analytics & Insights', experience: '2 Yrs Exp' },
  { id: 'data-mining', name: 'Data Mining', icon: DatabaseZap, color: '#10B981', category: CATEGORIES.AI_QA, description: 'Knowledge Discovery', experience: '2 Yrs Exp' },
  { id: 'qa', name: 'Quality Assurance', icon: ShieldCheck, color: '#2563EB', category: CATEGORIES.AI_QA, description: 'Testing & QA Automation', experience: '2 Yrs Exp' },

  // SUPPORTING STACK
  { id: 'nextjs', name: 'Next.js', icon: SiNextdotjs, color: '#000000', category: CATEGORIES.FRONTEND, description: 'Fullstack Framework', experience: '2 Yrs Exp' },
  { id: 'typescript', name: 'TypeScript', icon: SiTypescript, color: '#3178C6', category: CATEGORIES.FRONTEND, description: 'Typed JavaScript', experience: '2 Yrs Exp' },
  { id: 'tailwind', name: 'Tailwind CSS', icon: SiTailwindcss, color: '#38BDF8', category: CATEGORIES.FRONTEND, description: 'Utility-First CSS', experience: '3 Yrs Exp' },
  { id: 'springboot', name: 'Spring Boot', icon: SiSpringboot, color: '#6DB33F', category: CATEGORIES.BACKEND, description: 'Java Backend', experience: '1 Yr Exp' },
  { id: 'postgresql', name: 'PostgreSQL', icon: SiPostgresql, color: '#336791', category: CATEGORIES.DATABASE_DEVOPS, description: 'Advanced SQL DB', experience: '2 Yrs Exp' },
  { id: 'docker', name: 'Docker', icon: SiDocker, color: '#2496ED', category: CATEGORIES.DATABASE_DEVOPS, description: 'Containerization', experience: '2 Yrs Exp' },
  { id: 'git', name: 'Git', icon: SiGit, color: '#F05032', category: CATEGORIES.DATABASE_DEVOPS, description: 'Version Control', experience: '4 Yrs Exp' },
];
