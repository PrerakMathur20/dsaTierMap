export type Tier = 'S' | 'A' | 'B' | 'C' | 'X';
export type Difficulty = 'Easy' | 'Medium' | 'Hard';
export type ApproachName = 'Brute Force' | 'Optimized' | 'Best';
export type Language = 'Python' | 'C++' | 'Java';

export interface Example {
  input: string;
  output: string;
  explanation?: string;
}

export interface Approach {
  name: ApproachName;
  summary: string;
  timeComplexity: string;
  spaceComplexity: string;
  whenToUse?: string;
}

export interface Solution {
  approach: 'Brute Force' | 'Optimized' | 'Best';
  language: Language;
  code: string;
  explanation: string;
}

export interface DryRunStep {
  step: number;
  description: string;
  state: Record<string, string>;
}

export interface ProblemContent {
  statement: string;
  examples: Example[];
  constraints: string[];
  hints: string[];
  approaches: Approach[];
  solutions: Solution[];
  dryRun: DryRunStep[];
}

export interface Problem {
  id: number;
  tier: Tier;
  section: string;
  name: string;
  url: string;
  difficulty: Difficulty;
  topics: string[];
  videoUrl: string | null;
  content?: ProblemContent;
}

export interface CompletionState {
  completed: number[];
  version: number;
}

export interface FilterState {
  search: string;
  tiers: Tier[];
  difficulties: Difficulty[];
  status: 'all' | 'unsolved' | 'completed';
}
