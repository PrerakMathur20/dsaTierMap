import { useState, useEffect } from 'react';
import { ChevronDown, Check, Copy } from 'lucide-react';
import type { Problem, Tier, Difficulty, Language } from '../data/types';

interface ProblemDetailProps {
  problem: Problem;
  isCompleted: boolean;
  onToggleCompleted: () => void;
  onBack?: () => void;
}

const tierColors: Record<Tier, string> = {
  S: 'bg-tier-s/20 text-tier-s',
  A: 'bg-tier-a/20 text-tier-a',
  B: 'bg-tier-b/20 text-tier-b',
  C: 'bg-tier-c/20 text-tier-c',
  X: 'bg-tier-x/20 text-tier-x',
};

const difficultyColors: Record<Difficulty, string> = {
  Easy: 'bg-easy-bg text-easy-fg',
  Medium: 'bg-med-bg text-med-fg',
  Hard: 'bg-hard-bg text-hard-fg',
};

function LeetCodeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
    </svg>
  );
}

function YouTubeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

function GfGIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M21.45 14.315c-.143.28-.334.532-.565.745a3.691 3.691 0 0 1-1.104.695 4.51 4.51 0 0 1-3.116-.016 3.79 3.79 0 0 1-1.105-.688 3.545 3.545 0 0 1-.77-1.051 4.86 4.86 0 0 1-.42-1.337h-.012l-.206.004-.213-.004h-.011a4.836 4.836 0 0 1-.421 1.337c-.196.39-.45.74-.77 1.051-.32.313-.69.555-1.105.688a4.52 4.52 0 0 1-3.116.016 3.678 3.678 0 0 1-1.104-.695 3.488 3.488 0 0 1-.565-.745A11.031 11.031 0 0 1 6.91 12 11.03 11.03 0 0 1 7.848 9.685a3.49 3.49 0 0 1 .565-.745 3.696 3.696 0 0 1 1.104-.695 4.52 4.52 0 0 1 3.116.017c.415.133.785.375 1.105.688.32.311.574.66.77 1.051.196.389.339.815.421 1.337h.011c.068-.01.138-.016.208-.017a1.75 1.75 0 0 1 .208.017h.012a4.862 4.862 0 0 1 .42-1.337c.196-.39.45-.74.77-1.051a3.788 3.788 0 0 1 1.105-.688 4.51 4.51 0 0 1 3.116-.017c.415.133.785.376 1.104.695.23.213.422.465.565.745A11.03 11.03 0 0 1 22.59 12a11.032 11.032 0 0 1-.939 2.315h-.2zm-10.969-1.347a3.04 3.04 0 0 0-.236-.82 2.048 2.048 0 0 0-.468-.66 2.177 2.177 0 0 0-.675-.435 2.298 2.298 0 0 0-1.737.009 2.21 2.21 0 0 0-.675.444 2.17 2.17 0 0 0-.468.66 3.046 3.046 0 0 0-.236.82 5.89 5.89 0 0 0-.072.987 5.89 5.89 0 0 0 .072.988 3.04 3.04 0 0 0 .236.82c.12.256.27.487.468.66.196.174.42.33.675.443a2.297 2.297 0 0 0 1.737.01c.255-.113.48-.27.675-.444a2.17 2.17 0 0 0 .468-.66c.12-.255.2-.527.236-.82.048-.322.072-.652.072-.987a5.9 5.9 0 0 0-.072-.988zm8.417 0a3.04 3.04 0 0 0-.236-.82 2.048 2.048 0 0 0-.468-.66 2.177 2.177 0 0 0-.675-.435 2.298 2.298 0 0 0-1.737.009 2.21 2.21 0 0 0-.675.444 2.168 2.168 0 0 0-.468.66 3.04 3.04 0 0 0-.236.82 5.893 5.893 0 0 0-.072.987 5.89 5.89 0 0 0 .072.988 3.04 3.04 0 0 0 .236.82c.12.256.27.487.468.66.197.174.42.33.675.443a2.297 2.297 0 0 0 1.737.01 2.17 2.17 0 0 0 .675-.444c.198-.173.35-.404.468-.66.12-.255.2-.527.236-.82a5.9 5.9 0 0 0 .072-.987 5.897 5.897 0 0 0-.072-.988Z" />
    </svg>
  );
}

interface AccordionProps {
  title: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}

function Accordion({ title, defaultOpen = false, children }: AccordionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border border-border rounded-lg overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-4 py-3 bg-bg-secondary hover:bg-bg-tertiary transition-colors"
      >
        <span className="font-medium text-text-primary">{title}</span>
        <ChevronDown
          className={`w-5 h-5 text-text-secondary transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>
      <div className={`accordion-content ${isOpen ? 'open' : ''}`}>
        <div>
          <div className="p-4 border-t border-border-subtle">{children}</div>
        </div>
      </div>
    </div>
  );
}

interface HintItemProps {
  hint: string;
  index: number;
}

function HintItem({ hint, index }: HintItemProps) {
  const [revealed, setRevealed] = useState(false);

  return (
    <div className="border border-border-subtle rounded-md overflow-hidden">
      <button
        onClick={() => setRevealed(!revealed)}
        className="w-full flex items-center justify-between px-3 py-2 bg-bg-tertiary/50 hover:bg-bg-tertiary transition-colors text-sm"
      >
        <span className="text-text-secondary">
          Hint {index + 1}
          {revealed && <span className="text-text-muted"> (revealed)</span>}
        </span>
        <ChevronDown
          className={`w-4 h-4 text-text-muted transition-transform duration-200 ${
            revealed ? 'rotate-180' : ''
          }`}
        />
      </button>
      {revealed && (
        <div className="px-3 py-2 text-sm text-text-secondary border-t border-border-subtle">
          {hint}
        </div>
      )}
    </div>
  );
}

const LANG_MAP: Record<string, string> = {
  Python: 'python',
  'C++': 'cpp',
  Java: 'java',
};

function CodeBlock({ code, language }: { code: string; language: string }) {
  const [copied, setCopied] = useState(false);
  const [highlightedHtml, setHighlightedHtml] = useState<string>('');

  useEffect(() => {
    let cancelled = false;
    import('shiki').then(({ codeToHtml }) =>
      codeToHtml(code, { lang: LANG_MAP[language] ?? 'text', theme: 'tokyo-night' })
    ).then(html => {
      if (!cancelled) setHighlightedHtml(html);
    });
    return () => { cancelled = true; };
  }, [code, language]);

  const copyCode = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative group">
      {highlightedHtml ? (
        <div
          dangerouslySetInnerHTML={{ __html: highlightedHtml }}
          className="overflow-x-auto rounded-lg text-sm [&>pre]:p-4 [&>pre]:rounded-lg [&>pre]:overflow-x-auto [&>pre]:font-mono"
        />
      ) : (
        <pre className="bg-[#1e2228] rounded-lg p-4 overflow-x-auto">
          <code className="text-sm font-mono text-text-primary">{code}</code>
        </pre>
      )}
      <button
        onClick={copyCode}
        className="absolute top-2 right-2 p-2 rounded-md bg-bg-tertiary/80 text-text-secondary hover:text-text-primary opacity-0 group-hover:opacity-100 transition-opacity"
        title="Copy code"
      >
        {copied ? <Check className="w-4 h-4 text-easy-fg" /> : <Copy className="w-4 h-4" />}
      </button>
    </div>
  );
}

export function ProblemDetail({
  problem,
  isCompleted,
  onToggleCompleted,
  onBack,
}: ProblemDetailProps) {
  const [selectedLanguage, setSelectedLanguage] = useState<Language>('Python');
  const content = problem.content;
  const isGfG = problem.url.includes('geeksforgeeks');

  return (
    <div className="h-full overflow-y-auto">
      {/* Sticky header: title, actions, topics */}
      <div className="sticky top-0 z-10 bg-bg-primary border-b border-border">
        {/* Mobile back button */}
        {onBack && (
          <button
            onClick={onBack}
            className="md:hidden flex items-center gap-2 w-full px-4 py-2.5 text-sm text-accent border-b border-border-subtle"
          >
            <ChevronDown className="w-4 h-4 rotate-90" />
            Back to list
          </button>
        )}

        <div className="px-5 py-4 space-y-3">
          {/* Title + badges */}
          <div className="flex items-start gap-2">
            <h2 className="text-lg font-semibold text-text-primary flex-1 leading-snug">
              {problem.name}
            </h2>
            <span className={`flex-shrink-0 px-2 py-0.5 text-xs font-medium rounded ${difficultyColors[problem.difficulty]}`}>
              {problem.difficulty}
            </span>
            <span className={`flex-shrink-0 px-2 py-0.5 text-xs font-medium rounded ${tierColors[problem.tier]}`}>
              {problem.tier}
            </span>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-2">
            {/* Source icon button */}
            <a
              href={problem.url}
              target="_blank"
              rel="noopener noreferrer"
              title={isGfG ? 'Open on GeeksForGeeks' : 'Open on LeetCode'}
              className={`flex items-center justify-center w-8 h-8 rounded-lg border transition-colors ${
                isGfG
                  ? 'bg-[#2F8D46]/10 border-[#2F8D46]/30 text-[#2F8D46] hover:bg-[#2F8D46]/20'
                  : 'bg-[#FFA116]/10 border-[#FFA116]/30 text-[#FFA116] hover:bg-[#FFA116]/20'
              }`}
            >
              {isGfG
                ? <GfGIcon className="w-5 h-5" />
                : <LeetCodeIcon className="w-5 h-5" />
              }
            </a>

            {/* YouTube icon button */}
            {problem.videoUrl && (
              <a
                href={problem.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Watch solution video"
                className="flex items-center justify-center w-8 h-8 rounded-lg border bg-[#FF0000]/10 border-[#FF0000]/30 text-[#FF0000] hover:bg-[#FF0000]/20 transition-colors"
              >
                <YouTubeIcon className="w-5 h-5" />
              </a>
            )}

            {/* Mark complete checkbox button */}
            <button
              onClick={onToggleCompleted}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border text-sm font-medium transition-all ${
                isCompleted
                  ? 'bg-accent/20 text-accent border-accent/40'
                  : 'bg-bg-secondary text-text-secondary border-border hover:border-accent/40 hover:text-accent'
              }`}
            >
              <div
                className={`w-3.5 h-3.5 rounded border-[1.5px] flex items-center justify-center flex-shrink-0 transition-all ${
                  isCompleted ? 'bg-accent border-accent' : 'border-current'
                }`}
              >
                {isCompleted && (
                  <svg className="w-2 h-2 text-bg-primary" viewBox="0 0 8 8" fill="none">
                    <path d="M1 4L3 6L7 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </div>
              {isCompleted ? 'Completed' : 'Mark done'}
            </button>
          </div>

          {/* Topic tags */}
          <div className="flex flex-wrap gap-1.5">
            {problem.topics.map((topic, i) => (
              <span
                key={i}
                className="px-2 py-0.5 text-xs bg-bg-secondary text-text-secondary rounded border border-border-subtle"
              >
                {topic === 'GfG' ? 'GeeksForGeeks' : topic}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Scrollable content */}
      <div className="p-5 space-y-5">
        {!content ? (
          <div className="bg-bg-secondary border border-border rounded-lg p-8 text-center">
            <p className="text-text-secondary mb-2">
              Detail content for this problem is being added.
            </p>
            <p className="text-sm text-text-muted">
              In the meantime, you can practice on{' '}
              <a
                href={problem.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline"
              >
                {isGfG ? 'GeeksForGeeks' : 'LeetCode'}
              </a>
              {problem.videoUrl && (
                <>
                  {' '}
                  or watch the{' '}
                  <a
                    href={problem.videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent hover:underline"
                  >
                    solution video
                  </a>
                </>
              )}
              .
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Problem Statement */}
            <div className="prose prose-invert max-w-none">
              <p className="text-text-secondary leading-relaxed">{content.statement}</p>
            </div>

            {/* Examples */}
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-text-primary">Examples</h3>
              {content.examples.map((example, i) => (
                <div key={i} className="bg-bg-secondary border border-border-subtle rounded-lg p-4 space-y-2">
                  <div>
                    <span className="text-xs font-medium text-text-muted">Input:</span>
                    <pre className="mt-1 font-mono text-sm text-text-primary">{example.input}</pre>
                  </div>
                  <div>
                    <span className="text-xs font-medium text-text-muted">Output:</span>
                    <pre className="mt-1 font-mono text-sm text-text-primary">{example.output}</pre>
                  </div>
                  {example.explanation && (
                    <div>
                      <span className="text-xs font-medium text-text-muted">Explanation:</span>
                      <p className="mt-1 text-sm text-text-secondary">{example.explanation}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Constraints */}
            <div>
              <h3 className="text-sm font-semibold text-text-primary mb-2">Constraints</h3>
              <ul className="list-disc list-inside space-y-1">
                {content.constraints.map((constraint, i) => (
                  <li key={i} className="text-sm text-text-secondary font-mono">
                    {constraint}
                  </li>
                ))}
              </ul>
            </div>

            {/* Accordions */}
            <div className="space-y-3 pt-2">
              <Accordion title="Hints" defaultOpen>
                <div className="space-y-2">
                  {content.hints.map((hint, i) => (
                    <HintItem key={i} hint={hint} index={i} />
                  ))}
                </div>
              </Accordion>

              <Accordion title="Approach">
                <div className="space-y-6">
                  {content.approaches.map((approach, i) => (
                    <div key={i} className="space-y-3">
                      <h4 className="font-medium text-text-primary">{approach.name}</h4>
                      <p className="text-sm text-text-secondary">{approach.summary}</p>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="bg-bg-tertiary rounded-md p-3">
                          <span className="text-text-muted block mb-1">Time</span>
                          <span className="font-mono text-text-primary">{approach.timeComplexity}</span>
                        </div>
                        <div className="bg-bg-tertiary rounded-md p-3">
                          <span className="text-text-muted block mb-1">Space</span>
                          <span className="font-mono text-text-primary">{approach.spaceComplexity}</span>
                        </div>
                      </div>
                      {approach.whenToUse && (
                        <p className="text-sm text-text-muted italic">
                          When to use: {approach.whenToUse}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </Accordion>

              <Accordion title="Code Solution">
                <div className="space-y-4">
                  <div className="flex gap-2 border-b border-border-subtle pb-2">
                    {(['Python', 'C++', 'Java'] as Language[]).map(lang => {
                      const hasSolution = content.solutions.some(s => s.language === lang);
                      return (
                        <button
                          key={lang}
                          onClick={() => setSelectedLanguage(lang)}
                          disabled={!hasSolution}
                          className={`px-3 py-1.5 text-sm rounded-md transition-colors ${
                            selectedLanguage === lang
                              ? 'bg-accent/20 text-accent'
                              : hasSolution
                              ? 'text-text-secondary hover:text-text-primary'
                              : 'text-text-muted opacity-50 cursor-not-allowed'
                          }`}
                        >
                          {lang}
                        </button>
                      );
                    })}
                  </div>

                  {content.solutions
                    .filter(s => s.language === selectedLanguage)
                    .map((solution, i) => (
                      <div key={i} className="space-y-3">
                        <h4 className="font-medium text-text-primary">{solution.approach} Solution</h4>
                        <CodeBlock code={solution.code} language={solution.language} />
                        <div className="text-sm text-text-secondary space-y-2">
                          {solution.explanation.split('\n\n').map((para, j) => (
                            <p key={j}>{para}</p>
                          ))}
                        </div>
                      </div>
                    ))}
                </div>
              </Accordion>

              <Accordion title="Dry Run">
                <div className="space-y-4">
                  {content.dryRun.map((step, i) => (
                    <div
                      key={i}
                      className="flex gap-4 p-3 bg-bg-tertiary/50 rounded-lg border border-border-subtle"
                    >
                      <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center bg-accent/20 text-accent rounded-full text-sm font-medium">
                        {step.step}
                      </div>
                      <div className="flex-1 space-y-2">
                        <p className="text-sm text-text-secondary">{step.description}</p>
                        <div className="flex flex-wrap gap-2">
                          {Object.entries(step.state).map(([key, value]) => (
                            <span
                              key={key}
                              className="inline-flex items-center gap-1 px-2 py-1 bg-bg-secondary rounded text-xs font-mono"
                            >
                              <span className="text-text-muted">{key}:</span>
                              <span className="text-accent">{value}</span>
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Accordion>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
