import { X } from 'lucide-react';
import { SHORTCUTS } from '../hooks/useKeyboardShortcuts';

interface ShortcutsModalProps {
  onClose: () => void;
}

export function ShortcutsModal({ onClose }: ShortcutsModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-bg-secondary border border-border rounded-lg shadow-xl max-w-md w-full">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <h2 className="text-lg font-semibold text-text-primary">Keyboard Shortcuts</h2>
          <button
            onClick={onClose}
            className="p-1 text-text-muted hover:text-text-primary rounded transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="grid gap-3">
            {SHORTCUTS.map(({ key, description }) => (
              <div key={key} className="flex items-center justify-between">
                <span className="text-text-secondary">{description}</span>
                <kbd className="px-2.5 py-1 bg-bg-tertiary border border-border rounded text-sm font-mono text-text-primary min-w-[40px] text-center">
                  {key}
                </kbd>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-border bg-bg-primary/50 rounded-b-lg">
          <p className="text-sm text-text-muted text-center">
            Press <kbd className="px-1.5 py-0.5 bg-bg-tertiary border border-border rounded text-xs">Esc</kbd> or click outside to close
          </p>
        </div>
      </div>
    </div>
  );
}
