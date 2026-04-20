import type { RefObject } from 'react';
import { Filter, Search, Sparkles } from 'lucide-react';
import { Input } from '../ui/Input';
import type { QueueDensity, QueueSortOption, ReviewPriority, ReviewStatus } from '../../types/reviewItem';
import { cn } from '../../utils/cn';

interface FilterBarProps {
  searchTerm: string;
  onSearchTermChange: (value: string) => void;
  status: ReviewStatus | 'All';
  onStatusChange: (value: ReviewStatus | 'All') => void;
  priority: ReviewPriority | 'All';
  onPriorityChange: (value: ReviewPriority | 'All') => void;
  sortBy: QueueSortOption;
  onSortByChange: (value: QueueSortOption) => void;
  density: QueueDensity;
  onDensityChange: (value: QueueDensity) => void;
  searchInputRef: RefObject<HTMLInputElement>;
}

const selectClassName =
  'h-11 rounded-full border border-sand-200 bg-white/90 px-4 text-sm text-ink-800 shadow-[0_1px_0_rgba(255,255,255,0.75)] transition focus:border-ink-400 focus:outline-none focus:ring-4 focus:ring-sand-200/70';

const densityOptions: Array<{ value: QueueDensity; label: string }> = [
  { value: 'comfortable', label: 'Comfortable' },
  { value: 'compact', label: 'Compact' },
];

export function FilterBar({
  searchTerm,
  onSearchTermChange,
  status,
  onStatusChange,
  priority,
  onPriorityChange,
  sortBy,
  onSortByChange,
  density,
  onDensityChange,
  searchInputRef,
}: FilterBarProps) {
  return (
    <section className="rounded-[2rem] border border-white/60 bg-white/80 p-4 shadow-soft backdrop-blur-xl sm:p-5">
      <div className="grid gap-4 xl:grid-cols-[1.45fr_0.8fr_0.8fr_0.85fr_auto] xl:items-end">
        <div className="space-y-1.5">
          <label htmlFor="queue-search" className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-500">
            Search
          </label>
          <div className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
            <Input
              ref={searchInputRef}
              id="queue-search"
              aria-label="Search queue"
              placeholder="Search title, owner, source, tags..."
              value={searchTerm}
              onChange={(event) => onSearchTermChange(event.target.value)}
              className="pl-11"
            />
          </div>
        </div>

        <label className="space-y-1.5">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-500">Status</span>
          <select
            aria-label="Filter by status"
            value={status}
            onChange={(event) => onStatusChange(event.target.value as ReviewStatus | 'All')}
            className={selectClassName}
          >
            <option value="All">All statuses</option>
            <option value="Open">Open</option>
            <option value="In Review">In Review</option>
            <option value="Resolved">Resolved</option>
          </select>
        </label>

        <label className="space-y-1.5">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-500">Priority</span>
          <select
            aria-label="Filter by priority"
            value={priority}
            onChange={(event) => onPriorityChange(event.target.value as ReviewPriority | 'All')}
            className={selectClassName}
          >
            <option value="All">All priorities</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </label>

        <label className="space-y-1.5">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-500">Sort by</span>
          <select
            aria-label="Sort queue"
            value={sortBy}
            onChange={(event) => onSortByChange(event.target.value as QueueSortOption)}
            className={selectClassName}
          >
            <option value="date">Date</option>
            <option value="score">Score</option>
          </select>
        </label>

        <div className="space-y-1.5">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-500">Density</span>
          <div className="inline-flex h-11 rounded-full border border-sand-200 bg-sand-50 p-1 shadow-[0_1px_0_rgba(255,255,255,0.75)]">
            {densityOptions.map((option) => {
              const isActive = density === option.value;

              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => onDensityChange(option.value)}
                  className={cn(
                    'inline-flex items-center gap-2 rounded-full px-3.5 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-900',
                    isActive ? 'bg-ink-900 text-sand-50 shadow-soft' : 'text-ink-600 hover:text-ink-900',
                  )}
                  aria-pressed={isActive}
                >
                  <Sparkles className="h-4 w-4" />
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-ink-500">
        <Filter className="h-3.5 w-3.5" />
        <span>Filters persist automatically. Use Cmd/Ctrl+K to jump straight into search.</span>
      </div>
    </section>
  );
}
