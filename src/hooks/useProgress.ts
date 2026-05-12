import { useState, useEffect, useCallback } from 'react';
import type { CompletionState } from '../data/types';

const STORAGE_KEY = 'dsa-prep-v4';
const LEGACY_KEY = 'dsa-prep-v3';
const CURRENT_VERSION = 4;

function loadProgress(): Set<number> {
  try {
    // Try loading v4 first
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const data: CompletionState = JSON.parse(stored);
      return new Set(data.completed);
    }

    // Try migrating from v3
    const legacy = localStorage.getItem(LEGACY_KEY);
    if (legacy) {
      const legacyData = JSON.parse(legacy);
      // v3 format: { completed: number[] } or just number[]
      const completed = Array.isArray(legacyData)
        ? legacyData
        : legacyData.completed || [];

      // Save in new format
      const newState: CompletionState = {
        completed,
        version: CURRENT_VERSION,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newState));

      console.log(`Migrated ${completed.length} completed problems from v3 to v4`);
      return new Set(completed);
    }
  } catch (error) {
    console.error('Failed to load progress:', error);
  }

  return new Set();
}

function saveProgress(completed: Set<number>): void {
  try {
    const state: CompletionState = {
      completed: Array.from(completed),
      version: CURRENT_VERSION,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.error('Failed to save progress:', error);
  }
}

export function useProgress() {
  const [completed, setCompleted] = useState<Set<number>>(() => loadProgress());

  // Save to localStorage whenever completed changes
  useEffect(() => {
    saveProgress(completed);
  }, [completed]);

  const toggleCompleted = useCallback((id: number) => {
    setCompleted(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  const isCompleted = useCallback((id: number) => {
    return completed.has(id);
  }, [completed]);

  const resetProgress = useCallback(() => {
    if (window.confirm('Are you sure you want to reset all progress? This cannot be undone.')) {
      setCompleted(new Set());
    }
  }, []);

  const completedCount = completed.size;

  return {
    completed,
    completedCount,
    toggleCompleted,
    isCompleted,
    resetProgress,
  };
}
