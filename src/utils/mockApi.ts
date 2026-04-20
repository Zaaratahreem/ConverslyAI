import type { ReviewItem, ReviewPriority, ReviewStatus } from '../types/reviewItem';

const sources = ['Zendesk', 'Intercom', 'Gmail', 'Slack', 'Salesforce', 'Linear'];
const owners = ['Maya Chen', 'Jordan Patel', 'Priya Singh', 'Avery Lopez', 'Noah Kim', 'Sam Rivera', 'Tess Nguyen'];
const statusCycle: ReviewStatus[] = ['Open', 'In Review', 'Resolved'];
const priorityCycle: ReviewPriority[] = ['Low', 'Medium', 'High'];
const tagSets = [
  ['billing', 'enterprise'],
  ['bug', 'urgent', 'frontend'],
  ['feature-request'],
  ['ops', 'sla'],
  ['support', 'vip', 'mobile'],
  ['security', 'review'],
  ['workflow', 'handoff'],
  ['latency', 'backend'],
  ['onboarding', 'education'],
  ['copy', 'content'],
];

const subjects = [
  'invoice mismatch in quarterly renewal',
  'customer asks for a workflow export',
  'multiple login failures after SSO change',
  'enterprise plan upgrade with delayed approval',
  'editor autosave complaint from power user',
  'refund request that bounced between teams',
  'mobile notification settings not persisting',
  'account owner transfer during merger review',
  'new compliance document needs a response',
  'ambiguous product feedback from a strategic account',
];

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function buildTitle(index: number): string {
  const subject = subjects[index % subjects.length];

  if (index % 9 === 0) {
    return `Priority review required for ${subject} and an unusually long follow-up trail that needs to stay visible across the entire queue without collapsing into an unreadable single-line sentence`;
  }

  if (index % 7 === 0) {
    return `Escalation: ${subject}`;
  }

  if (index % 5 === 0) {
    return `Customer request around ${subject}`;
  }

  return `Review ${index + 1}: ${subject}`;
}

function buildSummary(index: number): string {
  const subject = subjects[index % subjects.length];
  const source = sources[index % sources.length];
  const owner = owners[index % owners.length];

  if (index % 6 === 0) {
    return `This case was surfaced by ${source} and needs a careful pass because the note thread includes conflicting context, an expected owner handoff, and one unresolved dependency that keeps showing up in follow-up messages.`;
  }

  if (index % 4 === 0) {
    return `The request came from ${owner} via ${source} and references ${subject}. The queue item is intentionally messy so the team can test how the surface behaves when summaries run long and the data is only partially complete.`;
  }

  return `Action required for ${subject}. The support trail originated in ${source}, and the next reviewer should confirm scope, validate the response, and close the loop if no other dependency is blocking the case.`;
}

function buildTags(index: number): string[] {
  if (index % 5 === 0) {
    return [];
  }

  const tags = tagSets[index % tagSets.length];

  if (index % 8 === 0) {
    return tags.slice(0, 2);
  }

  return tags;
}

function buildScore(index: number, priority: ReviewPriority): number {
  const baseScore = priority === 'High' ? 74 : priority === 'Medium' ? 56 : 38;
  const variation = (index * 7) % 23;
  return clamp(baseScore + variation, 0, 100);
}

function buildDataset(): ReviewItem[] {
  const createdAtBase = new Date('2026-04-21T10:00:00.000Z').getTime();

  return Array.from({ length: 40 }, (_, index) => {
    const status = statusCycle[index % statusCycle.length];
    const priority = priorityCycle[index % priorityCycle.length];
    const owner = index % 6 === 0 ? null : owners[index % owners.length];
    const createdAt = new Date(createdAtBase - index * 86_400_000 - (index % 4) * 3_600_000).toISOString();

    return {
      id: `item-${index + 1}`,
      title: buildTitle(index),
      summary: buildSummary(index),
      status,
      priority,
      source: sources[index % sources.length],
      owner,
      tags: buildTags(index),
      createdAt,
      score: buildScore(index, priority),
    };
  });
}

const dataset = buildDataset();

export function fetchReviewItems(): Promise<ReviewItem[]> {
  const delay = 400 + Math.floor(Math.random() * 301);

  return new Promise((resolve) => {
    window.setTimeout(() => {
      resolve(
        dataset.map((item) => ({
          ...item,
          tags: [...item.tags],
        })),
      );
    }, delay);
  });
}
