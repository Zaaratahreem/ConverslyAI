import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AlertTriangle, CalendarDays, Clock3, ShieldAlert, Sparkles, X } from 'lucide-react';
import type { ReviewItem } from '../../types/reviewItem';
import { cn } from '../../utils/cn';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';

interface ItemDrawerProps {
  item: ReviewItem | null;
  open: boolean;
  onClose: () => void;
  onMarkReviewed: () => void;
  onSnooze: () => void;
  onEscalate: () => void;
}

function formatDateTime(value: string): string {
  return new Intl.DateTimeFormat('en', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date(value));
}

function statusTone(status: ReviewItem['status']): 'neutral' | 'warning' | 'success' {
  if (status === 'Open') {
    return 'warning';
  }

  if (status === 'Resolved') {
    return 'success';
  }

  return 'neutral';
}

function priorityTone(priority: ReviewItem['priority']): 'neutral' | 'warning' | 'danger' {
  if (priority === 'High') {
    return 'danger';
  }

  if (priority === 'Medium') {
    return 'warning';
  }

  return 'neutral';
}

export function ItemDrawer({ item, open, onClose, onMarkReviewed, onSnooze, onEscalate }: ItemDrawerProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };

    mediaQuery.addEventListener('change', handleChange);

    return () => {
      mediaQuery.removeEventListener('change', handleChange);
    };
  }, []);

  useEffect(() => {
    if (!open) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose, open]);

  if (!open || item === null || typeof document === 'undefined') {
    return null;
  }

  return createPortal(
    <div className="fixed inset-0 z-50">
      <button
        type="button"
        aria-label="Close details drawer"
        className={cn(
          'absolute inset-0 bg-ink-900/55 opacity-100 backdrop-blur-[2px] transition-opacity',
          prefersReducedMotion ? 'transition-none' : 'duration-200 ease-out',
        )}
        onClick={onClose}
      />
      <aside className="absolute inset-y-0 right-0 flex w-full max-w-2xl justify-end p-0 sm:p-3">
        <div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="item-drawer-title"
          aria-describedby="item-drawer-summary"
          className={cn(
            'flex h-full w-full flex-col overflow-hidden border-l border-sand-100 bg-[#fcf9f2] shadow-[0_24px_80px_rgba(19,14,8,0.3)] sm:rounded-[2rem] sm:border sm:border-sand-200',
            prefersReducedMotion
              ? 'translate-x-0'
              : 'transform transition-transform duration-300 ease-out motion-reduce:transition-none motion-reduce:transform-none',
            open ? 'translate-x-0' : 'translate-x-full',
          )}
        >
          <header className="flex items-start justify-between gap-4 border-b border-sand-200 px-5 py-5 sm:px-6">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone={statusTone(item.status)}>{item.status}</Badge>
                <Badge tone={priorityTone(item.priority)}>{item.priority}</Badge>
                <Badge tone="accent">Score {item.score}</Badge>
              </div>
              <h2 id="item-drawer-title" className="font-display text-2xl font-bold tracking-tight text-ink-900 sm:text-[2rem]">
                {item.title}
              </h2>
            </div>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-sand-200 bg-white text-ink-600 transition hover:bg-sand-50 hover:text-ink-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-900"
              aria-label="Close drawer"
            >
              <X className="h-4 w-4" />
            </button>
          </header>

          <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
            <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
              <section className="space-y-5">
                <div className="rounded-3xl border border-sand-200 bg-white p-5 shadow-[0_12px_30px_rgba(32,23,13,0.06)]">
                  <p id="item-drawer-summary" className="text-base leading-7 text-ink-700 sm:text-[1.05rem]">
                    {item.summary}
                  </p>
                </div>

                <div className="rounded-3xl border border-sand-200 bg-white p-5 shadow-[0_12px_30px_rgba(32,23,13,0.06)]">
                  <h3 className="font-display text-lg font-bold text-ink-900">Client-only actions</h3>
                  <p className="mt-2 text-sm leading-6 text-ink-600">
                    These controls update the local queue state immediately. No network request is made, which keeps the
                    experience fast while still letting reviewers move the item forward.
                  </p>
                  <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                    <Button onClick={onMarkReviewed}>
                      <Sparkles className="h-4 w-4" />
                      Mark Reviewed
                    </Button>
                    <Button variant="secondary" onClick={onSnooze}>
                      <Clock3 className="h-4 w-4" />
                      Snooze
                    </Button>
                    <Button variant="danger" onClick={onEscalate}>
                      <AlertTriangle className="h-4 w-4" />
                      Escalate
                    </Button>
                  </div>
                </div>
              </section>

              <aside className="space-y-4">
                <div className="rounded-3xl border border-sand-200 bg-white p-5 shadow-[0_12px_30px_rgba(32,23,13,0.06)]">
                  <h3 className="font-display text-lg font-bold text-ink-900">Metadata</h3>
                  <dl className="mt-4 space-y-4 text-sm">
                    <div className="flex items-start justify-between gap-4 border-b border-sand-100 pb-3">
                      <dt className="text-ink-500">Source</dt>
                      <dd className="font-semibold text-ink-900">{item.source}</dd>
                    </div>
                    <div className="flex items-start justify-between gap-4 border-b border-sand-100 pb-3">
                      <dt className="text-ink-500">Owner</dt>
                      <dd className="font-semibold text-ink-900">{item.owner ?? 'Unassigned'}</dd>
                    </div>
                    <div className="flex items-start justify-between gap-4 border-b border-sand-100 pb-3">
                      <dt className="text-ink-500">Created</dt>
                      <dd className="inline-flex items-center gap-2 font-semibold text-ink-900">
                        <CalendarDays className="h-4 w-4 text-ink-400" />
                        {formatDateTime(item.createdAt)}
                      </dd>
                    </div>
                    <div className="flex items-start justify-between gap-4 border-b border-sand-100 pb-3">
                      <dt className="text-ink-500">Score</dt>
                      <dd className="font-semibold text-ink-900">{item.score}/100</dd>
                    </div>
                  </dl>
                </div>

                <div className="rounded-3xl border border-sand-200 bg-white p-5 shadow-[0_12px_30px_rgba(32,23,13,0.06)]">
                  <h3 className="font-display text-lg font-bold text-ink-900">Tags</h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.tags.length > 0 ? (
                      item.tags.map((tag) => (
                        <span key={tag} className="inline-flex items-center gap-2 rounded-full bg-sand-100 px-3 py-1.5 text-sm font-semibold text-ink-700">
                          <ShieldAlert className="h-3.5 w-3.5 text-ink-400" />
                          {tag}
                        </span>
                      ))
                    ) : (
                      <p className="text-sm text-ink-500">This item currently has no tags attached.</p>
                    )}
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </aside>
    </div>,
    document.body,
  );
}
