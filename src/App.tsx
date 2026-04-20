import { useEffect, useMemo, useRef } from 'react';
import { ArrowUpRight, Command, Search } from 'lucide-react';
import { Button } from './components/ui/Button';
import { Badge } from './components/ui/Badge';
import { FilterBar } from './components/queue/FilterBar';
import { QueueEmptyState } from './components/queue/QueueEmptyState';
import { QueueSkeleton } from './components/queue/QueueSkeleton';
import { QueueTable } from './components/queue/QueueTable';
import { ItemDrawer } from './components/details/ItemDrawer';
import { useQueueData } from './hooks/useQueueData';
import type { ReviewStatus } from './types/reviewItem';

export function App() {
  const searchInputRef = useRef<HTMLInputElement>(null);
  const {
    items,
    visibleItems,
    isLoading,
    selectedItem,
    preferences,
    setSearchTerm,
    setStatus,
    setPriority,
    setSortBy,
    setDensity,
    openItem,
    closeDrawer,
    resetPreferences,
    markReviewed,
    snoozeItem,
    escalateItem,
  } = useQueueData();

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const isShortcut = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k';

      if (!isShortcut) {
        return;
      }

      event.preventDefault();
      searchInputRef.current?.focus();
      searchInputRef.current?.select();
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const visibleCount = visibleItems.length;
  const totalCount = items.length;
  const summaryCounts = useMemo(() => {
    const counts: Record<ReviewStatus, number> = items.reduce(
      (accumulator, item) => {
        accumulator[item.status] += 1;
        return accumulator;
      },
      {
        Open: 0,
        'In Review': 0,
        Resolved: 0,
      },
    );

    return counts;
  }, [items]);

  return (
    <div className="relative min-h-screen overflow-hidden text-ink-900">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(188,147,82,0.22),_transparent_32%),radial-gradient(circle_at_top_right,_rgba(110,105,92,0.18),_transparent_28%),linear-gradient(180deg,_#fbf8f1_0%,_#f6f0e4_100%)]" />
      <div className="pointer-events-none absolute left-0 top-0 h-72 w-72 rounded-full bg-sand-200/40 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-80 w-80 rounded-full bg-ink-200/20 blur-3xl" />

      <main className="relative mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
        <section className="rounded-[2.5rem] border border-white/65 bg-white/65 px-5 py-6 shadow-soft backdrop-blur-2xl sm:px-8 sm:py-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone="accent">Signal Board</Badge>
                <Badge tone="neutral">{totalCount} items</Badge>
                <Badge tone="neutral">{visibleCount} visible</Badge>
                <Badge tone={preferences.density === 'compact' ? 'warning' : 'success'}>
                  {preferences.density === 'compact' ? 'Compact density' : 'Comfortable density'}
                </Badge>
              </div>
              <div className="space-y-3">
                <h1 className="font-display text-4xl font-bold tracking-tight text-ink-900 sm:text-5xl">
                  Review queue that stays readable under pressure.
                </h1>
                <p className="max-w-2xl text-base leading-7 text-ink-600 sm:text-lg">
                  Signal Board is a focused review surface for triaging noisy work, with persisted preferences, fast
                  client-side actions, and a drawer-driven detail flow that keeps the queue visible.
                </p>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-3 lg:min-w-[22rem] lg:grid-cols-1 xl:grid-cols-3">
              <div className="rounded-3xl border border-sand-200 bg-white/85 px-4 py-4 shadow-[0_12px_30px_rgba(32,23,13,0.06)]">
                <div className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-500">Open</div>
                <div className="mt-2 text-2xl font-bold text-ink-900">{summaryCounts.Open}</div>
              </div>
              <div className="rounded-3xl border border-sand-200 bg-white/85 px-4 py-4 shadow-[0_12px_30px_rgba(32,23,13,0.06)]">
                <div className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-500">In Review</div>
                <div className="mt-2 text-2xl font-bold text-ink-900">{summaryCounts['In Review']}</div>
              </div>
              <div className="rounded-3xl border border-sand-200 bg-white/85 px-4 py-4 shadow-[0_12px_30px_rgba(32,23,13,0.06)]">
                <div className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-500">Resolved</div>
                <div className="mt-2 text-2xl font-bold text-ink-900">{summaryCounts.Resolved}</div>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-ink-500">
            <span className="inline-flex items-center gap-2 rounded-full bg-sand-100 px-3 py-1.5 font-semibold text-ink-700">
              <Command className="h-4 w-4" />
              Cmd / Ctrl + K
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-sand-100 px-3 py-1.5 font-semibold text-ink-700">
              <Search className="h-4 w-4" />
              Search, filter, and sort in one pass
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-sand-100 px-3 py-1.5 font-semibold text-ink-700">
              <ArrowUpRight className="h-4 w-4" />
              Drawer keeps the list in view
            </span>
          </div>
        </section>

        <div className="mt-6 space-y-6">
          <FilterBar
            searchTerm={preferences.searchTerm}
            onSearchTermChange={setSearchTerm}
            status={preferences.status}
            onStatusChange={setStatus}
            priority={preferences.priority}
            onPriorityChange={setPriority}
            sortBy={preferences.sortBy}
            onSortByChange={setSortBy}
            density={preferences.density}
            onDensityChange={setDensity}
            searchInputRef={searchInputRef}
          />

          {isLoading ? (
            <QueueSkeleton />
          ) : visibleCount === 0 ? (
            <QueueEmptyState onReset={resetPreferences} />
          ) : (
            <QueueTable
              items={visibleItems}
              density={preferences.density}
              selectedItemId={selectedItem?.id ?? null}
              onSelectItem={openItem}
            />
          )}
        </div>
      </main>

      <ItemDrawer
        item={selectedItem}
        open={selectedItem !== null}
        onClose={closeDrawer}
        onMarkReviewed={markReviewed}
        onSnooze={snoozeItem}
        onEscalate={escalateItem}
      />
    </div>
  );
}
