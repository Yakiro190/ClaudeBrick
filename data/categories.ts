import { Category } from '@/lib/types';

export const categories: Category[] = [
  {
    id: 'design',
    name: 'Design',
    description: 'UI/UX prompts, component generation, and creative workflows for Claude.',
    icon: '🎨',
    color: 'from-fuchsia-500/20 to-pink-500/20'
  },
  {
    id: 'frontend',
    name: 'Frontend',
    description: 'Next.js, React, and UI toolkits tuned for Claude-assisted implementation.',
    icon: '🧱',
    color: 'from-indigo-500/20 to-blue-500/20'
  },
  {
    id: 'research',
    name: 'Research',
    description: 'Web research, source gathering, and synthesis-focused agent toolsets.',
    icon: '🔎',
    color: 'from-emerald-500/20 to-teal-500/20'
  },
  {
    id: 'memory',
    name: 'Memory',
    description: 'Long-running context and retrieval tools to reduce repeated prompting.',
    icon: '🧠',
    color: 'from-cyan-500/20 to-sky-500/20'
  },
  {
    id: 'coding',
    name: 'Coding',
    description: 'Code generation, review, refactor, and debugging accelerators.',
    icon: '💻',
    color: 'from-violet-500/20 to-purple-500/20'
  },
  {
    id: 'automation',
    name: 'Automation',
    description: 'Task orchestration, cron agents, and browser automation packs.',
    icon: '⚙️',
    color: 'from-amber-500/20 to-orange-500/20'
  },
  {
    id: 'content',
    name: 'Content',
    description: 'Editing, briefs, social drafts, and long-form content systems.',
    icon: '✍️',
    color: 'from-rose-500/20 to-red-500/20'
  },
  {
    id: 'growth',
    name: 'Growth',
    description: 'SEO, lifecycle, and go-to-market repo packs for growth teams.',
    icon: '📈',
    color: 'from-lime-500/20 to-green-500/20'
  },
  {
    id: 'productivity',
    name: 'Productivity',
    description: 'Personal workflow tools and operations copilots.',
    icon: '🗂️',
    color: 'from-slate-500/20 to-zinc-500/20'
  },
  {
    id: 'deploy',
    name: 'Deploy',
    description: 'Deployment helper repos and infra checklists for Claude workflows.',
    icon: '🚀',
    color: 'from-blue-500/20 to-cyan-500/20'
  },
  {
    id: 'data',
    name: 'Data',
    description: 'Data extraction, transforms, and analytics-friendly agent utilities.',
    icon: '🧮',
    color: 'from-emerald-500/20 to-lime-500/20'
  }
];

export const categoryLookup = new Map(categories.map((category) => [category.id, category]));
