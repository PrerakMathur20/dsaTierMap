import { BookOpen, Target, Zap, Trophy } from 'lucide-react';
import type { Problem, Tier } from '../data/types';

interface WelcomePanelProps {
  totalProblems: number;
  completedCount: number;
  problems: Problem[];
  completed: Set<number>;
}

const tierColors: Record<Tier, string> = {
  S: 'text-tier-s',
  A: 'text-tier-a',
  B: 'text-tier-b',
  C: 'text-tier-c',
  X: 'text-tier-x',
};

const tierDescriptions: Record<Tier, string> = {
  S: "Google's most frequent",
  A: 'Very frequent',
  B: 'Frequent',
  C: 'Occasional',
  X: 'Nutanix & Custom',
};

export function WelcomePanel({
  totalProblems,
  completedCount,
  problems,
  completed,
}: WelcomePanelProps) {
  // Calculate tier breakdown
  const tierStats: Record<Tier, { total: number; completed: number }> = {
    S: { total: 0, completed: 0 },
    A: { total: 0, completed: 0 },
    B: { total: 0, completed: 0 },
    C: { total: 0, completed: 0 },
    X: { total: 0, completed: 0 },
  };

  for (const problem of problems) {
    tierStats[problem.tier].total++;
    if (completed.has(problem.id)) {
      tierStats[problem.tier].completed++;
    }
  }

  const progress = totalProblems > 0 ? Math.round((completedCount / totalProblems) * 100) : 0;

  return (
    <div className="h-full flex items-center justify-center p-8">
      <div className="max-w-md space-y-8">
        {/* Welcome message */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-accent/20 rounded-2xl mb-2">
            <BookOpen className="w-8 h-8 text-accent" />
          </div>
          <h2 className="text-2xl font-semibold text-text-primary">DSA Prep Checklist</h2>
          <p className="text-text-secondary">
            Select a problem from the left to view details, hints, and solutions.
          </p>
        </div>

        {/* Overall progress */}
        <div className="bg-bg-secondary border border-border rounded-lg p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-text-primary">Overall Progress</span>
            <span className="text-sm text-text-secondary">
              {completedCount} / {totalProblems}
            </span>
          </div>
          <div className="h-2 bg-bg-tertiary rounded-full overflow-hidden">
            <div
              className="h-full bg-accent transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="text-center text-2xl font-bold text-text-primary">{progress}%</div>
        </div>

        {/* Tier breakdown */}
        <div className="space-y-3">
          <h3 className="text-sm font-medium text-text-primary">Progress by Tier</h3>
          <div className="grid gap-2">
            {(['S', 'A', 'B', 'C', 'X'] as Tier[]).map(tier => {
              const stats = tierStats[tier];
              const tierProgress = stats.total > 0 ? (stats.completed / stats.total) * 100 : 0;

              return (
                <div
                  key={tier}
                  className="flex items-center gap-3 p-3 bg-bg-secondary border border-border-subtle rounded-lg"
                >
                  <span className={`text-lg font-bold w-6 ${tierColors[tier]}`}>{tier}</span>
                  <div className="flex-1">
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="text-text-muted">{tierDescriptions[tier]}</span>
                      <span className="text-text-secondary">
                        {stats.completed}/{stats.total}
                      </span>
                    </div>
                    <div className="h-1.5 bg-bg-tertiary rounded-full overflow-hidden">
                      <div
                        className={`h-full transition-all duration-300 ${
                          tier === 'S'
                            ? 'bg-tier-s'
                            : tier === 'A'
                            ? 'bg-tier-a'
                            : tier === 'B'
                            ? 'bg-tier-b'
                            : tier === 'C'
                            ? 'bg-tier-c'
                            : 'bg-tier-x'
                        }`}
                        style={{ width: `${tierProgress}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Quick tips */}
        <div className="space-y-3">
          <h3 className="text-sm font-medium text-text-primary">Keyboard Shortcuts</h3>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div className="flex items-center gap-2 text-text-secondary">
              <kbd className="px-2 py-1 bg-bg-tertiary border border-border rounded text-xs font-mono">
                j/k
              </kbd>
              <span>Navigate</span>
            </div>
            <div className="flex items-center gap-2 text-text-secondary">
              <kbd className="px-2 py-1 bg-bg-tertiary border border-border rounded text-xs font-mono">
                c
              </kbd>
              <span>Toggle done</span>
            </div>
            <div className="flex items-center gap-2 text-text-secondary">
              <kbd className="px-2 py-1 bg-bg-tertiary border border-border rounded text-xs font-mono">
                o
              </kbd>
              <span>Open link</span>
            </div>
            <div className="flex items-center gap-2 text-text-secondary">
              <kbd className="px-2 py-1 bg-bg-tertiary border border-border rounded text-xs font-mono">
                ?
              </kbd>
              <span>All shortcuts</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
