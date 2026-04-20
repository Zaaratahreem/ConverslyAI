export type ReviewStatus = 'Open' | 'In Review' | 'Resolved';
export type ReviewPriority = 'Low' | 'Medium' | 'High';
export type QueueDensity = 'comfortable' | 'compact';
export type QueueSortOption = 'date' | 'score';

export interface ReviewItem {
  id: string;
  title: string;
  summary: string;
  status: ReviewStatus;
  priority: ReviewPriority;
  source: string;
  owner: string | null;
  tags: string[];
  createdAt: string;
  score: number;
}
