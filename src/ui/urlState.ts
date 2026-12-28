import type { AccessCategory, CategoryId, Platform } from '../data/types';

export type LibraryCategoryFilter = 'all' | CategoryId;
export type AccessFilter = 'all' | AccessCategory;
export type PlatformFilter = 'all' | Platform;

export interface AppState {
  activeStack: CategoryId;
  libraryCategory: LibraryCategoryFilter;
  accessFilter: AccessFilter;
  platformFilter: PlatformFilter;
  query: string;
  expandedStepKey: string | null;
}

const VALID_CATEGORIES = new Set<CategoryId>([
  '3d-worlds',
  'film-motion',
  'design-illustration',
  'game-development',
]);

const VALID_ACCESS = new Set<AccessCategory>([
  'open-source',
  'cc0',
  'free-no-paid',
  'free-with-paid',
]);

const VALID_PLATFORMS = new Set<Platform>([
  'Windows',
  'macOS',
  'Linux',
  'Web',
  'Android',
]);

export function parseInitialState(): AppState {
  const params = new URLSearchParams(window.location.search);
  const stackParam = params.get('stack') as CategoryId | null;
  const catParam = params.get('cat');
  const accessParam = params.get('access') as AccessCategory | null;
  const platformParam = params.get('platform') as Platform | null;
  const queryParam = params.get('q') ?? '';

  const activeStack: CategoryId =
    stackParam && VALID_CATEGORIES.has(stackParam) ? stackParam : '3d-worlds';

  const libraryCategory: LibraryCategoryFilter =
    catParam && VALID_CATEGORIES.has(catParam as CategoryId)
      ? (catParam as CategoryId)
      : 'all';

  const accessFilter: AccessFilter =
    accessParam && VALID_ACCESS.has(accessParam) ? accessParam : 'all';

  const platformFilter: PlatformFilter =
    platformParam && VALID_PLATFORMS.has(platformParam) ? platformParam : 'all';

  return {
    activeStack,
    libraryCategory,
    accessFilter,
    platformFilter,
    query: queryParam.trim(),
    expandedStepKey: null,
  };
}

export function buildShareableUrl(
  state: AppState,
  options?: { stackOnly?: boolean; includeLibraryAnchor?: boolean }
): string {
  const url = new URL(window.location.href);
  url.search = '';
  url.hash = '';

  url.searchParams.set('stack', state.activeStack);

  if (!options?.stackOnly) {
    if (state.libraryCategory !== 'all') {
      url.searchParams.set('cat', state.libraryCategory);
    }
    if (state.accessFilter !== 'all') {
      url.searchParams.set('access', state.accessFilter);
    }
    if (state.platformFilter !== 'all') {
      url.searchParams.set('platform', state.platformFilter);
    }
    if (state.query.trim()) {
      url.searchParams.set('q', state.query.trim());
    }
  }

  if (options?.includeLibraryAnchor) {
    url.hash = 'library';
  }

  return url.toString();
}

export function syncUrlWithState(state: AppState): void {
  const url = new URL(window.location.href);
  const params = new URLSearchParams();

  if (state.activeStack !== '3d-worlds') {
    params.set('stack', state.activeStack);
  }
  if (state.libraryCategory !== 'all') {
    params.set('cat', state.libraryCategory);
  }
  if (state.accessFilter !== 'all') {
    params.set('access', state.accessFilter);
  }
  if (state.platformFilter !== 'all') {
    params.set('platform', state.platformFilter);
  }
  if (state.query.trim()) {
    params.set('q', state.query.trim());
  }

  const nextSearch = params.toString();
  url.search = nextSearch ? `?${nextSearch}` : '';
  window.history.replaceState(null, '', url.toString());
}
