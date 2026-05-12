import { useMemo, useRef, useEffect } from 'react';
import { ExternalLink, Play } from 'lucide-react';
import type { Problem, Tier } from '../data/types';

interface ProblemListProps {
  problems: Problem[];
  selectedProblem: Problem | null;
  onSelectProblem: (problem: Problem) => void;
  isCompleted: (id: number) => boolean;
  onToggleCompleted: (id: number) => void;
}

const tierLabels: Record<Tier, string> = {
  S: "S-Tier: FAANG's most frequent topics",
  A: 'A-Tier: Very frequent',
  B: 'B-Tier: Frequent',
  C: 'C-Tier: Occasional',
  X: 'Others: Popular but not in the above tiers',
};

const tierColors: Record<Tier, { header: string; badge: string; border: string }> = {
  S: {
    header: 'bg-bg-secondary text-tier-s border-tier-s',
    badge: 'bg-tier-s/20 text-tier-s',
    border: 'border-l-tier-s',
  },
  A: {
    header: 'bg-bg-secondary text-tier-a border-tier-a',
    badge: 'bg-tier-a/20 text-tier-a',
    border: 'border-l-tier-a',
  },
  B: {
    header: 'bg-bg-secondary text-tier-b border-tier-b',
    badge: 'bg-tier-b/20 text-tier-b',
    border: 'border-l-tier-b',
  },
  C: {
    header: 'bg-bg-secondary text-tier-c border-tier-c',
    badge: 'bg-tier-c/20 text-tier-c',
    border: 'border-l-tier-c',
  },
  X: {
    header: 'bg-bg-secondary text-tier-x border-tier-x',
    badge: 'bg-tier-x/20 text-tier-x',
    border: 'border-l-tier-x',
  },
};

const difficultyColors = {
  Easy: 'bg-easy-bg text-easy-fg',
  Medium: 'bg-med-bg text-med-fg',
  Hard: 'bg-hard-bg text-hard-fg',
};

interface GroupedProblems {
  tier: Tier;
  sections: {
    name: string;
    problems: Problem[];
  }[];
}

function groupByTierAndSection(problems: Problem[]): GroupedProblems[] {
  const tierOrder: Tier[] = ['S', 'A', 'B', 'C', 'X'];
  const grouped: Map<Tier, Map<string, Problem[]>> = new Map();

  // Initialize all tiers
  for (const tier of tierOrder) {
    grouped.set(tier, new Map());
  }

  // Group problems
  for (const problem of problems) {
    const tierMap = grouped.get(problem.tier)!;
    if (!tierMap.has(problem.section)) {
      tierMap.set(problem.section, []);
    }
    tierMap.get(problem.section)!.push(problem);
  }

  // Convert to array format
  const result: GroupedProblems[] = [];
  for (const tier of tierOrder) {
    const sections = grouped.get(tier)!;
    if (sections.size > 0) {
      result.push({
        tier,
        sections: Array.from(sections.entries()).map(([name, problems]) => ({
          name,
          problems,
        })),
      });
    }
  }

  return result;
}

export function ProblemList({
  problems,
  selectedProblem,
  onSelectProblem,
  isCompleted,
  onToggleCompleted,
}: ProblemListProps) {
  const grouped = useMemo(() => groupByTierAndSection(problems), [problems]);
  const selectedRef = useRef<HTMLDivElement>(null);

  // Scroll selected problem into view
  useEffect(() => {
    if (selectedRef.current) {
      selectedRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [selectedProblem?.id]);

  if (problems.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-text-muted">
        No problems match your filters
      </div>
    );
  }

  return (
    <div className="divide-y divide-border-subtle">
      {grouped.map(({ tier, sections }) => (
        <div key={tier}>
          {/* Tier header */}
          <div
            className={`tier-header px-4 py-2 text-sm font-semibold border-l-4 ${tierColors[tier].header}`}
          >
            {tierLabels[tier]}
          </div>

          {sections.map(({ name, problems: sectionProblems }) => (
            <div key={name}>
              {/* Section header */}
              <div className="section-header px-4 py-2 text-xs font-medium text-text-secondary bg-bg-secondary border-b border-border-subtle">
                {name}
              </div>

              {/* Problems */}
              {sectionProblems.map(problem => {
                const isSelected = selectedProblem?.id === problem.id;
                const completed = isCompleted(problem.id);

                return (
                  <div
                    key={problem.id}
                    ref={isSelected ? selectedRef : null}
                    className={`problem-row flex items-start gap-3 px-4 py-3 cursor-pointer border-l-2 ${
                      isSelected
                        ? `bg-bg-tertiary ${tierColors[problem.tier].border}`
                        : 'border-l-transparent'
                    } ${completed ? 'completed' : ''}`}
                    onClick={() => onSelectProblem(problem)}
                  >
                    {/* Checkbox */}
                    <input
                      type="checkbox"
                      checked={completed}
                      onChange={e => {
                        e.stopPropagation();
                        onToggleCompleted(problem.id);
                      }}
                      onClick={e => e.stopPropagation()}
                      className="mt-1 flex-shrink-0"
                    />

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          className={`problem-name text-sm font-medium text-text-primary truncate ${
                            completed ? 'line-through opacity-60' : ''
                          }`}
                        >
                          {problem.name}
                        </span>
                        <span
                          className={`px-1.5 py-0.5 text-[10px] font-medium rounded ${
                            difficultyColors[problem.difficulty]
                          }`}
                        >
                          {problem.difficulty}
                        </span>
                        <span
                          className={`px-1.5 py-0.5 text-[10px] font-medium rounded ${
                            tierColors[problem.tier].badge
                          }`}
                        >
                          {problem.tier}
                        </span>
                      </div>

                      {/* Topics */}
                      <div className="flex flex-wrap gap-1 mt-1">
                        {problem.topics.map((topic, i) => (
                          <span key={i} className="text-[11px] text-text-muted">
                            {topic}
                            {i < problem.topics.length - 1 ? ' · ' : ''}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action buttons */}
                    <div className="flex items-center gap-1 flex-shrink-0">
                      <a
                        href={problem.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={e => e.stopPropagation()}
                        className="p-1.5 text-text-muted hover:text-accent hover:bg-bg-tertiary rounded transition-colors"
                        title="Open on LeetCode"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                      {problem.videoUrl && (
                        <a
                          href={problem.videoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={e => e.stopPropagation()}
                          className="p-1.5 text-text-muted hover:text-accent hover:bg-bg-tertiary rounded transition-colors"
                          title="Watch solution video"
                        >
                          <Play className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
