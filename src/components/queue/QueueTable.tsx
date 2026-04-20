import { ArrowUpRight, CalendarDays, FileText, Tag, UserRound } from 'lucide-react';
import type { QueueDensity, ReviewItem } from '../../types/reviewItem';
import { cn } from '../../utils/cn';
import { Badge } from '../ui/Badge';

interface QueueTableProps {
  items: ReviewItem[];
  density: QueueDensity;
  selectedItemId: string | null;
  onSelectItem: (itemId: string) => void;
}

function formatDateLabel(dateValue: string): string {
  return new Intl.DateTimeFormat('en', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(dateValue));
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

function scoreTone(score: number): 'neutral' | 'warning' | 'success' {
  if (score >= 75) {
    return 'success';
  }

  if (score >= 50) {
    return 'warning';
  }

  return 'neutral';
}

export function QueueTable({ items, density, selectedItemId, onSelectItem }: QueueTableProps) {
  const rowPadding = density === 'compact' ? 'py-3' : 'py-4';
  const titleLineClamp = density === 'compact' ? 'line-clamp-1' : 'line-clamp-2';

  return (
    <section className="overflow-hidden rounded-[2rem] border border-white/60 bg-white/80 shadow-soft backdrop-blur-xl">
      <div className="hidden md:block">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-sand-100">
            <thead className="bg-sand-50/80">
              <tr className="text-left text-xs font-semibold uppercase tracking-[0.18em] text-ink-500">
                <th className="px-5 py-4">Issue</th>
                <th className="px-3 py-4">Status</th>
                <th className="px-3 py-4">Priority</th>
                <th className="px-3 py-4">Owner</th>
                <th className="px-3 py-4">Score</th>
                <th className="px-3 py-4">Date</th>
                <th className="px-3 py-4 xl:table-cell">Source</th>
                <th className="px-3 py-4 xl:table-cell">Tags</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-sand-100 bg-white/75">
              {items.map((item) => {
                const isSelected = item.id === selectedItemId;

                return (
                  <tr key={item.id} className={cn('transition hover:bg-sand-50/80', isSelected && 'bg-sand-50/90')}>
                    <td className={cn('px-5', rowPadding, 'align-top')}>
                      <button
                        type="button"
                        onClick={() => onSelectItem(item.id)}
                        className="group block w-full text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-900"
                      >
                        <div className="flex items-start gap-3">
                          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-ink-900 text-sand-50">
                            <FileText className="h-4 w-4" />
                          </div>
                          <div className="min-w-0 flex-1 space-y-1">
                            <div className={cn('text-sm font-semibold text-ink-900 group-hover:text-ink-700', titleLineClamp)}>
                              {item.title}
                            </div>
                            <p className="line-clamp-2 text-sm leading-6 text-ink-600">{item.summary}</p>
                          </div>
                          <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-ink-400 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink-900" />
                        </div>
                      </button>
                    </td>
                    <td className={cn('px-3', rowPadding, 'align-top')}>
                      <Badge tone={statusTone(item.status)}>{item.status}</Badge>
                    </td>
                    <td className={cn('px-3', rowPadding, 'align-top')}>
                      <Badge tone={priorityTone(item.priority)}>{item.priority}</Badge>
                    </td>
                    <td className={cn('px-3', rowPadding, 'align-top')}>
                      <div className="inline-flex items-center gap-2 text-sm text-ink-700">
                        <UserRound className="h-4 w-4 text-ink-400" />
                        {item.owner ?? 'Unassigned'}
                      </div>
                    </td>
                    <td className={cn('px-3', rowPadding, 'align-top')}>
                      <Badge tone={scoreTone(item.score)}>{item.score}</Badge>
                    </td>
                    <td className={cn('px-3', rowPadding, 'align-top')}>
                      <div className="inline-flex items-center gap-2 text-sm text-ink-700">
                        <CalendarDays className="h-4 w-4 text-ink-400" />
                        {formatDateLabel(item.createdAt)}
                      </div>
                    </td>
                    <td className={cn('hidden px-3', rowPadding, 'align-top xl:table-cell')}>
                      <span className="text-sm text-ink-700">{item.source}</span>
                    </td>
                    <td className={cn('hidden px-3', rowPadding, 'align-top xl:table-cell')}>
                      <div className="flex flex-wrap gap-2">
                        {item.tags.length > 0 ? (
                          item.tags.map((tag) => (
                            <span
                              key={tag}
                              className="inline-flex items-center gap-1 rounded-full bg-sand-100 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-600"
                            >
                              <Tag className="h-3 w-3" />
                              {tag}
                            </span>
                          ))
                        ) : (
                          <span className="text-sm text-ink-400">No tags</span>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="space-y-3 p-4 md:hidden">
        {items.map((item) => {
          const isSelected = item.id === selectedItemId;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectItem(item.id)}
              className={cn(
                'w-full rounded-3xl border text-left transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-900',
                isSelected ? 'border-ink-900 bg-sand-50 shadow-soft' : 'border-sand-200 bg-white/90 hover:bg-sand-50/80',
                rowPadding,
                'px-4',
              )}
            >
              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-ink-900 text-sand-50">
                  <FileText className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1 space-y-2">
                  <div className={cn('text-sm font-semibold text-ink-900', titleLineClamp)}>{item.title}</div>
                  <p className="text-sm leading-6 text-ink-600">{item.summary}</p>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge tone={statusTone(item.status)}>{item.status}</Badge>
                    <Badge tone={priorityTone(item.priority)}>{item.priority}</Badge>
                    <Badge tone={scoreTone(item.score)}>{item.score}</Badge>
                  </div>
                  <div className="grid grid-cols-1 gap-2 text-sm text-ink-700 sm:grid-cols-2">
                    <span className="inline-flex items-center gap-2">
                      <UserRound className="h-4 w-4 text-ink-400" />
                      {item.owner ?? 'Unassigned'}
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <CalendarDays className="h-4 w-4 text-ink-400" />
                      {formatDateLabel(item.createdAt)}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {item.tags.length > 0 ? (
                      item.tags.map((tag) => (
                        <span key={tag} className="rounded-full bg-sand-100 px-2.5 py-1 text-xs font-semibold text-ink-600">
                          #{tag}
                        </span>
                      ))
                    ) : (
                      <span className="text-xs uppercase tracking-[0.18em] text-ink-400">No tags</span>
                    )}
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
