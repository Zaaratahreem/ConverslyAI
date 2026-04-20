import { SearchX } from 'lucide-react';
import { Button } from '../ui/Button';

interface QueueEmptyStateProps {
  onReset: () => void;
}

export function QueueEmptyState({ onReset }: QueueEmptyStateProps) {
  return (
    <section className="rounded-[2rem] border border-dashed border-sand-300 bg-white/70 px-6 py-16 text-center shadow-soft backdrop-blur-xl sm:px-10">
      <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-sand-100 text-ink-900">
        <SearchX className="h-8 w-8" />
      </div>
      <h2 className="font-display text-2xl font-bold tracking-tight text-ink-900 sm:text-3xl">No results found</h2>
      <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-ink-600 sm:text-base">
        Your search or filters are too narrow for the current queue. Reset the filters or broaden the search to bring the
        items back into view.
      </p>
      <div className="mt-6 flex justify-center">
        <Button variant="secondary" onClick={onReset}>
          Clear filters
        </Button>
      </div>
    </section>
  );
}
