import { FeaturedList } from '@/lib/types';

export const featuredLists: FeaturedList[] = [
  {
    id: 'lean-starter-stack',
    title: 'Lean Starter Stack',
    description: 'For first-time Claude builders who want quick value with minimal setup.',
    repoSlugs: ['nextjs-claude-starter', 'prompt-lint-lab', 'token-lean-summarizer', 'deploy-guard-claude']
  },
  {
    id: 'research-and-content-engine',
    title: 'Research + Content Engine',
    description: 'Find sources fast, verify claims, and publish concise outputs.',
    repoSlugs: ['agent-research-pipeline', 'research-qa-checker', 'token-lean-summarizer', 'content-ops-kit']
  },
  {
    id: 'automation-heavy-stack',
    title: 'Automation Heavy',
    description: 'For teams running frequent, repeatable Claude workflows.',
    repoSlugs: ['automation-workbench', 'mcp-browser-ops', 'context-memory-bricks', 'stack-observatory']
  }
];
