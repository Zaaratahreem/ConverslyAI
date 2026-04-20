import { useEffect, useMemo, useState } from 'react';
import { fetchReviewItems } from '../utils/mockApi';
import type {
  QueueDensity,
  QueueSortOption,
  ReviewItem,
  ReviewPriority,
  ReviewStatus,
} from '../types/reviewItem';

export interface QueuePreferences {
  searchTerm: string;
  status: ReviewStatus | 'All';
  priority: ReviewPriority | 'All';
  sortBy: QueueSortOption;
  density: QueueDensity;
}

interface QueueDataResult {
  items: ReviewItem[];
  visibleItems: ReviewItem[];
  isLoading: boolean;
  selectedItem: ReviewItem | null;
  preferences: QueuePreferences;
  setSearchTerm: (value: string) => void;
  setStatus: (value: QueuePreferences['status']) => void;
  setPriority: (value: QueuePreferences['priority']) => void;
  setSortBy: (value: QueueSortOption) => void;
  setDensity: (value: QueueDensity) => void;
  openItem: (itemId: string) => void;
  closeDrawer: () => void;
  resetPreferences: () => void;
  markReviewed: () => void;
  snoozeItem: () => void;
  escalateItem: () => void;
}

const STORAGE_KEY = 'signal-board.preferences.v1';
const DEFAULT_PREFERENCES: QueuePreferences = {
  searchTerm: '',
  status: 'All',
  priority: 'All',
  sortBy: 'date',
  density: 'comfortable',
};

function isStatus(value: unknown): value is ReviewStatus {
  return value === 'Open' || value === 'In Review' || value === 'Resolved';
}

function isPriority(value: unknown): value is ReviewPriority {
  return value === 'Low' || value === 'Medium' || value === 'High';
}

function isSortOption(value: unknown): value is QueueSortOption {
  return value === 'date' || value === 'score';
}

function isDensity(value: unknown): value is QueueDensity {
  return value === 'comfortable' || value === 'compact';
}

function normalizeStatus(value: unknown): QueuePreferences['status'] {
  if (value === 'All' || isStatus(value)) {
    return value;
  }

  return DEFAULT_PREFERENCES.status;
}

function normalizePriority(value: unknown): QueuePreferences['priority'] {
  if (value === 'All' || isPriority(value)) {
    return value;
  }

  return DEFAULT_PREFERENCES.priority;
}

function readPreferences(): QueuePreferences {
  if (typeof window === 'undefined') {
    return DEFAULT_PREFERENCES;
  }

  const rawPreferences = window.localStorage.getItem(STORAGE_KEY);

  if (rawPreferences === null) {
    return DEFAULT_PREFERENCES;
  }

  try {
    const parsed: unknown = JSON.parse(rawPreferences);

    if (typeof parsed === 'object' && parsed !== null) {
      const candidate = parsed as {
        searchTerm?: unknown;
        status?: unknown;
        priority?: unknown;
        sortBy?: unknown;
        density?: unknown;
      };

      const status = normalizeStatus(candidate.status);
      const priority = normalizePriority(candidate.priority);
      const sortBy = isSortOption(candidate.sortBy) ? candidate.sortBy : DEFAULT_PREFERENCES.sortBy;
      const density = isDensity(candidate.density) ? candidate.density : DEFAULT_PREFERENCES.density;

      return {
        searchTerm: typeof candidate.searchTerm === 'string' ? candidate.searchTerm : DEFAULT_PREFERENCES.searchTerm,
        status,
        priority,
        sortBy,
        density,
      };
    }
  } catch {
    return DEFAULT_PREFERENCES;
  }

  return DEFAULT_PREFERENCES;
}

function matchesSearch(item: ReviewItem, searchTerm: string): boolean {
  if (searchTerm.trim().length === 0) {
    return true;
  }

  const normalizedSearch = searchTerm.toLowerCase();
  const searchableText = [item.title, item.summary, item.source, item.owner ?? '', item.tags.join(' ')].join(' ').toLowerCase();

  return searchableText.includes(normalizedSearch);
}

function applyScoreAdjustment(score: number, delta: number): number {
  return Math.min(100, Math.max(0, score + delta));
}

export function useQueueData(): QueueDataResult {
  const [items, setItems] = useState<ReviewItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [preferences, setPreferences] = useState<QueuePreferences>(() => readPreferences());

  useEffect(() => {
    let isActive = true;

    void fetchReviewItems().then((fetchedItems) => {
      if (isActive) {
        setItems(fetchedItems);
        setIsLoading(false);
      }
    });

    return () => {
      isActive = false;
    };
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences));
  }, [preferences]);

  const visibleItems = useMemo(() => {
    const filteredItems = items.filter((item) => {
      const matchesStatus = preferences.status === 'All' || item.status === preferences.status;
      const matchesPriority = preferences.priority === 'All' || item.priority === preferences.priority;
      return matchesStatus && matchesPriority && matchesSearch(item, preferences.searchTerm);
    });

    return filteredItems.sort((left, right) => {
      if (preferences.sortBy === 'score') {
        return right.score - left.score;
      }

      return new Date(right.createdAt).getTime() - new Date(left.createdAt).getTime();
    });
  }, [items, preferences.priority, preferences.searchTerm, preferences.sortBy, preferences.status]);

  const selectedItem = useMemo(
    () => items.find((item) => item.id === selectedItemId) ?? null,
    [items, selectedItemId],
  );

  function updateItem(itemId: string, updater: (item: ReviewItem) => ReviewItem): void {
    setItems((currentItems) => currentItems.map((item) => (item.id === itemId ? updater(item) : item)));
  }

  function openItem(itemId: string): void {
    setSelectedItemId(itemId);
  }

  function closeDrawer(): void {
    setSelectedItemId(null);
  }

  function setPreference<K extends keyof QueuePreferences>(key: K, value: QueuePreferences[K]): void {
    setPreferences((currentPreferences) => ({ ...currentPreferences, [key]: value }));
  }

  function resetPreferences(): void {
    setPreferences(DEFAULT_PREFERENCES);
  }

  function markReviewed(): void {
    if (selectedItem === null) {
      return;
    }

    updateItem(selectedItem.id, (item) => ({
      ...item,
      status: 'Resolved',
      score: applyScoreAdjustment(item.score, 4),
    }));
  }

  function snoozeItem(): void {
    if (selectedItem === null) {
      return;
    }

    updateItem(selectedItem.id, (item) => ({
      ...item,
      status: 'Open',
      score: applyScoreAdjustment(item.score, -6),
    }));
  }

  function escalateItem(): void {
    if (selectedItem === null) {
      return;
    }

    updateItem(selectedItem.id, (item) => ({
      ...item,
      status: 'In Review',
      priority: 'High',
      score: applyScoreAdjustment(item.score, 10),
    }));
  }

  return {
    items,
    visibleItems,
    isLoading,
    selectedItem,
    preferences,
    setSearchTerm: (value: string) => setPreference('searchTerm', value),
    setStatus: (value: QueuePreferences['status']) => setPreference('status', value),
    setPriority: (value: QueuePreferences['priority']) => setPreference('priority', value),
    setSortBy: (value: QueueSortOption) => setPreference('sortBy', value),
    setDensity: (value: QueueDensity) => setPreference('density', value),
    openItem,
    closeDrawer,
    resetPreferences,
    markReviewed,
    snoozeItem,
    escalateItem,
  };
}
