export type CategoryKey =
  | 'design'
  | 'frontend'
  | 'research'
  | 'memory'
  | 'coding'
  | 'automation'
  | 'content'
  | 'growth'
  | 'productivity'
  | 'deploy'
  | 'data';

export type ComplexityLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export type TokenEfficiencyLabel = 'Excellent' | 'Balanced' | 'Heavy';

export type TokenOverheadLabel = 'Low' | 'Moderate' | 'High';

export type VerificationStatus = 'Verified' | 'Community Pick';

export type MaintenanceStatus = 'Fresh' | 'Stable' | 'Needs review';

export interface Category {
  id: CategoryKey;
  name: string;
  description: string;
  icon: string;
  color: string;
}

export interface Tag {
  id: string;
  label: string;
}

export interface CompatibilityProfile {
  claudeDesktop: boolean;
  claudeCode: boolean;
  claudeApi: boolean;
  mcpReady: boolean;
  notes: string;
  confidence: number;
}

export interface InstallMethod {
  id: string;
  name: string;
  duration: string;
  steps: string[];
  requiresRestart: boolean;
}

export interface TokenImpact {
  overhead: TokenOverheadLabel;
  efficiency: TokenEfficiencyLabel;
  summary: string;
  estimatedExtraTokens: string;
}

export interface UseCase {
  title: string;
  description: string;
  signals: string[];
}

export interface RepoItem {
  id: string;
  name: string;
  slug: string;
  summary: string;
  description: string;
  category: CategoryKey;
  tags: Tag[];
  githubUrl: string;
  status: VerificationStatus;
  maintenance: MaintenanceStatus;
  complexity: ComplexityLevel;
  tokenImpact: TokenImpact;
  installComplexity: '1 step' | '2 steps' | '3+ steps';
  solves: string;
  idealFor: string[];
  avoidIf: string[];
  compatibility: CompatibilityProfile;
  useCases: UseCase[];
  installMethods: InstallMethod[];
  workflowExample: string[];
  relatedRepoSlugs: string[];
  popularity: number;
  saves: number;
  lastUpdated: string;
  featured?: boolean;
}

export interface StackItem {
  repoId: string;
  addedAt: string;
  installStatus: 'Queued' | 'Installed';
}

export interface Collection {
  id: string;
  name: string;
  purpose: string;
  items: StackItem[];
}

export interface FeaturedList {
  id: string;
  title: string;
  description: string;
  repoSlugs: string[];
}
