import { forwardRef } from 'react';
import { Search, RotateCcw, Keyboard, Shuffle } from 'lucide-react';
import type { Tier, Difficulty, FilterState } from '../data/types';

interface HeaderProps {
  totalProblems: number;
  completedCount: number;
  filters: FilterState;
  onSearchChange: (search: string) => void;
  onToggleTier: (tier: Tier) => void;
  onToggleDifficulty: (difficulty: Difficulty) => void;
  onStatusChange: (status: FilterState['status']) => void;
  onReset: () => void;
  onRandomProblem: () => void;
  onShowHelp: () => void;
}

const TIERS: { tier: Tier; label: string }[] = [
  { tier: 'S', label: 'S' },
  { tier: 'A', label: 'A' },
  { tier: 'B', label: 'B' },
  { tier: 'C', label: 'C' },
  { tier: 'X', label: 'X' },
];

const DIFFICULTIES: { difficulty: Difficulty; label: string }[] = [
  { difficulty: 'Easy', label: 'Easy' },
  { difficulty: 'Medium', label: 'Med' },
  { difficulty: 'Hard', label: 'Hard' },
];

const STATUSES: { status: FilterState['status']; label: string }[] = [
  { status: 'all', label: 'All' },
  { status: 'unsolved', label: 'Unsolved' },
  { status: 'completed', label: 'Done' },
];

const tierColors: Record<Tier, string> = {
  S: 'bg-tier-s/20 text-tier-s border-tier-s',
  A: 'bg-tier-a/20 text-tier-a border-tier-a',
  B: 'bg-tier-b/20 text-tier-b border-tier-b',
  C: 'bg-tier-c/20 text-tier-c border-tier-c',
  X: 'bg-tier-x/20 text-tier-x border-tier-x',
};

const difficultyColors: Record<Difficulty, string> = {
  Easy: 'bg-easy-bg text-easy-fg border-easy-fg/30',
  Medium: 'bg-med-bg text-med-fg border-med-fg/30',
  Hard: 'bg-hard-bg text-hard-fg border-hard-fg/30',
};

export const Header = forwardRef<HTMLInputElement, HeaderProps>(function Header(
  {
    totalProblems,
    completedCount,
    filters,
    onSearchChange,
    onToggleTier,
    onToggleDifficulty,
    onStatusChange,
    onReset,
    onRandomProblem,
    onShowHelp,
  },
  searchRef
) {
  const progress = totalProblems > 0 ? (completedCount / totalProblems) * 100 : 0;

  return (
    <header className="sticky top-0 z-50 bg-bg-primary border-b border-border">
      {/* Top row: Title, progress, actions */}
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-semibold text-text-primary">DSA Prep Checklist</h1>
          <div className="hidden sm:flex items-center gap-2 text-sm text-text-secondary">
            <span>{completedCount}</span>
            <span className="text-text-muted">/</span>
            <span>{totalProblems}</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onShowHelp}
            className="p-2 rounded-md text-text-secondary hover:text-accent hover:bg-bg-tertiary transition-colors"
            title="Keyboard shortcuts (?)"
          >
            <Keyboard className="w-4 h-4" />
          </button>
          <button
            onClick={onReset}
            className="p-2 rounded-md text-text-secondary hover:text-accent hover:bg-bg-tertiary transition-colors"
            title="Reset progress"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Progress bar */}
      <div className="h-1 bg-bg-secondary">
        <div
          className="h-full bg-accent transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Filter row */}
      <div className="flex flex-wrap items-center gap-3 px-4 py-3 border-t border-border-subtle">
        {/* Search */}
        <div className="relative flex-1 min-w-[200px] max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
          <input
            ref={searchRef}
            type="text"
            placeholder="Search problems... (/)"
            value={filters.search}
            onChange={e => onSearchChange(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-bg-secondary border border-border rounded-md text-sm text-text-primary placeholder:text-text-muted focus:border-accent"
          />
        </div>

        {/* Tier toggles */}
        <div className="flex items-center gap-1">
          {TIERS.map(({ tier, label }) => {
            const isActive = filters.tiers.length === 1 && filters.tiers[0] === tier;
            return (
              <button
                key={tier}
                onClick={() => onToggleTier(tier)}
                className={`px-2 py-1 text-xs font-medium rounded border transition-colors ${
                  isActive
                    ? tierColors[tier]
                    : 'bg-transparent text-text-muted border-border hover:text-text-primary hover:border-text-muted'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Difficulty toggles */}
        <div className="flex items-center gap-1">
          {DIFFICULTIES.map(({ difficulty, label }) => {
            const isActive = filters.difficulties.length === 1 && filters.difficulties[0] === difficulty;
            return (
              <button
                key={difficulty}
                onClick={() => onToggleDifficulty(difficulty)}
                className={`px-2 py-1 text-xs font-medium rounded border transition-colors ${
                  isActive
                    ? difficultyColors[difficulty]
                    : 'bg-transparent text-text-muted border-border hover:text-text-primary hover:border-text-muted'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Status toggles */}
        <div className="flex items-center gap-1">
          {STATUSES.map(({ status, label }) => {
            const isActive = filters.status === status;
            return (
              <button
                key={status}
                onClick={() => onStatusChange(status)}
                className={`px-2 py-1 text-xs font-medium rounded border transition-colors ${
                  isActive
                    ? 'bg-accent/20 text-accent border-accent'
                    : 'bg-transparent text-text-muted border-border hover:border-border'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Random problem */}
        <button
          onClick={onRandomProblem}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-accent bg-accent/10 border border-accent/30 rounded-md hover:bg-accent/20 transition-colors"
        >
          <Shuffle className="w-3.5 h-3.5" />
          Random
        </button>
      </div>
    </header>
  );
});
