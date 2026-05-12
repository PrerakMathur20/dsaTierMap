import { useState, useRef, useCallback } from 'react';
import { ChevronLeft } from 'lucide-react';
import { problems } from './data/problems';
import type { Problem } from './data/types';
import { useProgress } from './hooks/useProgress';
import { useFilters } from './hooks/useFilters';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';
import { Header } from './components/Header';
import { ProblemList } from './components/ProblemList';
import { ProblemDetail } from './components/ProblemDetail';
import { WelcomePanel } from './components/WelcomePanel';
import { ShortcutsModal } from './components/ShortcutsModal';

function App() {
  const [selectedProblem, setSelectedProblem] = useState<Problem | null>(null);
  const [mobileShowDetail, setMobileShowDetail] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);

  const { completed, completedCount, toggleCompleted, isCompleted, resetProgress } = useProgress();
  const {
    filters,
    filteredProblems,
    setSearch,
    toggleTier,
    toggleDifficulty,
    setStatus,
    getRandomProblem,
  } = useFilters(completed);

  const handleSelectProblem = useCallback((problem: Problem) => {
    setSelectedProblem(problem);
    setMobileShowDetail(true);
  }, []);

  const handleFocusSearch = useCallback(() => {
    searchRef.current?.focus();
  }, []);

  const { showHelp, setShowHelp } = useKeyboardShortcuts({
    filteredProblems,
    selectedProblem,
    onSelectProblem: handleSelectProblem,
    onToggleCompleted: toggleCompleted,
    onFocusSearch: handleFocusSearch,
  });

  const handleRandomProblem = useCallback(() => {
    const problem = getRandomProblem();
    if (problem) {
      handleSelectProblem(problem);
    }
  }, [getRandomProblem, handleSelectProblem]);

  const handleMobileBack = useCallback(() => {
    setMobileShowDetail(false);
  }, []);

  return (
    <div className="h-screen flex flex-col bg-bg-primary">
      {/* Header */}
      <Header
        ref={searchRef}
        totalProblems={problems.length}
        completedCount={completedCount}
        filters={filters}
        onSearchChange={setSearch}
        onToggleTier={toggleTier}
        onToggleDifficulty={toggleDifficulty}
        onStatusChange={setStatus}
        onReset={resetProgress}
        onRandomProblem={handleRandomProblem}
        onShowHelp={() => setShowHelp(true)}
      />

      {/* Main content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left column - Problem list */}
        <div
          className={`w-full md:w-[40%] lg:w-[35%] border-r border-border overflow-y-auto ${
            mobileShowDetail ? 'hidden md:block' : ''
          }`}
        >
          <ProblemList
            problems={filteredProblems}
            selectedProblem={selectedProblem}
            onSelectProblem={handleSelectProblem}
            isCompleted={isCompleted}
            onToggleCompleted={toggleCompleted}
          />
        </div>

        {/* Right column - Detail panel */}
        <div
          className={`w-full md:w-[60%] lg:w-[65%] bg-bg-primary overflow-hidden ${
            mobileShowDetail ? 'block detail-panel-enter' : 'hidden md:block'
          }`}
        >
          {selectedProblem ? (
            <ProblemDetail
              problem={selectedProblem}
              isCompleted={isCompleted(selectedProblem.id)}
              onToggleCompleted={() => toggleCompleted(selectedProblem.id)}
              onBack={handleMobileBack}
            />
          ) : (
            <WelcomePanel
              totalProblems={problems.length}
              completedCount={completedCount}
              problems={problems}
              completed={completed}
            />
          )}
        </div>
      </div>

      {/* Keyboard shortcuts modal */}
      {showHelp && <ShortcutsModal onClose={() => setShowHelp(false)} />}
    </div>
  );
}

export default App;
