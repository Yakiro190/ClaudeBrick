import { RepoItem } from '@/lib/types';

export const repos: RepoItem[] = [
  {
    id: 'repo-claude-ui-canvas',
    name: 'Claude UI Canvas',
    slug: 'claude-ui-canvas',
    summary: 'Turn rough UI prompts into structured React component briefs with token-aware constraints.',
    description:
      'Claude UI Canvas gives your agent a repeatable template for UI ideation. It outputs component goals, states, accessibility notes, and acceptance criteria instead of giant raw code dumps.',
    category: 'design',
    tags: [
      { id: 'ui', label: 'UI' },
      { id: 'react', label: 'React' },
      { id: 'briefs', label: 'Design briefs' },
      { id: 'token', label: 'Token aware' }
    ],
    githubUrl: 'https://github.com/search?q=claude-ui-canvas&type=repositories',
    status: 'Verified',
    maintenance: 'Fresh',
    complexity: 'Beginner',
    tokenImpact: {
      overhead: 'Low',
      efficiency: 'Excellent',
      summary: 'Keeps prompts structured and avoids long iterative design chats.',
      estimatedExtraTokens: '+2-5% per task'
    },
    installComplexity: '1 step',
    solves: 'Inconsistent design prompts that create bloated or mismatched UI outputs.',
    idealFor: ['Product designers using Claude for wireframe logic', 'Frontend teams with reusable component libraries'],
    avoidIf: ['You need pixel-perfect design exports', 'Your workflow is Figma-only with no code handoff'],
    compatibility: {
      claudeDesktop: true,
      claudeCode: true,
      claudeApi: true,
      mcpReady: false,
      notes: 'Works as prompt templates + markdown config pack.',
      confidence: 95
    },
    useCases: [
      {
        title: 'Design system scoping',
        description: 'Generate reusable component briefs before code generation.',
        signals: ['Need consistent variants', 'Need state coverage']
      },
      {
        title: 'Feature kickoff',
        description: 'Turn product requirements into interface blocks Claude can build.',
        signals: ['PM handoff unclear', 'Too many UI rewrites']
      }
    ],
    installMethods: [
      {
        id: 'copy-pack',
        name: 'Copy Prompt Pack',
        duration: '~2 min',
        steps: ['Download templates folder', 'Paste into your Claude workspace notes', 'Reference the pack name in your prompt'],
        requiresRestart: false
      },
      {
        id: 'repo-clone',
        name: 'Clone Repo',
        duration: '~4 min',
        steps: ['Clone into your tooling folder', 'Open examples/ui-brief.md', 'Customize system constraints'],
        requiresRestart: false
      }
    ],
    workflowExample: [
      'Describe the feature in one paragraph',
      'Run the Canvas brief template',
      'Review state matrix and accessibility notes',
      'Send resulting brief to coding agent'
    ],
    relatedRepoSlugs: ['component-brief-to-figma', 'nextjs-claude-starter', 'prompt-lint-lab'],
    popularity: 92,
    saves: 1841,
    lastUpdated: 'Updated 5 days ago',
    featured: true
  },
  {
    id: 'repo-component-brief-to-figma',
    name: 'Component Brief to Figma',
    slug: 'component-brief-to-figma',
    summary: 'Converts Claude output briefs into Figma-friendly JSON blocks and naming conventions.',
    description:
      'This add-on bridges Claude-generated component specs with design handoff. It maps component names, variants, tokens, and usage notes into a format design teams can quickly import.',
    category: 'design',
    tags: [
      { id: 'figma', label: 'Figma' },
      { id: 'handoff', label: 'Handoff' },
      { id: 'design-systems', label: 'Design system' }
    ],
    githubUrl: 'https://github.com/search?q=component-brief-to-figma&type=repositories',
    status: 'Community Pick',
    maintenance: 'Stable',
    complexity: 'Intermediate',
    tokenImpact: {
      overhead: 'Moderate',
      efficiency: 'Balanced',
      summary: 'Adds format conversion prompts but reduces back-and-forth between design and code.',
      estimatedExtraTokens: '+8-12% per task'
    },
    installComplexity: '2 steps',
    solves: 'Manual and inconsistent handoff from Claude UI drafts into design tooling.',
    idealFor: ['Teams using both Claude and Figma', 'Design ops workflows'],
    avoidIf: ['You do not use Figma libraries', 'You only need raw HTML output'],
    compatibility: {
      claudeDesktop: true,
      claudeCode: false,
      claudeApi: true,
      mcpReady: false,
      notes: 'Best used in chat + JSON export pipeline.',
      confidence: 84
    },
    useCases: [
      {
        title: 'Design-to-code alignment',
        description: 'Ensure naming patterns stay consistent across design and implementation.',
        signals: ['Variant naming drift', 'Handoff cleanup overhead']
      }
    ],
    installMethods: [
      {
        id: 'json-mapping',
        name: 'Install JSON Mappings',
        duration: '~6 min',
        steps: ['Copy mapping schema file', 'Set team naming prefixes', 'Run sample conversion prompt'],
        requiresRestart: false
      }
    ],
    workflowExample: [
      'Generate component brief in Claude UI Canvas',
      'Run conversion template from this repo',
      'Import JSON into your Figma script',
      'Review token mapping and publish'
    ],
    relatedRepoSlugs: ['claude-ui-canvas', 'nextjs-claude-starter'],
    popularity: 71,
    saves: 907,
    lastUpdated: 'Updated 1 month ago'
  },
  {
    id: 'repo-nextjs-claude-starter',
    name: 'Next.js Claude Starter',
    slug: 'nextjs-claude-starter',
    summary: 'Minimal Next.js shell with prompt workflows, guardrails, and shipping templates.',
    description:
      'A practical starter kit for teams using Claude to ship frontend features quickly. Includes prompt contracts, feature branch conventions, and component scaffolds.',
    category: 'frontend',
    tags: [
      { id: 'nextjs', label: 'Next.js' },
      { id: 'starter', label: 'Starter' },
      { id: 'frontend', label: 'Frontend' }
    ],
    githubUrl: 'https://github.com/search?q=nextjs-claude-starter&type=repositories',
    status: 'Verified',
    maintenance: 'Fresh',
    complexity: 'Beginner',
    tokenImpact: {
      overhead: 'Low',
      efficiency: 'Excellent',
      summary: 'Cuts repetitive setup prompts and keeps coding sessions short.',
      estimatedExtraTokens: '+3-6% per task'
    },
    installComplexity: '2 steps',
    solves: 'Slow project setup and inconsistent Claude coding conventions.',
    idealFor: ['Small teams spinning up product demos', 'Developers onboarding Claude into React workflow'],
    avoidIf: ['You already have strict internal scaffolding', 'You are not using React/Next.js'],
    compatibility: {
      claudeDesktop: true,
      claudeCode: true,
      claudeApi: true,
      mcpReady: true,
      notes: 'Works in Claude Code and Desktop. MCP optional for extensions.',
      confidence: 96
    },
    useCases: [
      {
        title: 'MVP sprint launch',
        description: 'Get a working frontend shell in one day.',
        signals: ['Need speed', 'Need predictable file structure']
      },
      {
        title: 'Prompt standardization',
        description: 'Enforce reusable prompt snippets for implementation tasks.',
        signals: ['Inconsistent outputs', 'Multiple contributors']
      }
    ],
    installMethods: [
      {
        id: 'template-use',
        name: 'Use as Template',
        duration: '~5 min',
        steps: ['Create new repo from template', 'Run npm install', 'Open /prompts folder and customize'],
        requiresRestart: false
      }
    ],
    workflowExample: [
      'Pick a feature scope',
      'Use starter prompt contract',
      'Generate components + route skeleton',
      'Run tests and ship preview'
    ],
    relatedRepoSlugs: ['code-review-sentinel', 'prompt-lint-lab', 'deploy-guard-claude'],
    popularity: 95,
    saves: 2362,
    lastUpdated: 'Updated 3 days ago',
    featured: true
  },
  {
    id: 'repo-code-review-sentinel',
    name: 'Code Review Sentinel',
    slug: 'code-review-sentinel',
    summary: 'Claude-friendly review checklist and diff triage prompts for PR quality control.',
    description:
      'Code Review Sentinel focuses Claude on architectural risk, accessibility, and maintainability rather than style nitpicks. It is lightweight and can run before every PR merge.',
    category: 'coding',
    tags: [
      { id: 'code-review', label: 'Code review' },
      { id: 'quality', label: 'Quality' },
      { id: 'pull-request', label: 'PR' }
    ],
    githubUrl: 'https://github.com/search?q=code-review-sentinel&type=repositories',
    status: 'Verified',
    maintenance: 'Stable',
    complexity: 'Intermediate',
    tokenImpact: {
      overhead: 'Moderate',
      efficiency: 'Balanced',
      summary: 'Adds review step but prevents long debug loops after merge.',
      estimatedExtraTokens: '+10-14% per PR'
    },
    installComplexity: '1 step',
    solves: 'Weak Claude-assisted reviews that miss structural issues.',
    idealFor: ['Fast-moving dev teams', 'Solo developers shipping frequently'],
    avoidIf: ['Your PR process is already heavily automated with equivalent checks'],
    compatibility: {
      claudeDesktop: true,
      claudeCode: true,
      claudeApi: true,
      mcpReady: false,
      notes: 'Prompt-first. Works in any Claude environment.',
      confidence: 91
    },
    useCases: [
      {
        title: 'Pre-merge sanity check',
        description: 'Run a focused review before opening PR.',
        signals: ['High bug escape rate', 'Inconsistent architecture']
      }
    ],
    installMethods: [
      {
        id: 'checklist-copy',
        name: 'Copy Review Checklist',
        duration: '~2 min',
        steps: ['Copy the sentinel checklist markdown', 'Paste into team PR template', 'Invoke Claude using the prompt block'],
        requiresRestart: false
      }
    ],
    workflowExample: [
      'Generate implementation with Claude',
      'Run Sentinel prompt over git diff',
      'Fix flagged issues',
      'Open PR with summary'
    ],
    relatedRepoSlugs: ['nextjs-claude-starter', 'prompt-lint-lab'],
    popularity: 87,
    saves: 1519,
    lastUpdated: 'Updated 2 weeks ago',
    featured: true
  },
  {
    id: 'repo-prompt-lint-lab',
    name: 'Prompt Lint Lab',
    slug: 'prompt-lint-lab',
    summary: 'Detects vague or expensive prompts and suggests tighter, lower-token alternatives.',
    description:
      'Prompt Lint Lab audits prompt text for redundancy, context bloat, and missing constraints. Great for teams that run Claude at scale and need predictable cost-to-quality tradeoffs.',
    category: 'productivity',
    tags: [
      { id: 'prompting', label: 'Prompting' },
      { id: 'lint', label: 'Linting' },
      { id: 'token-savings', label: 'Token savings' }
    ],
    githubUrl: 'https://github.com/search?q=prompt-lint-lab&type=repositories',
    status: 'Verified',
    maintenance: 'Fresh',
    complexity: 'Beginner',
    tokenImpact: {
      overhead: 'Low',
      efficiency: 'Excellent',
      summary: 'Designed specifically to reduce unnecessary tokens.',
      estimatedExtraTokens: '-12-25% net tokens'
    },
    installComplexity: '1 step',
    solves: 'Prompt sprawl that makes Claude sessions expensive and inconsistent.',
    idealFor: ['Teams with heavy daily Claude usage', 'Ops owners tracking token budgets'],
    avoidIf: ['Your prompts are already short and template-driven'],
    compatibility: {
      claudeDesktop: true,
      claudeCode: true,
      claudeApi: true,
      mcpReady: true,
      notes: 'CLI + prompt snippets. Easy to embed in existing workflow.',
      confidence: 94
    },
    useCases: [
      {
        title: 'Token audit',
        description: 'Review high-cost prompt chains and replace with optimized versions.',
        signals: ['Rising token spend', 'Long noisy outputs']
      }
    ],
    installMethods: [
      {
        id: 'npm-script',
        name: 'Add CLI Script',
        duration: '~3 min',
        steps: ['Install package', 'Add npm script prompt:lint', 'Run against /prompts folder'],
        requiresRestart: false
      }
    ],
    workflowExample: [
      'Collect prompts used this week',
      'Run Prompt Lint audit',
      'Apply high-impact reductions',
      'Track token spend after 7 days'
    ],
    relatedRepoSlugs: ['token-lean-summarizer', 'code-review-sentinel'],
    popularity: 89,
    saves: 1980,
    lastUpdated: 'Updated 6 days ago',
    featured: true
  },
  {
    id: 'repo-agent-research-pipeline',
    name: 'Agent Research Pipeline',
    slug: 'agent-research-pipeline',
    summary: 'Source-first research workflow with evidence tracking and concise synthesis output.',
    description:
      'A structured pipeline for multi-source research tasks. It forces citation capture, confidence scoring, and compressed summaries so Claude does not drift into unsupported claims.',
    category: 'research',
    tags: [
      { id: 'research', label: 'Research' },
      { id: 'citations', label: 'Citations' },
      { id: 'analysis', label: 'Analysis' }
    ],
    githubUrl: 'https://github.com/search?q=agent-research-pipeline&type=repositories',
    status: 'Verified',
    maintenance: 'Fresh',
    complexity: 'Intermediate',
    tokenImpact: {
      overhead: 'Moderate',
      efficiency: 'Balanced',
      summary: 'Slightly longer setup, but final outputs are shorter and more reliable.',
      estimatedExtraTokens: '+6-10% per report'
    },
    installComplexity: '2 steps',
    solves: 'Unstructured research that wastes tokens and misses source quality checks.',
    idealFor: ['Competitive analysis', 'Market research', 'Long-form brief creation'],
    avoidIf: ['You only need quick one-off factual lookups'],
    compatibility: {
      claudeDesktop: true,
      claudeCode: false,
      claudeApi: true,
      mcpReady: true,
      notes: 'Best with API workflows and file attachments.',
      confidence: 90
    },
    useCases: [
      {
        title: 'Competitor teardown',
        description: 'Gather claims, sources, and risk-adjusted takeaways.',
        signals: ['Need evidence links', 'Need confidence levels']
      },
      {
        title: 'Feature opportunity map',
        description: 'Pull patterns from docs, communities, and changelogs.',
        signals: ['Scattered input sources', 'Need concise synthesis']
      }
    ],
    installMethods: [
      {
        id: 'workspace-kit',
        name: 'Import Workspace Kit',
        duration: '~7 min',
        steps: ['Copy templates/research folder', 'Set default source scoring rubric', 'Run sample pipeline with 3 URLs'],
        requiresRestart: false
      }
    ],
    workflowExample: [
      'Define research question',
      'Collect top sources with metadata',
      'Run synthesis prompt with citation mode',
      'Export concise findings'
    ],
    relatedRepoSlugs: ['repo-insight-scraper', 'token-lean-summarizer', 'growth-brief-generator'],
    popularity: 84,
    saves: 1298,
    lastUpdated: 'Updated 4 days ago',
    featured: true
  },
  {
    id: 'repo-repo-insight-scraper',
    name: 'Repo Insight Scraper',
    slug: 'repo-insight-scraper',
    summary: 'Scrapes GitHub README patterns and summarizes real utility signals for Claude use.',
    description:
      'Repo Insight Scraper helps you evaluate repositories before adding them to your Claude stack. It scores maintenance signals, docs quality, and integration clarity.',
    category: 'data',
    tags: [
      { id: 'scraping', label: 'Scraping' },
      { id: 'github', label: 'GitHub' },
      { id: 'evaluation', label: 'Evaluation' }
    ],
    githubUrl: 'https://github.com/search?q=repo-insight-scraper&type=repositories',
    status: 'Community Pick',
    maintenance: 'Stable',
    complexity: 'Intermediate',
    tokenImpact: {
      overhead: 'Moderate',
      efficiency: 'Balanced',
      summary: 'Costs tokens upfront to avoid installing low-value repos later.',
      estimatedExtraTokens: '+9-13% during discovery'
    },
    installComplexity: '3+ steps',
    solves: 'Guesswork when picking repositories from crowded GitHub results.',
    idealFor: ['Teams curating internal tool catalogs', 'Power users evaluating many repos weekly'],
    avoidIf: ['You install very few repos and can review manually'],
    compatibility: {
      claudeDesktop: true,
      claudeCode: true,
      claudeApi: true,
      mcpReady: true,
      notes: 'Supports CSV and JSON export for Claude prompts.',
      confidence: 82
    },
    useCases: [
      {
        title: 'Repo triage',
        description: 'Rank candidate repos by practical fit, not star count alone.',
        signals: ['Large shortlist', 'Need clear ranking criteria']
      }
    ],
    installMethods: [
      {
        id: 'docker-run',
        name: 'Run via Docker',
        duration: '~12 min',
        steps: ['Pull container image', 'Set GitHub token env var', 'Run scan command with keyword set'],
        requiresRestart: false
      }
    ],
    workflowExample: [
      'Define keyword set (ex: memory, mcp, summarization)',
      'Scan target repos',
      'Sort by maintenance and Claude fit score',
      'Add top picks to stack'
    ],
    relatedRepoSlugs: ['agent-research-pipeline', 'prompt-lint-lab', 'data-cleanup-flows'],
    popularity: 76,
    saves: 843,
    lastUpdated: 'Updated 1 month ago'
  },
  {
    id: 'repo-context-memory-bricks',
    name: 'Context Memory Bricks',
    slug: 'context-memory-bricks',
    summary: 'Composable memory snippets and retrieval heuristics for long Claude workflows.',
    description:
      'Context Memory Bricks introduces lightweight memory blocks you can attach per task type. It prevents repeated context dumps and improves continuity across sessions.',
    category: 'memory',
    tags: [
      { id: 'memory', label: 'Memory' },
      { id: 'retrieval', label: 'Retrieval' },
      { id: 'workflow', label: 'Workflow' }
    ],
    githubUrl: 'https://github.com/search?q=context-memory-bricks&type=repositories',
    status: 'Verified',
    maintenance: 'Fresh',
    complexity: 'Advanced',
    tokenImpact: {
      overhead: 'Low',
      efficiency: 'Excellent',
      summary: 'Big reduction in repeated context over multi-day work.',
      estimatedExtraTokens: '-15-30% net tokens over long projects'
    },
    installComplexity: '3+ steps',
    solves: 'Repeatedly re-explaining context to Claude in every session.',
    idealFor: ['Multi-session feature development', 'Knowledge-heavy internal ops assistants'],
    avoidIf: ['You only run short single-turn tasks'],
    compatibility: {
      claudeDesktop: true,
      claudeCode: true,
      claudeApi: true,
      mcpReady: true,
      notes: 'Best with file-based memory index or vector store stubs.',
      confidence: 93
    },
    useCases: [
      {
        title: 'Ongoing product work',
        description: 'Persist project assumptions and decisions across sprints.',
        signals: ['Frequent restarts', 'Lost context in long threads']
      },
      {
        title: 'Support automation memory',
        description: 'Store troubleshooting patterns and retrieval shortcuts.',
        signals: ['Recurring issue categories', 'Need response consistency']
      }
    ],
    installMethods: [
      {
        id: 'memory-config',
        name: 'Configure Memory Profiles',
        duration: '~15 min',
        steps: ['Copy memory profile templates', 'Define retrieval keys by task type', 'Attach profile at workflow start'],
        requiresRestart: false
      }
    ],
    workflowExample: [
      'Select memory profile (frontend/research/support)',
      'Run retrieval summary at session start',
      'Complete task with short contextual prompts',
      'Save updated memory block'
    ],
    relatedRepoSlugs: ['token-lean-summarizer', 'automation-workbench', 'stack-observatory'],
    popularity: 90,
    saves: 1704,
    lastUpdated: 'Updated 9 days ago',
    featured: true
  },
  {
    id: 'repo-token-lean-summarizer',
    name: 'Token Lean Summarizer',
    slug: 'token-lean-summarizer',
    summary: 'Compression-focused summarization prompts tuned for Claude quality at lower token cost.',
    description:
      'This repo ships disciplined summarization frameworks to keep outputs concise without dropping key details. Useful across research, standups, and handoff docs.',
    category: 'content',
    tags: [
      { id: 'summarization', label: 'Summarization' },
      { id: 'token-efficiency', label: 'Token efficiency' },
      { id: 'writing', label: 'Writing' }
    ],
    githubUrl: 'https://github.com/search?q=token-lean-summarizer&type=repositories',
    status: 'Verified',
    maintenance: 'Fresh',
    complexity: 'Beginner',
    tokenImpact: {
      overhead: 'Low',
      efficiency: 'Excellent',
      summary: 'Net token reducer for verbose chats and reports.',
      estimatedExtraTokens: '-10-22% net tokens'
    },
    installComplexity: '1 step',
    solves: 'Overly long outputs that are expensive and hard to scan.',
    idealFor: ['Weekly updates', 'Research condensation', 'Client-ready summaries'],
    avoidIf: ['You need long narrative content with high detail'],
    compatibility: {
      claudeDesktop: true,
      claudeCode: true,
      claudeApi: true,
      mcpReady: false,
      notes: 'Prompt pack only; no tooling dependency.',
      confidence: 97
    },
    useCases: [
      {
        title: 'Executive recap mode',
        description: 'Produce concise decision-ready summaries from long threads.',
        signals: ['Long context windows', 'Busy stakeholders']
      }
    ],
    installMethods: [
      {
        id: 'pack-import',
        name: 'Import Summary Pack',
        duration: '~1 min',
        steps: ['Copy prompts/summarization.md', 'Add to your Claude snippets', 'Use mode: concise or layered'],
        requiresRestart: false
      }
    ],
    workflowExample: [
      'Paste raw notes or long transcript',
      'Run concise summarizer mode',
      'Request optional detail expansion only where needed',
      'Share final summary'
    ],
    relatedRepoSlugs: ['prompt-lint-lab', 'agent-research-pipeline', 'meeting-to-actions-agent'],
    popularity: 93,
    saves: 2487,
    lastUpdated: 'Updated yesterday',
    featured: true
  },
  {
    id: 'repo-automation-workbench',
    name: 'Automation Workbench',
    slug: 'automation-workbench',
    summary: 'Task queue templates and agent orchestration scripts for recurring Claude jobs.',
    description:
      'Automation Workbench helps you move from manual prompting to predictable recurring workflows. Includes daily queue templates, retries, and fail-safe fallbacks.',
    category: 'automation',
    tags: [
      { id: 'automation', label: 'Automation' },
      { id: 'orchestration', label: 'Orchestration' },
      { id: 'cron', label: 'Scheduled tasks' }
    ],
    githubUrl: 'https://github.com/search?q=automation-workbench&type=repositories',
    status: 'Verified',
    maintenance: 'Stable',
    complexity: 'Advanced',
    tokenImpact: {
      overhead: 'High',
      efficiency: 'Balanced',
      summary: 'Higher setup and control prompts, but large time savings for repeated work.',
      estimatedExtraTokens: '+14-20% during setup, lower later'
    },
    installComplexity: '3+ steps',
    solves: 'Manual repetitive Claude tasks that should be scheduled or triggered automatically.',
    idealFor: ['Ops automation', 'Growth reporting', 'Weekly research monitoring'],
    avoidIf: ['You only run ad-hoc one-time prompts'],
    compatibility: {
      claudeDesktop: false,
      claudeCode: true,
      claudeApi: true,
      mcpReady: true,
      notes: 'Needs scripting environment. Best for technical users.',
      confidence: 86
    },
    useCases: [
      {
        title: 'Daily standup digest',
        description: 'Generate recurring summaries and action items.',
        signals: ['Repeating cadence', 'Need consistent format']
      },
      {
        title: 'Automated monitoring',
        description: 'Track changelogs or docs and produce updates.',
        signals: ['Multiple watched sources', 'Need queue + retries']
      }
    ],
    installMethods: [
      {
        id: 'workflow-script',
        name: 'Install Workflow Scripts',
        duration: '~18 min',
        steps: ['Clone repo', 'Set .env variables', 'Enable schedule config and run smoke test'],
        requiresRestart: false
      }
    ],
    workflowExample: [
      'Create queue definition',
      'Assign agent prompt templates',
      'Set run schedule',
      'Receive digest output and exceptions'
    ],
    relatedRepoSlugs: ['mcp-browser-ops', 'context-memory-bricks', 'deploy-guard-claude'],
    popularity: 79,
    saves: 1012,
    lastUpdated: 'Updated 3 weeks ago'
  },
  {
    id: 'repo-mcp-browser-ops',
    name: 'MCP Browser Ops',
    slug: 'mcp-browser-ops',
    summary: 'MCP-ready browser control scripts for scraping, QA checks, and repetitive web tasks.',
    description:
      'MCP Browser Ops offers prebuilt action recipes for interacting with web apps through Claude-compatible tool servers. Useful for scraping, QA smoke runs, and form filling.',
    category: 'automation',
    tags: [
      { id: 'mcp', label: 'MCP' },
      { id: 'browser', label: 'Browser automation' },
      { id: 'qa', label: 'QA' }
    ],
    githubUrl: 'https://github.com/search?q=mcp-browser-ops&type=repositories',
    status: 'Community Pick',
    maintenance: 'Fresh',
    complexity: 'Advanced',
    tokenImpact: {
      overhead: 'Moderate',
      efficiency: 'Balanced',
      summary: 'Extra tokens for tool instructions, but less manual web work.',
      estimatedExtraTokens: '+8-16% per automated flow'
    },
    installComplexity: '3+ steps',
    solves: 'Manual browser actions and unreliable copy-paste web extraction.',
    idealFor: ['Web scraping tasks', 'Regression smoke tests', 'Ops teams with repetitive browser tasks'],
    avoidIf: ['You are not using MCP servers', 'You need only API-based data access'],
    compatibility: {
      claudeDesktop: false,
      claudeCode: true,
      claudeApi: true,
      mcpReady: true,
      notes: 'Requires MCP server support and browser runtime.',
      confidence: 80
    },
    useCases: [
      {
        title: 'Automated scraping pass',
        description: 'Extract structured data from dashboard pages.',
        signals: ['No stable API', 'Repeated data collection']
      }
    ],
    installMethods: [
      {
        id: 'mcp-setup',
        name: 'Configure MCP Server',
        duration: '~20 min',
        steps: ['Install MCP server package', 'Register browser tool endpoint', 'Run verify command in Claude workflow'],
        requiresRestart: true
      }
    ],
    workflowExample: [
      'Connect MCP browser server',
      'Define action recipe',
      'Run extraction with safeguards',
      'Save output for analysis'
    ],
    relatedRepoSlugs: ['automation-workbench', 'repo-insight-scraper', 'data-cleanup-flows'],
    popularity: 74,
    saves: 890,
    lastUpdated: 'Updated 8 days ago'
  },
  {
    id: 'repo-meeting-to-actions-agent',
    name: 'Meeting to Actions Agent',
    slug: 'meeting-to-actions-agent',
    summary: 'Converts transcripts into clean decisions, owners, and follow-up action lists.',
    description:
      'This repo brings structure to meeting notes using concise extraction prompts. It focuses on ownership clarity and avoids long narrative recaps.',
    category: 'productivity',
    tags: [
      { id: 'meetings', label: 'Meetings' },
      { id: 'actions', label: 'Action items' },
      { id: 'ops', label: 'Ops' }
    ],
    githubUrl: 'https://github.com/search?q=meeting-to-actions-agent&type=repositories',
    status: 'Verified',
    maintenance: 'Stable',
    complexity: 'Beginner',
    tokenImpact: {
      overhead: 'Low',
      efficiency: 'Excellent',
      summary: 'Small prompt overhead with high productivity payoff.',
      estimatedExtraTokens: '+4-7% per meeting'
    },
    installComplexity: '1 step',
    solves: 'Messy meeting notes with no clear owners and next steps.',
    idealFor: ['Remote teams', 'Product ops', 'Startup founders'],
    avoidIf: ['You already have structured meeting automation in place'],
    compatibility: {
      claudeDesktop: true,
      claudeCode: true,
      claudeApi: true,
      mcpReady: false,
      notes: 'Works with raw transcript input in any Claude client.',
      confidence: 95
    },
    useCases: [
      {
        title: 'Weekly planning sync',
        description: 'Convert transcript into owner-by-owner action list.',
        signals: ['Action items slipping', 'Too much meeting noise']
      }
    ],
    installMethods: [
      {
        id: 'snippet-install',
        name: 'Install Prompt Snippets',
        duration: '~1 min',
        steps: ['Copy prompt snippet', 'Set default output format', 'Paste transcript and run'],
        requiresRestart: false
      }
    ],
    workflowExample: [
      'Paste transcript',
      'Generate decisions + action table',
      'Confirm owner and deadline fields',
      'Share in team channel'
    ],
    relatedRepoSlugs: ['token-lean-summarizer', 'growth-brief-generator', 'automation-workbench'],
    popularity: 88,
    saves: 1638,
    lastUpdated: 'Updated 10 days ago'
  },
  {
    id: 'repo-growth-brief-generator',
    name: 'Growth Brief Generator',
    slug: 'growth-brief-generator',
    summary: 'Creates channel-specific growth briefs from product goals and research inputs.',
    description:
      'A practical growth pack that helps Claude produce actionable briefs for SEO, lifecycle, paid channels, and launch plans. Keeps output concise and execution-focused.',
    category: 'growth',
    tags: [
      { id: 'growth', label: 'Growth' },
      { id: 'briefs', label: 'Briefs' },
      { id: 'marketing', label: 'Marketing' }
    ],
    githubUrl: 'https://github.com/search?q=growth-brief-generator&type=repositories',
    status: 'Verified',
    maintenance: 'Stable',
    complexity: 'Intermediate',
    tokenImpact: {
      overhead: 'Moderate',
      efficiency: 'Balanced',
      summary: 'Adds structure prompts but avoids meandering marketing drafts.',
      estimatedExtraTokens: '+7-11% per brief'
    },
    installComplexity: '2 steps',
    solves: 'Generic growth plans that are not tailored to channel or stage.',
    idealFor: ['Seed to Series B startups', 'Product marketers and growth PMs'],
    avoidIf: ['You only need informal brainstorms'],
    compatibility: {
      claudeDesktop: true,
      claudeCode: false,
      claudeApi: true,
      mcpReady: false,
      notes: 'Prompt framework with templates per channel.',
      confidence: 89
    },
    useCases: [
      {
        title: 'Feature launch brief',
        description: 'Create launch narrative, channel plan, and KPI assumptions.',
        signals: ['Need speed', 'Need cross-functional alignment']
      }
    ],
    installMethods: [
      {
        id: 'template-sync',
        name: 'Sync Brief Templates',
        duration: '~4 min',
        steps: ['Copy templates folder', 'Set company context file', 'Run first brief by channel'],
        requiresRestart: false
      }
    ],
    workflowExample: [
      'Define launch goal',
      'Add audience and constraints',
      'Generate channel briefs',
      'Pick one for execution sprint'
    ],
    relatedRepoSlugs: ['agent-research-pipeline', 'token-lean-summarizer', 'meeting-to-actions-agent'],
    popularity: 82,
    saves: 1265,
    lastUpdated: 'Updated 2 weeks ago'
  },
  {
    id: 'repo-deploy-guard-claude',
    name: 'Deploy Guard Claude',
    slug: 'deploy-guard-claude',
    summary: 'Pre-deploy checklist and rollout prompts to catch risky launches early.',
    description:
      'Deploy Guard Claude adds a simple safety net before release. It validates rollback notes, environment assumptions, monitoring checks, and launch communications.',
    category: 'deploy',
    tags: [
      { id: 'deployment', label: 'Deployment' },
      { id: 'ops', label: 'Ops' },
      { id: 'checklist', label: 'Checklist' }
    ],
    githubUrl: 'https://github.com/search?q=deploy-guard-claude&type=repositories',
    status: 'Verified',
    maintenance: 'Fresh',
    complexity: 'Intermediate',
    tokenImpact: {
      overhead: 'Low',
      efficiency: 'Excellent',
      summary: 'Minimal overhead and saves expensive rollback firefights.',
      estimatedExtraTokens: '+3-5% per deploy'
    },
    installComplexity: '1 step',
    solves: 'Rushed deployments without a clear risk checklist.',
    idealFor: ['Teams deploying weekly or daily', 'Founders without dedicated release managers'],
    avoidIf: ['You already have mature release governance'],
    compatibility: {
      claudeDesktop: true,
      claudeCode: true,
      claudeApi: true,
      mcpReady: false,
      notes: 'Drop-in checklist prompts for release workflows.',
      confidence: 92
    },
    useCases: [
      {
        title: 'Release readiness',
        description: 'Run a final structured deployment review before ship.',
        signals: ['High incident rate', 'No rollback checklist']
      }
    ],
    installMethods: [
      {
        id: 'checklist-preset',
        name: 'Install Deploy Preset',
        duration: '~2 min',
        steps: ['Copy release checklist prompt', 'Set environment names', 'Run dry run before next deploy'],
        requiresRestart: false
      }
    ],
    workflowExample: [
      'Summarize release scope',
      'Run deploy guard prompt',
      'Resolve highlighted gaps',
      'Ship with monitoring notes'
    ],
    relatedRepoSlugs: ['nextjs-claude-starter', 'automation-workbench', 'code-review-sentinel'],
    popularity: 86,
    saves: 1490,
    lastUpdated: 'Updated 4 days ago',
    featured: true
  },
  {
    id: 'repo-data-cleanup-flows',
    name: 'Data Cleanup Flows',
    slug: 'data-cleanup-flows',
    summary: 'Template-driven cleanup and normalization routines for messy exports before Claude analysis.',
    description:
      'Data Cleanup Flows helps standardize CSV/JSON files before analysis. It catches duplicates, empty values, and inconsistent labels so Claude reasoning stays reliable.',
    category: 'data',
    tags: [
      { id: 'data', label: 'Data' },
      { id: 'normalization', label: 'Normalization' },
      { id: 'csv', label: 'CSV' }
    ],
    githubUrl: 'https://github.com/search?q=data-cleanup-flows&type=repositories',
    status: 'Community Pick',
    maintenance: 'Stable',
    complexity: 'Intermediate',
    tokenImpact: {
      overhead: 'Moderate',
      efficiency: 'Balanced',
      summary: 'Cleanup prompts cost extra upfront, then reduce repeated correction loops.',
      estimatedExtraTokens: '+7-9% during prep'
    },
    installComplexity: '2 steps',
    solves: 'Low-quality input data that causes bad Claude outputs.',
    idealFor: ['Analysts using scraped exports', 'Ops teams merging multiple sources'],
    avoidIf: ['You already have clean structured datasets'],
    compatibility: {
      claudeDesktop: true,
      claudeCode: true,
      claudeApi: true,
      mcpReady: true,
      notes: 'Works with scripts or prompt-only mode.',
      confidence: 85
    },
    useCases: [
      {
        title: 'Pre-analysis sanitization',
        description: 'Prepare reliable datasets for Claude insights.',
        signals: ['Messy spreadsheets', 'Conflicting labels']
      }
    ],
    installMethods: [
      {
        id: 'pipeline-copy',
        name: 'Copy Cleanup Pipeline',
        duration: '~6 min',
        steps: ['Clone templates', 'Choose input schema profile', 'Run cleanup command on sample file'],
        requiresRestart: false
      }
    ],
    workflowExample: [
      'Import raw export',
      'Select cleanup profile',
      'Run normalization pass',
      'Feed cleaned dataset into analysis prompt'
    ],
    relatedRepoSlugs: ['repo-insight-scraper', 'agent-research-pipeline', 'stack-observatory'],
    popularity: 77,
    saves: 958,
    lastUpdated: 'Updated 3 weeks ago'
  },
  {
    id: 'repo-stack-observatory',
    name: 'Stack Observatory',
    slug: 'stack-observatory',
    summary: 'Tracks your Claude stack usage, overlap, and token spend hints to reduce tool bloat.',
    description:
      'Stack Observatory gives visibility into what repos are actually used, which tools overlap, and where token costs are likely wasted. Great for pruning bloated stacks.',
    category: 'productivity',
    tags: [
      { id: 'observability', label: 'Observability' },
      { id: 'stack', label: 'Stack management' },
      { id: 'token', label: 'Token tracking' }
    ],
    githubUrl: 'https://github.com/search?q=stack-observatory&type=repositories',
    status: 'Community Pick',
    maintenance: 'Needs review',
    complexity: 'Advanced',
    tokenImpact: {
      overhead: 'Low',
      efficiency: 'Balanced',
      summary: 'Lightweight monitoring prompts that highlight waste quickly.',
      estimatedExtraTokens: '+4-6% per weekly audit'
    },
    installComplexity: '3+ steps',
    solves: 'No visibility into whether installed tools are helping or wasting tokens.',
    idealFor: ['Teams managing 10+ Claude tools', 'Ops owners reducing stack sprawl'],
    avoidIf: ['You have a very small stack with obvious usage patterns'],
    compatibility: {
      claudeDesktop: false,
      claudeCode: true,
      claudeApi: true,
      mcpReady: true,
      notes: 'Needs usage logs or manual input snapshots.',
      confidence: 73
    },
    useCases: [
      {
        title: 'Quarterly stack cleanup',
        description: 'Identify overlapping repos and retire low-impact tools.',
        signals: ['Too many installed tools', 'Growing token spend']
      }
    ],
    installMethods: [
      {
        id: 'audit-setup',
        name: 'Set Up Audit Config',
        duration: '~14 min',
        steps: ['Clone repo', 'Map installed tools list', 'Run first usage overlap audit'],
        requiresRestart: false
      }
    ],
    workflowExample: [
      'Import current stack inventory',
      'Score overlap by function',
      'Review token spend hints',
      'Retire low-value tools'
    ],
    relatedRepoSlugs: ['prompt-lint-lab', 'context-memory-bricks', 'data-cleanup-flows'],
    popularity: 66,
    saves: 612,
    lastUpdated: 'Updated 2 months ago'
  },
  {
    id: 'repo-content-ops-kit',
    name: 'Content Ops Kit',
    slug: 'content-ops-kit',
    summary: 'Editorial workflow kit for Claude-powered drafts, revisions, and channel adaptation.',
    description:
      'Content Ops Kit standardizes how Claude generates, edits, and repurposes content across blog, social, docs, and lifecycle channels.',
    category: 'content',
    tags: [
      { id: 'content', label: 'Content' },
      { id: 'editing', label: 'Editing' },
      { id: 'repurposing', label: 'Repurposing' }
    ],
    githubUrl: 'https://github.com/search?q=content-ops-kit&type=repositories',
    status: 'Verified',
    maintenance: 'Stable',
    complexity: 'Intermediate',
    tokenImpact: {
      overhead: 'Moderate',
      efficiency: 'Balanced',
      summary: 'Moderate overhead, but strong reduction in revision churn.',
      estimatedExtraTokens: '+8-12% per campaign'
    },
    installComplexity: '2 steps',
    solves: 'Inconsistent tone and fragmented content workflows across channels.',
    idealFor: ['Small marketing teams', 'Founders running content solo'],
    avoidIf: ['You do not produce recurring content'],
    compatibility: {
      claudeDesktop: true,
      claudeCode: false,
      claudeApi: true,
      mcpReady: false,
      notes: 'Prompt templates + editorial checklists.',
      confidence: 88
    },
    useCases: [
      {
        title: 'Campaign repurposing',
        description: 'Turn one core piece into multiple channel outputs.',
        signals: ['Need content velocity', 'Need consistent voice']
      }
    ],
    installMethods: [
      {
        id: 'editorial-kit',
        name: 'Install Editorial Kit',
        duration: '~5 min',
        steps: ['Copy editorial templates', 'Set brand voice file', 'Run first repurposing flow'],
        requiresRestart: false
      }
    ],
    workflowExample: [
      'Draft source article',
      'Run channel adaptation prompts',
      'Apply tone QA checklist',
      'Publish package'
    ],
    relatedRepoSlugs: ['token-lean-summarizer', 'growth-brief-generator', 'meeting-to-actions-agent'],
    popularity: 81,
    saves: 1146,
    lastUpdated: 'Updated 2 weeks ago'
  },
  {
    id: 'repo-research-qa-checker',
    name: 'Research QA Checker',
    slug: 'research-qa-checker',
    summary: 'Fast QA layer for Claude research outputs with claim and source consistency checks.',
    description:
      'This repo catches unsupported claims, stale sources, and missing confidence qualifiers in Claude-generated research.',
    category: 'research',
    tags: [
      { id: 'research-qa', label: 'Research QA' },
      { id: 'fact-check', label: 'Fact check' },
      { id: 'sources', label: 'Sources' }
    ],
    githubUrl: 'https://github.com/search?q=research-qa-checker&type=repositories',
    status: 'Community Pick',
    maintenance: 'Fresh',
    complexity: 'Beginner',
    tokenImpact: {
      overhead: 'Low',
      efficiency: 'Excellent',
      summary: 'Small QA pass that prevents expensive downstream revisions.',
      estimatedExtraTokens: '+4-6% per report'
    },
    installComplexity: '1 step',
    solves: 'Research outputs with weak verification and confidence labeling.',
    idealFor: ['Analysts', 'Product marketers', 'Founders preparing external narratives'],
    avoidIf: ['You only do lightweight internal notes'],
    compatibility: {
      claudeDesktop: true,
      claudeCode: true,
      claudeApi: true,
      mcpReady: false,
      notes: 'Prompt wrapper around existing research flow.',
      confidence: 87
    },
    useCases: [
      {
        title: 'Pre-publish fact guard',
        description: 'Run consistency checks before sharing findings.',
        signals: ['External audience', 'Need source confidence']
      }
    ],
    installMethods: [
      {
        id: 'qa-prompt-add',
        name: 'Add QA Prompt Layer',
        duration: '~2 min',
        steps: ['Copy QA prompt', 'Attach to end of research workflow', 'Review flagged claims'],
        requiresRestart: false
      }
    ],
    workflowExample: [
      'Generate research draft',
      'Run QA checker',
      'Resolve flagged claims',
      'Export final brief'
    ],
    relatedRepoSlugs: ['agent-research-pipeline', 'token-lean-summarizer', 'growth-brief-generator'],
    popularity: 78,
    saves: 980,
    lastUpdated: 'Updated 11 days ago'
  }
];

export const repoBySlug = new Map(repos.map((repo) => [repo.slug, repo]));

export function getRepoBySlug(slug: string): RepoItem | undefined {
  return repoBySlug.get(slug);
}

export const featuredRepos = repos.filter((repo) => repo.featured);
