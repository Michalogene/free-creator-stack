import type { CategoryId, ToolIconId } from '../data/types';

export function brandMarkSvg(): string {
  return `<svg class="brand-mark" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="10.5" y="2.5" width="10.5" height="10.5" fill="currentColor" />
    <rect x="3" y="11" width="10.5" height="10.5" fill="currentColor" />
  </svg>`;
}

export function categoryIconSvg(category: CategoryId): string {
  switch (category) {
    case '3d-worlds':
      return `<svg class="cat-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M12 2.75 20.25 7.5v9L12 21.25 3.75 16.5v-9L12 2.75Z" />
        <path d="M12 12 20.25 7.5" />
        <path d="M12 12v9.25" />
        <path d="M12 12 3.75 7.5" />
      </svg>`;
    case 'film-motion':
      return `<svg class="cat-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M4 10h16v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19v-9Z" />
        <path d="M3.5 7.4 18.8 3.6l1.1 3.7-15.3 3.8-1.1-3.7Z" />
        <path d="m8.2 6.2 1.7 3.2" />
        <path d="m13.6 4.9 1.7 3.2" />
      </svg>`;
    case 'design-illustration':
      return `<svg class="cat-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="m13.5 4.5 6 6-4.5 9-9.5 1.5 1.5-9.5 6.5-7Z" />
        <path d="m5.5 21 6-6" />
        <circle cx="12.5" cy="13.5" r="1.4" />
      </svg>`;
    case 'game-development':
      return `<svg class="cat-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M6.8 8.5h10.4a4.2 4.2 0 0 1 4.1 3.5l.6 3.7a2.6 2.6 0 0 1-4.3 2.3l-2.3-2h-6.6l-2.3 2a2.6 2.6 0 0 1-4.3-2.3l.6-3.7a4.2 4.2 0 0 1 4.1-3.5Z" />
        <path d="M8 11.5v3" />
        <path d="M6.5 13h3" />
        <circle cx="15.7" cy="12.2" r=".75" fill="currentColor" />
        <circle cx="17.7" cy="13.8" r=".75" fill="currentColor" />
      </svg>`;
  }
}

export function externalLinkSvg(size = 17): string {
  return `<svg class="ext-icon" width="${size}" height="${size}" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M11.5 3.5h5v5" />
    <path d="M16.5 3.5 9.25 10.75" />
    <path d="M15.5 11.25v4a1.25 1.25 0 0 1-1.25 1.25h-9.5A1.25 1.25 0 0 1 3.5 15.25v-9.5A1.25 1.25 0 0 1 4.75 4.5h4" />
  </svg>`;
}

export function arrowUpRightSvg(size = 14): string {
  return `<svg width="${size}" height="${size}" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M4.5 11.5 11.5 4.5" />
    <path d="M5.75 4.5h5.75v5.75" />
  </svg>`;
}

export function linkIconSvg(size = 14): string {
  return `<svg width="${size}" height="${size}" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M6.75 9.25a3.1 3.1 0 0 0 4.38 0l2-2a3.1 3.1 0 1 0-4.38-4.38l-1.15 1.15" />
    <path d="M9.25 6.75a3.1 3.1 0 0 0-4.38 0l-2 2a3.1 3.1 0 0 0 4.38 4.38l1.15-1.15" />
  </svg>`;
}

export function checkIconSvg(size = 14): string {
  return `<svg width="${size}" height="${size}" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M3.25 8.5 6.5 11.75 12.75 4.75" />
  </svg>`;
}

export function searchIconSvg(size = 16): string {
  return `<svg width="${size}" height="${size}" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <circle cx="9" cy="9" r="5.75" />
    <path d="m13.5 13.5 3.5 3.5" />
  </svg>`;
}

export function toolIconSvg(icon: ToolIconId, size = 34): string {
  const base = `class="tool-glyph" width="${size}" height="${size}" viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"`;

  switch (icon) {
    case 'blender':
    case 'cycles':
      return `<svg ${base}>
        <circle cx="21" cy="20.5" r="7.2" stroke-width="2.6" />
        <circle cx="21" cy="20.5" r="2.7" fill="currentColor" stroke="none" />
        <path d="M16.5 14.5 12.2 10.2" stroke-width="2.6" />
        <path d="M14.2 19.2 6.8 19.2" stroke-width="2.6" />
        <path d="M15.6 24.4 9.5 29.2" stroke-width="2.6" />
      </svg>`;
    case 'cubes':
      return `<svg ${base}>
        <path d="M18 5.5 24 9v6.5L18 19l-6-3.5V9l6-3.5Z" />
        <path d="M18 12.5 24 9M18 12.5 12 9M18 12.5V19" />
        <path d="M12 16.5 18 20v6.5L12 30l-6-3.5V20l6-3.5Z" />
        <path d="M12 23.5 18 20M12 23.5 6 20M12 23.5V30" />
        <path d="M24 16.5 30 20v6.5L24 30l-6-3.5V20l6-3.5Z" />
        <path d="M24 23.5 30 20M24 23.5 18 20M24 23.5V30" />
      </svg>`;
    case 'cloud':
      return `<svg ${base}>
        <path d="M11 26.5h15a5.5 5.5 0 0 0 .9-10.92A7.5 7.5 0 0 0 12.6 13a5.8 5.8 0 0 0-1.6 13.5Z" stroke-width="2" />
      </svg>`;
    case 'globe':
      return `<svg ${base}>
        <circle cx="18" cy="18" r="11" />
        <ellipse cx="18" cy="18" rx="5.2" ry="11" />
        <path d="M7.5 18h21" />
        <path d="M9.5 12.2h17M9.5 23.8h17" />
      </svg>`;
    case 'layers':
      return `<svg ${base}>
        <path d="M18 7.5 29 13.5 18 19.5 7 13.5 18 7.5Z" />
        <path d="M7 18.5 18 24.5 29 18.5" />
        <path d="M7 23.5 18 29.5 29 23.5" />
      </svg>`;
    case 'voxel':
    case 'cube-grid':
      return `<svg ${base}>
        <path d="M18 6.5 28 12.2v11.6L18 29.5 8 23.8V12.2L18 6.5Z" />
        <path d="M18 18 28 12.2M18 18 8 12.2M18 18v11.5" />
        <path d="M13 9.35 23 15.1M23 9.35 13 15.1" stroke-width="1.35" />
      </svg>`;
    case 'compass':
      return `<svg ${base}>
        <circle cx="18" cy="10.5" r="2.75" />
        <path d="M16.5 13 10.5 28.5" />
        <path d="M19.5 13 25.5 28.5" />
        <path d="M11 22.5a10 10 0 0 0 14 0" />
        <path d="M18 6v1.75" />
      </svg>`;
    case 'mesh':
      return `<svg ${base}>
        <polygon points="18,6 29,12.5 26,26.5 10,26.5 7,12.5" />
        <path d="M18 6v12.5M29 12.5 18 18.5 7 12.5M18 18.5l8 8M18 18.5l-8 8" />
      </svg>`;
    case 'camera':
      return `<svg ${base}>
        <rect x="6.5" y="11" width="23" height="16.5" rx="2.5" />
        <path d="M13 11 14.8 8h6.4L23 11" />
        <circle cx="18" cy="19.2" r="4.5" />
      </svg>`;
    case 'scan':
      return `<svg ${base}>
        <path d="M10 7.5H7.5V10M26 7.5h2.5V10M10 28.5H7.5V26M26 28.5h2.5V26" />
        <path d="M18 11 24.5 14.8v7.4L18 26l-6.5-3.8v-7.4L18 11Z" />
        <path d="M18 18.5v7.5M18 18.5l6.5-3.7M18 18.5l-6.5-3.7" />
      </svg>`;
    case 'film':
      return `<svg ${base}>
        <circle cx="18" cy="18" r="10.5" />
        <circle cx="18" cy="12.5" r="2.2" />
        <circle cx="13.2" cy="20.8" r="2.2" />
        <circle cx="22.8" cy="20.8" r="2.2" />
        <circle cx="18" cy="18" r="1.2" fill="currentColor" stroke="none" />
      </svg>`;
    case 'scissors':
      return `<svg ${base}>
        <rect x="6.5" y="9.5" width="23" height="17" rx="2" />
        <path d="M12.5 9.5v17M23.5 9.5v17M6.5 14.5h6M6.5 21.5h6M23.5 14.5h6M23.5 21.5h6" />
      </svg>`;
    case 'motion':
      return `<svg ${base}>
        <path d="M7.5 26C11 14 25 22 28.5 10" />
        <circle cx="7.5" cy="26" r="2.2" />
        <circle cx="28.5" cy="10" r="2.2" />
        <rect x="15.5" y="15.5" width="5" height="5" transform="rotate(45 18 18)" />
      </svg>`;
    case 'pen-motion':
      return `<svg ${base}>
        <path d="M7 25.5c4-7.5 10-12 21-15" />
        <path d="m22 7.5 6 3-3 6" />
        <circle cx="12" cy="21" r="2" />
      </svg>`;
    case 'nodes':
      return `<svg ${base}>
        <rect x="6.5" y="8" width="7.5" height="6" rx="1.2" />
        <rect x="6.5" y="22" width="7.5" height="6" rx="1.2" />
        <rect x="22" y="15" width="7.5" height="6" rx="1.2" />
        <path d="M14 11h4v7h4M14 25h4v-7" />
      </svg>`;
    case 'broadcast':
      return `<svg ${base}>
        <circle cx="18" cy="18" r="3" />
        <path d="M12.5 12.5a7.8 7.8 0 0 0 0 11M23.5 12.5a7.8 7.8 0 0 1 0 11" />
        <path d="M8.8 8.8a13 13 0 0 0 0 18.4M27.2 8.8a13 13 0 0 1 0 18.4" />
      </svg>`;
    case 'waveform':
      return `<svg ${base}>
        <path d="M6.5 18h3l2.2-6 3 12 3.3-15 3.3 15 2.7-9 2.2 3h3.3" />
      </svg>`;
    case 'audio-lib':
      return `<svg ${base}>
        <path d="M10 14.5v7M14 10.5v15M18 7.5v21M22 11.5v13M26 15v6" stroke-width="2.1" />
      </svg>`;
    case 'transcode':
      return `<svg ${base}>
        <path d="M9 12.5h15.5l-3.5-3.5M27 23.5H11.5l3.5 3.5" />
        <rect x="7" y="15" width="22" height="6" rx="1.5" />
      </svg>`;
    case 'terminal':
      return `<svg ${base}>
        <rect x="6.5" y="8.5" width="23" height="19" rx="2" />
        <path d="m11.5 15 4 3.5-4 3.5M18 22h6" />
      </svg>`;
    case 'video-stock':
      return `<svg ${base}>
        <rect x="6.5" y="9" width="23" height="18" rx="2" />
        <polygon points="15.5,14 23,18 15.5,22" fill="currentColor" stroke="none" />
      </svg>`;
    case 'layout':
      return `<svg ${base}>
        <rect x="6.5" y="7.5" width="23" height="21" rx="2" />
        <path d="M6.5 14h23M15 14v14.5" />
      </svg>`;
    case 'pen-nib':
      return `<svg ${base}>
        <path d="m19.5 7 9.5 9.5-7 11.5-13.5 1.5L10 16l9.5-9Z" />
        <path d="m8.5 29.5 8-8" />
        <circle cx="18" cy="19.5" r="2" />
      </svg>`;
    case 'brush':
      return `<svg ${base}>
        <path d="m26.5 8.5-11 11c-1.8 1.8-4.5 1.5-6 3.5-1 1.4-1 3.2-2 4.5 3.5.5 6.8-.2 8.7-2.2 1.8-1.8 1.5-4.3 3.3-6.1l9.5-9.5-2.5-1.2Z" />
      </svg>`;
    case 'type':
      return `<svg ${base}>
        <path d="M8.5 11.5V9h19v2.5M18 9v18M13.5 27h9" stroke-width="2.1" />
      </svg>`;
    case 'image':
      return `<svg ${base}>
        <rect x="6.5" y="8.5" width="23" height="19" rx="2" />
        <circle cx="13" cy="14.5" r="2" />
        <path d="m7.5 25 6.8-6.5 4.2 4 3.5-3.2 6.5 5.7" />
      </svg>`;
    case 'aperture':
      return `<svg ${base}>
        <circle cx="18" cy="18" r="10.5" />
        <path d="m20.5 8-6 10.2M26.5 14.5H15M24.2 24.5l-6-10.2M15.5 28l6-10.2M9.5 21.5H21M11.8 11.5l6 10.2" stroke-width="1.5" />
      </svg>`;
    case 'book':
      return `<svg ${base}>
        <path d="M7 9.5h8.5a3 3 0 0 1 2.5 1.5 3 3 0 0 1 2.5-1.5H29v17.5h-8.5a2.5 2.5 0 0 0-2.5 1.5 2.5 2.5 0 0 0-2.5-1.5H7V9.5Z" />
        <path d="M18 11v17.5" />
      </svg>`;
    case 'icons':
      return `<svg ${base}>
        <rect x="7" y="7" width="8.5" height="8.5" rx="1.5" />
        <circle cx="24.5" cy="11.25" r="4.25" />
        <polygon points="11.25,20 15.8,28.5 6.7,28.5" />
        <rect x="20.25" y="20.25" width="8.5" height="8.5" rx="1.5" />
      </svg>`;
    case 'whiteboard':
      return `<svg ${base}>
        <rect x="6.5" y="8" width="23" height="17" rx="2" />
        <path d="M11 19c2-4 4.5-6 6.5-2.5s4.5 1.5 7-4" />
        <path d="M14 25l-2 4M22 25l2 4" />
      </svg>`;
    case 'gamepad':
      return `<svg ${base}>
        <path d="M10.5 12.5h15a5.5 5.5 0 0 1 5.4 4.7l.7 4.4a3.2 3.2 0 0 1-5.3 2.9l-2.8-2.4H12.5l-2.8 2.4a3.2 3.2 0 0 1-5.3-2.9l.7-4.4a5.5 5.5 0 0 1 5.4-4.7Z" />
        <path d="M11.8 16v4M9.8 18h4" />
        <circle cx="22.8" cy="17" r="1" fill="currentColor" stroke="none" />
        <circle cx="25.5" cy="19" r="1" fill="currentColor" stroke="none" />
      </svg>`;
    case 'pixel':
      return `<svg ${base}>
        <rect x="8" y="8" width="6.5" height="6.5" />
        <rect x="14.5" y="8" width="6.5" height="6.5" fill="currentColor" />
        <rect x="21" y="8" width="6.5" height="6.5" />
        <rect x="8" y="14.5" width="6.5" height="6.5" fill="currentColor" />
        <rect x="14.5" y="14.5" width="6.5" height="6.5" />
        <rect x="21" y="14.5" width="6.5" height="6.5" fill="currentColor" />
        <rect x="14.5" y="21" width="6.5" height="6.5" fill="currentColor" />
      </svg>`;
    case 'map':
      return `<svg ${base}>
        <path d="M7 10.5 14.5 7.5 21.5 10.5 29 7.5v18l-7.5 3-7-3L7 28.5v-18Z" />
        <path d="M14.5 7.5v18M21.5 10.5v18" />
      </svg>`;
    case 'synth':
      return `<svg ${base}>
        <rect x="6.5" y="9" width="23" height="18" rx="1.8" />
        <path d="M12.25 9v18M18 9v18M23.75 9v18" />
        <rect x="10.75" y="9" width="3" height="10.5" fill="currentColor" stroke="none" />
        <rect x="16.5" y="9" width="3" height="10.5" fill="currentColor" stroke="none" />
        <rect x="22.25" y="9" width="3" height="10.5" fill="currentColor" stroke="none" />
      </svg>`;
    case 'engine':
      return `<svg ${base}>
        <polygon points="18,6 28.5,12 28.5,24 18,30 7.5,24 7.5,12" />
        <circle cx="18" cy="18" r="4.2" />
      </svg>`;
    case 'package':
      return `<svg ${base}>
        <path d="M18 6.5 28.5 12v12L18 29.5 7.5 24V12L18 6.5Z" />
        <path d="M18 18 28.5 12M18 18 7.5 12M18 18v11.5M12.75 9.25 23.25 14.75" />
      </svg>`;
    case 'branch':
      return `<svg ${base}>
        <circle cx="11" cy="10.5" r="2.75" />
        <circle cx="11" cy="25.5" r="2.75" />
        <circle cx="25" cy="15" r="2.75" />
        <path d="M11 13.25v9.5M13.75 10.5H19a6 6 0 0 1 6 4.5" />
      </svg>`;
  }
}
