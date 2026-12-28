import './styles/main.css';
import { GOAL_STACKS } from './data/stacks';
import type { CategoryId } from './data/types';
import {
  filterCatalog,
  getCategoryCounts,
  renderActiveStackPanel,
  renderLibraryGrid,
  renderLibraryMeta,
  renderLibraryPills,
  renderShell,
  setCopyFeedback,
} from './ui/render';
import {
  buildShareableUrl,
  parseInitialState,
  syncUrlWithState,
  type AccessFilter,
  type AppState,
  type LibraryCategoryFilter,
  type PlatformFilter,
} from './ui/urlState';

const appRoot = document.getElementById('app');

if (!appRoot) {
  throw new Error('Root element #app not found');
}

const categoryCounts = getCategoryCounts();
let state: AppState = parseInitialState();

appRoot.innerHTML = renderShell(state);

function updateStackView(): void {
  const tabs = appRoot!.querySelectorAll<HTMLButtonElement>('[data-stack-tab]');
  tabs.forEach((tab) => {
    const id = tab.dataset.stackTab as CategoryId;
    const isActive = id === state.activeStack;
    tab.classList.toggle('is-active', isActive);
    tab.setAttribute('aria-selected', isActive ? 'true' : 'false');
  });

  const panel = document.getElementById('stack-panel');
  if (panel) {
    panel.setAttribute('aria-labelledby', `tab-${state.activeStack}`);
    panel.innerHTML = renderActiveStackPanel(state, categoryCounts);
  }
}

function updateLibraryView(): void {
  const pillsEl = document.getElementById('library-pills');
  const metaEl = document.getElementById('library-meta');
  const gridEl = document.getElementById('library-grid');
  const accessSelect = document.getElementById('access-filter') as HTMLSelectElement | null;
  const platformSelect = document.getElementById('platform-filter') as HTMLSelectElement | null;
  const searchInput = document.getElementById('library-search') as HTMLInputElement | null;

  if (pillsEl) {
    pillsEl.innerHTML = renderLibraryPills(state, categoryCounts);
  }
  if (accessSelect && accessSelect.value !== state.accessFilter) {
    accessSelect.value = state.accessFilter;
  }
  if (platformSelect && platformSelect.value !== state.platformFilter) {
    platformSelect.value = state.platformFilter;
  }
  if (searchInput && searchInput.value !== state.query) {
    searchInput.value = state.query;
  }

  const filtered = filterCatalog(state);
  if (metaEl) {
    metaEl.innerHTML = renderLibraryMeta(state, filtered.length);
  }
  if (gridEl) {
    gridEl.innerHTML = renderLibraryGrid(state);
  }
}

function setState(patch: Partial<AppState>, targets: { stack?: boolean; library?: boolean }): void {
  state = { ...state, ...patch };
  syncUrlWithState(state);
  if (targets.stack) updateStackView();
  if (targets.library) updateLibraryView();
}

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // fallback below
  }

  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  const ok = document.execCommand('copy');
  document.body.removeChild(textarea);
  return ok;
}

// Click delegation
appRoot.addEventListener('click', async (event) => {
  const target = event.target as HTMLElement | null;
  if (!target) return;

  // 1. Category stack tab
  const tabBtn = target.closest<HTMLButtonElement>('[data-stack-tab]');
  if (tabBtn) {
    const nextStack = tabBtn.dataset.stackTab as CategoryId;
    if (nextStack !== state.activeStack) {
      setState({ activeStack: nextStack, expandedStepKey: null }, { stack: true });
    }
    return;
  }

  // 2. Footer stack quick link
  const footerStack = target.closest<HTMLAnchorElement>('[data-footer-stack]');
  if (footerStack) {
    event.preventDefault();
    const nextStack = footerStack.dataset.footerStack as CategoryId;
    setState({ activeStack: nextStack, expandedStepKey: null }, { stack: true });
    document.getElementById('stacks')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return;
  }

  // 3. Toggle workflow step alternatives
  const altToggle = target.closest<HTMLButtonElement>('[data-toggle-step]');
  if (altToggle) {
    const key = altToggle.dataset.toggleStep ?? null;
    const nextExpanded = state.expandedStepKey === key ? null : key;
    state = { ...state, expandedStepKey: nextExpanded };
    updateStackView();
    return;
  }

  // 4. Jump from left stack card to filtered library
  const filterCatBtn = target.closest<HTMLButtonElement>('[data-filter-category]');
  if (filterCatBtn) {
    const cat = filterCatBtn.dataset.filterCategory as CategoryId;
    setState({ libraryCategory: cat }, { library: true });
    document.getElementById('library')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return;
  }

  // 5. Library category pill
  const pillBtn = target.closest<HTMLButtonElement>('[data-library-cat]');
  if (pillBtn) {
    const cat = pillBtn.dataset.libraryCat as LibraryCategoryFilter;
    setState({ libraryCategory: cat }, { library: true });
    return;
  }

  // 6. Reset filters
  const resetBtn = target.closest<HTMLButtonElement>('[data-reset-filters]');
  if (resetBtn) {
    setState(
      {
        libraryCategory: 'all',
        accessFilter: 'all',
        platformFilter: 'all',
        query: '',
      },
      { library: true }
    );
    return;
  }

  // 7. Copy shareable stack link
  const copyStackBtn = target.closest<HTMLButtonElement>('[data-copy-stack]');
  if (copyStackBtn) {
    const shareUrl = buildShareableUrl(state, { stackOnly: true });
    await copyText(shareUrl);
    setCopyFeedback(copyStackBtn, 'Share stack');
    return;
  }

  // 8. Copy shareable filtered library view link
  const copyLibraryBtn = target.closest<HTMLButtonElement>('[data-copy-library]');
  if (copyLibraryBtn) {
    const shareUrl = buildShareableUrl(state, { stackOnly: false, includeLibraryAnchor: true });
    await copyText(shareUrl);
    setCopyFeedback(copyLibraryBtn, 'Copy view link');
    return;
  }
});

// Input & filter events
appRoot.addEventListener('input', (event) => {
  const target = event.target as HTMLElement | null;
  if (target?.id === 'library-search') {
    const value = (target as HTMLInputElement).value;
    setState({ query: value }, { library: true });
  }
});

appRoot.addEventListener('change', (event) => {
  const target = event.target as HTMLElement | null;
  if (!target) return;

  if (target.id === 'access-filter') {
    setState({ accessFilter: (target as HTMLSelectElement).value as AccessFilter }, { library: true });
  } else if (target.id === 'platform-filter') {
    setState(
      { platformFilter: (target as HTMLSelectElement).value as PlatformFilter },
      { library: true }
    );
  }
});

// Keyboard accessibility: Arrow keys on category tabs + '/' shortcut for search
document.addEventListener('keydown', (event) => {
  const activeEl = document.activeElement as HTMLElement | null;

  if (
    event.key === '/' &&
    activeEl &&
    activeEl.tagName !== 'INPUT' &&
    activeEl.tagName !== 'TEXTAREA' &&
    activeEl.tagName !== 'SELECT'
  ) {
    event.preventDefault();
    const search = document.getElementById('library-search') as HTMLInputElement | null;
    if (search) {
      search.focus();
      search.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    return;
  }

  if (activeEl?.matches('[data-stack-tab]') && (event.key === 'ArrowRight' || event.key === 'ArrowLeft')) {
    event.preventDefault();
    const ids = GOAL_STACKS.map((s) => s.id);
    const currentIndex = ids.indexOf(state.activeStack);
    const delta = event.key === 'ArrowRight' ? 1 : -1;
    const nextId = ids[(currentIndex + delta + ids.length) % ids.length];
    setState({ activeStack: nextId, expandedStepKey: null }, { stack: true });
    document.getElementById(`tab-${nextId}`)?.focus();
  }
});
