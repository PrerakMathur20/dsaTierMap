# DSA Prep Checklist

An interactive study site for Data Structures and Algorithms interview preparation. Contains 165 hand-curated problems organized into 5 priority tiers across 20 topic sections, with per-problem detail pages including problem statements, hints, approaches, code solutions in three languages, and dry-run walkthroughs.

---

## Features

- **Tiered problem list** — S/A/B/C/X tiers reflect interview frequency at Google, Nutanix, and general FAANG companies
- **Per-problem detail panel** — statement, examples, constraints, progressive hints, multiple approaches, code solutions (Python, C++, Java), and step-by-step dry runs
- **Syntax-highlighted code** — powered by Shiki with the Tokyo Night theme
- **Progress tracking** — completion state persisted in `localStorage`, survives page refreshes
- **Filters** — exclusive tier filter (S / A / B / C / X), exclusive difficulty filter (Easy / Med / Hard), and completion status filter
- **Search** — searches problem name, section name, and topic tags simultaneously
- **Random problem** — picks a random unsolved problem from the current filtered view
- **Keyboard navigation** — full keyboard control, no mouse required
- **Dark theme** — carefully tuned palette, comfortable for long study sessions
- **Responsive** — mobile-friendly slide-in detail panel

---

## Tier System

| Tier | Meaning |
|------|---------|
| S | Google's most frequent topics — do these first |
| A | Very frequent across FAANG |
| B | Frequent, worth knowing well |
| C | Occasional, good for completeness |
| X | Other popular problems, good to know |

---

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `j` | Select next problem |
| `k` | Select previous problem |
| `c` | Toggle current problem completed |
| `o` | Open current problem on LeetCode / GFG |
| `v` | Open solution video |
| `/` | Focus search bar |
| `?` | Open keyboard shortcuts help |
| `Esc` | Close modals / clear search |

---

## Tech Stack

| Layer | Tool |
|-------|------|
| Bundler | Vite 6 |
| UI | React 18 + TypeScript |
| Styling | Tailwind CSS 3 |
| Icons | lucide-react |
| Syntax highlighting | Shiki (Tokyo Night theme) |

---

## Development

```bash
# Install dependencies
npm install

# Start dev server (http://localhost:5173)
npm run dev

# Type-check
npx tsc --noEmit

# Build for production
npm run build

# Preview production build locally
npm run preview
```

---

## Project Structure

```
src/
├── App.tsx                    # Root layout, state wiring
├── main.tsx                   # Entry point
├── index.css                  # Tailwind base + custom overrides
├── components/
│   ├── Header.tsx             # Sticky header: search, tier/difficulty/status filters
│   ├── ProblemList.tsx        # Left column: grouped, scrollable problem list
│   ├── ProblemDetail.tsx      # Right column: full problem detail with accordions
│   ├── WelcomePanel.tsx       # Placeholder when no problem is selected
│   └── ShortcutsModal.tsx     # Keyboard shortcuts overlay
├── hooks/
│   ├── useProgress.ts         # localStorage read/write, completion toggling
│   ├── useFilters.ts          # Filter state, URL sync, filtered problem list
│   └── useKeyboardShortcuts.ts# j/k/c/o/v// /? global shortcuts
└── data/
    ├── types.ts               # All TypeScript interfaces
    ├── problems.ts            # Master list of all 165 problems
    └── content/
        ├── index.ts           # Aggregates all per-problem content exports
        ├── 1.ts               # Problem 1 detail content
        ├── 2.ts               # Problem 2 detail content
        └── ...                # One file per problem (named by ID)
```

---

## Adding a Problem

**1. Add the problem entry to `src/data/problems.ts`:**

```ts
{
  id: 166,                          // next available integer ID
  tier: 'A',
  section: 'Sliding Window',        // must match an existing section name exactly
  name: 'My New Problem',
  url: 'https://leetcode.com/problems/my-new-problem/',
  difficulty: 'Medium',
  topics: ['LC 76', 'Sliding Window', 'Hash Map'],
  videoUrl: 'https://youtube.com/watch?v=...' // or null
}
```

**2. Create a detail content file at `src/data/content/166.ts`:**

```ts
import type { ProblemContent } from '../types';

export const content166: ProblemContent = {
  statement: 'Given ...',
  examples: [
    { input: 'nums = [1,2,3]', output: '6', explanation: 'Sum of all elements.' }
  ],
  constraints: ['1 <= nums.length <= 10^5', '0 <= nums[i] <= 100'],
  hints: [
    'Think about what changes as the window slides.',
    'Can you track the current sum without recomputing from scratch?',
  ],
  approaches: [
    {
      name: 'Brute Force',
      summary: 'Check every subarray of length k.',
      timeComplexity: 'O(n·k)',
      spaceComplexity: 'O(1)',
    },
    {
      name: 'Optimized',
      summary: 'Slide the window: add the incoming element and remove the outgoing one.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Fixed-size window problems.',
    },
  ],
  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def maxSumSubarray(nums, k):\n    window = sum(nums[:k])\n    best = window\n    for i in range(k, len(nums)):\n        window += nums[i] - nums[i - k]\n        best = max(best, window)\n    return best`,
      explanation: 'Build the initial window, then slide it one element at a time.',
    },
  ],
  dryRun: [
    { step: 1, description: 'Initial window [1,2,3], sum = 6', state: { window: '6', best: '6' } },
    { step: 2, description: 'Slide: add 4, remove 1 → [2,3,4], sum = 9', state: { window: '9', best: '9' } },
  ],
};
```

**3. Register it in `src/data/content/index.ts`:**

```ts
import { content166 } from './166';

export const contentMap: Record<number, ProblemContent> = {
  // ... existing entries ...
  166: content166,
};
```

---

## Filter Behavior

Tier and difficulty filters use **exclusive selection**:

- No button highlighted → all problems shown
- Click **S** → only S-tier problems shown
- Click **S** again → deselects, all problems shown
- Clicking a different tier while one is active switches to that tier

---

## localStorage Schema

Progress is stored under the key `dsa-prep-v4`:

```json
{
  "completed": [1, 5, 23, 47],
  "version": 4
}
```

On first load the app checks for a `dsa-prep-v3` key and migrates it automatically.

---

## Deployment

Build output is a static site — no server required.

```bash
npm run build
# Output is in dist/
```

Deploy `dist/` to any static host (Nginx, Caddy, Vercel, GitHub Pages, S3, etc.).

For single-page app routing on Nginx, add:

```nginx
location / {
    try_files $uri $uri/ /index.html;
}
```
