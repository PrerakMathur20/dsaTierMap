import { useEffect, useCallback, useState } from 'react';
import type { Problem } from '../data/types';

interface UseKeyboardShortcutsProps {
  filteredProblems: Problem[];
  selectedProblem: Problem | null;
  onSelectProblem: (problem: Problem) => void;
  onToggleCompleted: (id: number) => void;
  onFocusSearch: () => void;
}

export function useKeyboardShortcuts({
  filteredProblems,
  selectedProblem,
  onSelectProblem,
  onToggleCompleted,
  onFocusSearch,
}: UseKeyboardShortcutsProps) {
  const [showHelp, setShowHelp] = useState(false);

  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      // Ignore if typing in an input
      const target = event.target as HTMLElement;
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') {
        // Allow escape to blur input
        if (event.key === 'Escape') {
          target.blur();
        }
        return;
      }

      switch (event.key) {
        case 'j': {
          // Next problem
          if (filteredProblems.length === 0) return;
          const currentIndex = selectedProblem
            ? filteredProblems.findIndex(p => p.id === selectedProblem.id)
            : -1;
          const nextIndex = Math.min(currentIndex + 1, filteredProblems.length - 1);
          onSelectProblem(filteredProblems[nextIndex]);
          break;
        }

        case 'k': {
          // Previous problem
          if (filteredProblems.length === 0) return;
          const currentIndex = selectedProblem
            ? filteredProblems.findIndex(p => p.id === selectedProblem.id)
            : filteredProblems.length;
          const prevIndex = Math.max(currentIndex - 1, 0);
          onSelectProblem(filteredProblems[prevIndex]);
          break;
        }

        case 'c': {
          // Toggle completed
          if (selectedProblem) {
            onToggleCompleted(selectedProblem.id);
          }
          break;
        }

        case 'o': {
          // Open LeetCode link
          if (selectedProblem?.url) {
            window.open(selectedProblem.url, '_blank', 'noopener');
          }
          break;
        }

        case 'v': {
          // Open video link
          if (selectedProblem?.videoUrl) {
            window.open(selectedProblem.videoUrl, '_blank', 'noopener');
          }
          break;
        }

        case '/': {
          // Focus search
          event.preventDefault();
          onFocusSearch();
          break;
        }

        case '?': {
          // Toggle help modal
          event.preventDefault();
          setShowHelp(prev => !prev);
          break;
        }

        case 'Escape': {
          // Close help modal
          if (showHelp) {
            setShowHelp(false);
          }
          break;
        }
      }
    },
    [filteredProblems, selectedProblem, onSelectProblem, onToggleCompleted, onFocusSearch, showHelp]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  return {
    showHelp,
    setShowHelp,
  };
}

export const SHORTCUTS = [
  { key: 'j', description: 'Next problem' },
  { key: 'k', description: 'Previous problem' },
  { key: 'c', description: 'Toggle completed' },
  { key: 'o', description: 'Open LeetCode link' },
  { key: 'v', description: 'Open video link' },
  { key: '/', description: 'Focus search' },
  { key: '?', description: 'Show/hide shortcuts' },
  { key: 'Esc', description: 'Close modals' },
];
