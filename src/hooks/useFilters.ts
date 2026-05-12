import { useState, useEffect, useCallback, useMemo } from 'react';
import type { Problem, Tier, Difficulty, FilterState } from '../data/types';
import { problems } from '../data/problems';

const ALL_TIERS: Tier[] = ['S', 'A', 'B', 'C', 'X'];
const ALL_DIFFICULTIES: Difficulty[] = ['Easy', 'Medium', 'Hard'];

function parseUrlParams(): FilterState {
  if (typeof window === 'undefined') {
    return getDefaultFilters();
  }

  const params = new URLSearchParams(window.location.search);

  const search = params.get('q') || '';
  const tiersParam = params.get('tiers');
  const diffsParam = params.get('diff');
  const status = (params.get('status') as FilterState['status']) || 'all';

  const tiers = tiersParam
    ? (tiersParam.split(',').filter(t => ALL_TIERS.includes(t as Tier)) as Tier[])
    : [...ALL_TIERS];

  const difficulties = diffsParam
    ? (diffsParam.split(',').filter(d => ALL_DIFFICULTIES.includes(d as Difficulty)) as Difficulty[])
    : [...ALL_DIFFICULTIES];

  return { search, tiers, difficulties, status };
}

function getDefaultFilters(): FilterState {
  return {
    search: '',
    tiers: [...ALL_TIERS],
    difficulties: [...ALL_DIFFICULTIES],
    status: 'all',
  };
}

function updateUrlParams(filters: FilterState): void {
  if (typeof window === 'undefined') return;

  const params = new URLSearchParams();

  if (filters.search) {
    params.set('q', filters.search);
  }

  if (filters.tiers.length !== ALL_TIERS.length) {
    params.set('tiers', filters.tiers.join(','));
  }

  if (filters.difficulties.length !== ALL_DIFFICULTIES.length) {
    params.set('diff', filters.difficulties.join(','));
  }

  if (filters.status !== 'all') {
    params.set('status', filters.status);
  }

  const query = params.toString();
  const url = query ? `?${query}` : window.location.pathname;
  window.history.replaceState(null, '', url);
}

export function useFilters(completed: Set<number>) {
  const [filters, setFilters] = useState<FilterState>(() => parseUrlParams());

  // Update URL when filters change
  useEffect(() => {
    updateUrlParams(filters);
  }, [filters]);

  const setSearch = useCallback((search: string) => {
    setFilters(prev => ({ ...prev, search }));
  }, []);

  const toggleTier = useCallback((tier: Tier) => {
    setFilters(prev => {
      if (prev.tiers.length === 1 && prev.tiers[0] === tier) {
        return { ...prev, tiers: [...ALL_TIERS] };
      }
      return { ...prev, tiers: [tier] };
    });
  }, []);

  const toggleDifficulty = useCallback((difficulty: Difficulty) => {
    setFilters(prev => {
      if (prev.difficulties.length === 1 && prev.difficulties[0] === difficulty) {
        return { ...prev, difficulties: [...ALL_DIFFICULTIES] };
      }
      return { ...prev, difficulties: [difficulty] };
    });
  }, []);

  const setStatus = useCallback((status: FilterState['status']) => {
    setFilters(prev => ({ ...prev, status }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters(getDefaultFilters());
  }, []);

  // Filter problems based on current filters
  const filteredProblems = useMemo(() => {
    const searchLower = filters.search.toLowerCase();

    return problems.filter(problem => {
      // Tier filter
      if (!filters.tiers.includes(problem.tier)) return false;

      // Difficulty filter
      if (!filters.difficulties.includes(problem.difficulty)) return false;

      // Status filter
      const isCompleted = completed.has(problem.id);
      if (filters.status === 'completed' && !isCompleted) return false;
      if (filters.status === 'unsolved' && isCompleted) return false;

      // Search filter
      if (searchLower) {
        const nameMatch = problem.name.toLowerCase().includes(searchLower);
        const sectionMatch = problem.section.toLowerCase().includes(searchLower);
        const topicsMatch = problem.topics.some(t => t.toLowerCase().includes(searchLower));
        if (!nameMatch && !sectionMatch && !topicsMatch) return false;
      }

      return true;
    });
  }, [filters, completed]);

  // Get a random unsolved problem from filtered list
  const getRandomProblem = useCallback((): Problem | null => {
    const unsolved = filteredProblems.filter(p => !completed.has(p.id));
    if (unsolved.length === 0) return null;
    return unsolved[Math.floor(Math.random() * unsolved.length)];
  }, [filteredProblems, completed]);

  return {
    filters,
    filteredProblems,
    setSearch,
    toggleTier,
    toggleDifficulty,
    setStatus,
    resetFilters,
    getRandomProblem,
  };
}
