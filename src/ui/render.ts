import { CATALOG } from '../data/catalog';
import { SITE_CONFIG } from '../data/config';
import { GOAL_STACKS } from '../data/stacks';
import type { AccessCategory, CategoryId, Platform, Resource } from '../data/types';
import {
  arrowUpRightSvg,
  brandMarkSvg,
  categoryIconSvg,
  checkIconSvg,
  externalLinkSvg,
  linkIconSvg,
  searchIconSvg,
  toolIconSvg,
} from './icons';
import type { AppState } from './urlState';

const RESOURCE_BY_ID = new Map<string, Resource>(CATALOG.map((item) => [item.id, item]));

const CATEGORY_LABELS: Record<CategoryId, string> = {
  '3d-worlds': '3D & Worlds',
  'film-motion': 'Film & Motion',
  'design-illustration': 'Design & Illustration',
  'game-development': 'Game Development',
};

const ALL_PLATFORMS: Platform[] = ['Windows', 'macOS', 'Linux', 'Web', 'Android'];

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function getCategoryCounts(): Record<CategoryId, number> {
  const counts: Record<CategoryId, number> = {
    '3d-worlds': 0,
    'film-motion': 0,
    'design-illustration': 0,
    'game-development': 0,
  };
  for (const item of CATALOG) {
    counts[item.category] += 1;
  }
  return counts;
}

export function getAccessCounts(): Record<AccessCategory, number> {
  const counts: Record<AccessCategory, number> = {
    'open-source': 0,
    cc0: 0,
    'free-no-paid': 0,
    'free-with-paid': 0,
  };
  for (const item of CATALOG) {
    counts[item.accessCategory] += 1;
  }
  return counts;
}

export function getCatalogStats() {
  const total = CATALOG.length;
  const openSource = CATALOG.filter((r) => r.isOpenSource).length;
  const cc0 = CATALOG.filter((r) => r.accessCategory === 'cc0').length;
  const zeroPaidTier = CATALOG.filter((r) => !r.hasOptionalPaid).length;
  return { total, openSource, cc0, zeroPaidTier };
}

export function filterCatalog(state: AppState): Resource[] {
  const q = state.query.trim().toLowerCase();
  return CATALOG.filter((item) => {
    if (state.libraryCategory !== 'all' && item.category !== state.libraryCategory) {
      return false;
    }
    if (state.accessFilter !== 'all') {
      if (state.accessFilter === 'open-source') {
        if (!item.isOpenSource) return false;
      } else if (state.accessFilter === 'free-no-paid') {
        if (item.hasOptionalPaid) return false;
      } else if (item.accessCategory !== state.accessFilter) {
        return false;
      }
    }
    if (state.platformFilter !== 'all' && !item.platforms.includes(state.platformFilter)) {
      return false;
    }
    if (q) {
      const haystack = [
        item.name,
        item.shortDescription,
        item.stage,
        item.licenseName,
        item.accessNote,
        CATEGORY_LABELS[item.category],
        ...item.platforms,
        ...item.tags,
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });
}

function renderBadges(resource: Resource): string {
  return resource.badges
    .map(
      (b) =>
        `<span class="badge ${b.tone === 'paid-note' ? 'badge--paid-note' : ''}">${escapeHtml(b.label)}</span>`
    )
    .join('');
}

function formatPlatforms(platforms: Platform[]): string {
  return platforms
    .map((p) => (p === 'Windows' ? 'Win' : p === 'macOS' ? 'Mac' : p))
    .join(' · ');
}

export function renderShell(state: AppState): string {
  const counts = getCategoryCounts();
  const stats = getCatalogStats();

  return `
    <div class="paper-grain" aria-hidden="true"></div>
    <div class="page-frame">
      <header class="site-header">
        <div class="container header-inner">
          <a href="#top" class="brand" aria-label="Free Creator Stack home">
            ${brandMarkSvg()}
            <span class="brand-name">${escapeHtml(SITE_CONFIG.name)}</span>
          </a>

          <nav class="site-nav" aria-label="Primary navigation">
            <a href="#stacks" class="nav-link">Stacks</a>
            <a href="#library" class="nav-link">All tools</a>
            <a href="#about" class="nav-link">About</a>
            <a
              href="${escapeHtml(SITE_CONFIG.githubUrl)}"
              class="github-btn"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>View on GitHub</span>
              ${arrowUpRightSvg(14)}
            </a>
          </nav>
        </div>
      </header>

      <main id="main-content">
        <section id="top" class="hero">
          <div class="container hero-grid">
            <div class="hero-left">
              <h1 class="hero-title">
                <span>Make anything.</span>
                <span>Pay nothing.</span>
              </h1>
            </div>
            <div class="hero-right">
              <p class="hero-lead">
                A curated collection of genuinely free tools for creative work. Pick what you want to make.
              </p>
              <p class="hero-tagline">NO SUBSCRIPTIONS. NO PAYWALLS.</p>
            </div>
          </div>
        </section>

        <section id="stacks" class="stacks-section" aria-label="Creator goal workflows">
          <div class="container">
            <div class="category-tabs" role="tablist" aria-label="Choose what you want to create">
              ${GOAL_STACKS.map((stack) => {
                const isActive = stack.id === state.activeStack;
                return `
                  <button
                    type="button"
                    role="tab"
                    id="tab-${stack.id}"
                    class="category-tab ${isActive ? 'is-active' : ''}"
                    aria-selected="${isActive ? 'true' : 'false'}"
                    aria-controls="stack-panel"
                    data-stack-tab="${stack.id}"
                  >
                    ${categoryIconSvg(stack.id)}
                    <span>${escapeHtml(stack.label)}</span>
                  </button>
                `;
              }).join('')}
            </div>

            <div id="stack-panel" class="stack-panel" role="tabpanel" aria-labelledby="tab-${state.activeStack}">
              ${renderActiveStackPanel(state, counts)}
            </div>
          </div>
        </section>

        <section id="library" class="library-section" aria-labelledby="library-heading">
          <div class="container">
            <div class="library-header">
              <h2 id="library-heading" class="library-title">Browse the full library</h2>
              <div class="library-divider" aria-hidden="true"></div>
              <div class="category-pills" role="group" aria-label="Filter library by category" id="library-pills">
                ${renderLibraryPills(state, counts)}
              </div>
            </div>

            <div class="library-controls" aria-label="Search and filter tools">
              <div class="search-field">
                <span class="search-icon">${searchIconSvg(16)}</span>
                <input
                  id="library-search"
                  type="search"
                  class="search-input"
                  value="${escapeHtml(state.query)}"
                  placeholder="Search ${stats.total} tools, stages, licenses, or platforms…"
                  aria-label="Search the full tool library"
                  autocomplete="off"
                />
                <kbd class="search-shortcut" aria-hidden="true">/</kbd>
              </div>

              <div class="select-group">
                <label class="sr-only" for="access-filter">Filter by license and free access</label>
                <select id="access-filter" class="filter-select" aria-label="Filter by access type">
                  <option value="all" ${state.accessFilter === 'all' ? 'selected' : ''}>All access (${stats.total})</option>
                  <option value="open-source" ${state.accessFilter === 'open-source' ? 'selected' : ''}>Open Source (${stats.openSource})</option>
                  <option value="cc0" ${state.accessFilter === 'cc0' ? 'selected' : ''}>CC0 / Public Domain (${stats.cc0})</option>
                  <option value="free-no-paid" ${state.accessFilter === 'free-no-paid' ? 'selected' : ''}>100% Free — No Paid Tier (${stats.zeroPaidTier})</option>
                  <option value="free-with-paid" ${state.accessFilter === 'free-with-paid' ? 'selected' : ''}>Free + Optional Paid (${stats.total - stats.zeroPaidTier})</option>
                </select>

                <label class="sr-only" for="platform-filter">Filter by platform</label>
                <select id="platform-filter" class="filter-select" aria-label="Filter by platform">
                  <option value="all" ${state.platformFilter === 'all' ? 'selected' : ''}>All platforms</option>
                  ${ALL_PLATFORMS.map(
                    (p) =>
                      `<option value="${p}" ${state.platformFilter === p ? 'selected' : ''}>${p}</option>`
                  ).join('')}
                </select>
              </div>
            </div>

            <div class="library-meta-bar" id="library-meta">
              ${renderLibraryMeta(state, filterCatalog(state).length)}
            </div>

            <div class="library-grid" id="library-grid" aria-live="polite">
              ${renderLibraryGrid(state)}
            </div>
          </div>
        </section>

        <section id="about" class="about-section" aria-labelledby="about-heading">
          <div class="container">
            <div class="about-grid">
              <div class="about-col about-intro">
                <p class="eyebrow">EDITORIAL STANDARDS</p>
                <h2 id="about-heading" class="about-title">Curated for real work, without hidden paywalls.</h2>
                <p class="about-copy">
                  Free Creator Stack is an independent, static directory built to help anyone start making professional
                  3D worlds, films, designs, and games without subscription lock-in. Every tool is linked directly to its
                  official site, checked for real free-access conditions, and grouped into practical ordered workflows.
                </p>
                <div class="stats-strip" aria-label="Verified catalog summary">
                  <div class="stat-cell">
                    <span class="stat-value">${stats.total}</span>
                    <span class="stat-label">Verified tools</span>
                  </div>
                  <div class="stat-cell">
                    <span class="stat-value">${stats.openSource}</span>
                    <span class="stat-label">Open source</span>
                  </div>
                  <div class="stat-cell">
                    <span class="stat-value">${stats.zeroPaidTier}</span>
                    <span class="stat-label">Zero paid tiers</span>
                  </div>
                  <div class="stat-cell">
                    <span class="stat-value">4</span>
                    <span class="stat-label">Ordered stacks</span>
                  </div>
                </div>
              </div>

              <div class="about-col about-legend">
                <p class="eyebrow">HOW LABELS WORK</p>
                <dl class="legend-list">
                  <div class="legend-row">
                    <dt><span class="badge">FREE</span> <span class="badge">OPEN SOURCE</span></dt>
                    <dd>Free to download and use commercially under an OSI open-source license with no paywalled core features.</dd>
                  </div>
                  <div class="legend-row">
                    <dt><span class="badge">FREE</span> <span class="badge">CC0</span></dt>
                    <dd>Public-domain creative assets usable in personal and commercial projects without attribution.</dd>
                  </div>
                  <div class="legend-row">
                    <dt><span class="badge">FREE</span></dt>
                    <dd>Freeware or free commercial license with no subscription required.</dd>
                  </div>
                  <div class="legend-row">
                    <dt><span class="badge badge--paid-note">OPTIONAL PAID</span></dt>
                    <dd>Genuinely usable for free, while clearly noting optional paid Studio/Pro upgrades, cloud plans, or royalty thresholds.</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer class="site-footer">
        <div class="container footer-inner">
          <div class="footer-brand">
            ${brandMarkSvg()}
            <span class="footer-name">${escapeHtml(SITE_CONFIG.name)}</span>
            <span class="footer-sep" aria-hidden="true">·</span>
            <span class="footer-note">Static, open, zero tracking.</span>
          </div>
          <div class="footer-links">
            ${GOAL_STACKS.map(
              (s) =>
                `<a href="?stack=${s.id}#stacks" class="footer-link" data-footer-stack="${s.id}">${escapeHtml(s.label)}</a>`
            ).join('')}
            <a
              href="${escapeHtml(SITE_CONFIG.githubUrl)}"
              class="footer-link"
              target="_blank"
              rel="noopener noreferrer"
            >GitHub</a>
          </div>
        </div>
      </footer>
    </div>
  `;
}

export function renderActiveStackPanel(
  state: AppState,
  counts: Record<CategoryId, number>
): string {
  const stack = GOAL_STACKS.find((s) => s.id === state.activeStack) ?? GOAL_STACKS[0];
  const categoryCount = counts[stack.id];

  return `
    <aside class="stack-feature-card">
      <div class="stack-art-frame">
        <img
          src="${escapeHtml(stack.artwork)}"
          alt="${escapeHtml(stack.artworkAlt)}"
          class="stack-art-img"
          width="640"
          height="400"
          loading="eager"
          decoding="async"
        />
      </div>
      <div class="stack-card-body">
        <h2 class="stack-card-title">${escapeHtml(stack.cardTitle)}</h2>
        <p class="stack-card-subtitle">${escapeHtml(stack.cardSubtitle)}</p>
      </div>
      <div class="stack-card-footer">
        <button
          type="button"
          class="stack-count-link"
          data-filter-category="${stack.id}"
        >
          ${categoryCount} verified tools →
        </button>
        <button
          type="button"
          class="share-btn"
          data-copy-stack="${stack.id}"
          aria-label="Copy shareable link to ${escapeHtml(stack.cardTitle)}"
        >
          ${linkIconSvg(13)}
          <span class="share-btn-label">Share stack</span>
        </button>
      </div>
    </aside>

    <div class="workflow-list" role="list" aria-label="${escapeHtml(stack.cardTitle)} ordered workflow">
      ${stack.workflow
        .map((step) => {
          const tool = RESOURCE_BY_ID.get(step.toolId);
          if (!tool) return '';
          const stepKey = `${stack.id}:${step.stepNumber}`;
          const alternatives = step.alternativeIds
            .map((id) => RESOURCE_BY_ID.get(id))
            .filter((r): r is Resource => Boolean(r));
          const isExpanded = state.expandedStepKey === stepKey;

          return `
            <div class="workflow-item ${isExpanded ? 'is-expanded' : ''}" role="listitem">
              <div class="workflow-row">
                <div class="workflow-stage">
                  <span class="step-num">${escapeHtml(step.stepNumber)}</span>
                  <span class="stage-name">${escapeHtml(step.stage)}</span>
                </div>

                <div class="workflow-tool-cell">
                  <div class="workflow-tool-icon">
                    ${toolIconSvg(tool.icon, 36)}
                  </div>
                  <div class="workflow-tool-copy">
                    <div class="workflow-tool-heading">
                      <a
                        href="${escapeHtml(tool.url)}"
                        class="workflow-tool-name"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        ${escapeHtml(tool.name)}
                      </a>
                    </div>
                    <p class="workflow-tool-desc">${escapeHtml(tool.shortDescription)}</p>
                    <div class="workflow-tool-meta">
                      <span class="platform-inline">${escapeHtml(formatPlatforms(tool.platforms))}</span>
                      ${
                        alternatives.length > 0
                          ? `<span class="meta-dot" aria-hidden="true">·</span>
                             <button
                               type="button"
                               class="alt-toggle"
                               data-toggle-step="${stepKey}"
                               aria-expanded="${isExpanded ? 'true' : 'false'}"
                             >
                               ${isExpanded ? 'Hide alternatives' : `+${alternatives.length} ${alternatives.length === 1 ? 'alternative' : 'alternatives'}`}
                             </button>`
                          : ''
                      }
                    </div>
                  </div>
                </div>

                <div class="workflow-actions">
                  <div class="badge-group">
                    ${renderBadges(tool)}
                  </div>
                  <a
                    href="${escapeHtml(tool.url)}"
                    class="ext-link-btn"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open ${escapeHtml(tool.name)} official website"
                    title="Visit ${escapeHtml(tool.name)} (${escapeHtml(tool.licenseName)})"
                  >
                    ${externalLinkSvg(18)}
                  </a>
                </div>
              </div>

              ${
                isExpanded && alternatives.length > 0
                  ? `<div class="alternatives-drawer" aria-label="Alternative free tools for ${escapeHtml(step.stage)}">
                      <div class="alternatives-header">
                        <span>ALSO GREAT FOR ${escapeHtml(step.stage.toUpperCase())}</span>
                      </div>
                      <div class="alternatives-list">
                        ${alternatives
                          .map(
                            (alt) => `
                            <div class="alt-row">
                              <div class="alt-main">
                                <span class="alt-icon">${toolIconSvg(alt.icon, 22)}</span>
                                <div class="alt-copy">
                                  <a
                                    href="${escapeHtml(alt.url)}"
                                    class="alt-name"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                  >
                                    ${escapeHtml(alt.name)}
                                  </a>
                                  <span class="alt-desc">${escapeHtml(alt.shortDescription)}</span>
                                  <span class="alt-meta">${escapeHtml(formatPlatforms(alt.platforms))} · ${escapeHtml(alt.licenseName)}</span>
                                </div>
                              </div>
                              <div class="alt-right">
                                <div class="badge-group">${renderBadges(alt)}</div>
                                <a
                                  href="${escapeHtml(alt.url)}"
                                  class="ext-link-btn ext-link-btn--sm"
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  aria-label="Open ${escapeHtml(alt.name)} official website"
                                >
                                  ${externalLinkSvg(15)}
                                </a>
                              </div>
                            </div>
                          `
                          )
                          .join('')}
                      </div>
                    </div>`
                  : ''
              }
            </div>
          `;
        })
        .join('')}
    </div>
  `;
}

export function renderLibraryPills(
  state: AppState,
  counts: Record<CategoryId, number>
): string {
  const total = CATALOG.length;
  const pills: Array<{ id: 'all' | CategoryId; label: string; count: number }> = [
    { id: 'all', label: 'All tools', count: total },
    ...GOAL_STACKS.map((s) => ({ id: s.id, label: s.label, count: counts[s.id] })),
  ];

  return pills
    .map((pill) => {
      const active = state.libraryCategory === pill.id;
      return `
        <button
          type="button"
          class="cat-pill ${active ? 'is-active' : ''}"
          aria-pressed="${active ? 'true' : 'false'}"
          data-library-cat="${pill.id}"
        >
          ${escapeHtml(pill.label)} (${pill.count})
        </button>
      `;
    })
    .join('');
}

export function renderLibraryMeta(state: AppState, filteredCount: number): string {
  const hasFilters =
    state.libraryCategory !== 'all' ||
    state.accessFilter !== 'all' ||
    state.platformFilter !== 'all' ||
    state.query.trim().length > 0;

  return `
    <p class="results-count">
      Showing <strong>${filteredCount}</strong> of ${CATALOG.length} verified tools
    </p>
    <div class="meta-actions">
      ${
        hasFilters
          ? `<button type="button" class="text-action-btn" data-reset-filters>Reset filters</button>`
          : ''
      }
      <button type="button" class="text-action-btn text-action-btn--share" data-copy-library>
        ${linkIconSvg(13)}
        <span class="share-btn-label">Copy view link</span>
      </button>
    </div>
  `;
}

export function renderLibraryGrid(state: AppState): string {
  const items = filterCatalog(state);

  if (items.length === 0) {
    return `
      <div class="empty-state">
        <p class="empty-title">No tools match those filters.</p>
        <p class="empty-copy">Try clearing your search term or relaxing the access and platform filters.</p>
        <button type="button" class="empty-reset-btn" data-reset-filters>Show all ${CATALOG.length} tools</button>
      </div>
    `;
  }

  return items
    .map(
      (item) => `
      <article class="catalog-card" data-resource-id="${item.id}">
        <div class="catalog-card-top">
          <div class="catalog-kicker">
            <span>${escapeHtml(CATEGORY_LABELS[item.category])}</span>
            <span class="kicker-sep" aria-hidden="true">/</span>
            <span>${escapeHtml(item.stage)}</span>
          </div>
          <a
            href="${escapeHtml(item.url)}"
            class="ext-link-btn ext-link-btn--sm"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open ${escapeHtml(item.name)} official site"
          >
            ${externalLinkSvg(16)}
          </a>
        </div>

        <div class="catalog-card-head">
          <div class="catalog-icon">${toolIconSvg(item.icon, 28)}</div>
          <div class="catalog-title-wrap">
            <h3 class="catalog-name">
              <a
                href="${escapeHtml(item.url)}"
                class="catalog-name-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                ${escapeHtml(item.name)}
              </a>
            </h3>
            <p class="catalog-desc">${escapeHtml(item.shortDescription)}</p>
          </div>
        </div>

        <p class="catalog-access-note">${escapeHtml(item.accessNote)}</p>

        <div class="catalog-card-foot">
          <div class="badge-group">
            ${renderBadges(item)}
            <span class="license-code" title="Official license">${escapeHtml(item.licenseName)}</span>
          </div>
          <span class="platform-inline" aria-label="Supported platforms">${escapeHtml(formatPlatforms(item.platforms))}</span>
        </div>
      </article>
    `
    )
    .join('');
}

export function setCopyFeedback(button: HTMLButtonElement, defaultText: string): void {
  const label = button.querySelector('.share-btn-label');
  const icon = button.querySelector('svg');
  button.classList.add('is-copied');
  if (label) label.textContent = 'Link copied';
  if (icon) icon.outerHTML = checkIconSvg(13);

  window.setTimeout(() => {
    button.classList.remove('is-copied');
    const currentLabel = button.querySelector('.share-btn-label');
    const currentIcon = button.querySelector('svg');
    if (currentLabel) currentLabel.textContent = defaultText;
    if (currentIcon) currentIcon.outerHTML = linkIconSvg(13);
  }, 1800);
}
