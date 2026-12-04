export const openPalette = () => window.dispatchEvent(new Event('app:palette'));

const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform);
export const paletteHint = isMac ? '⌘K' : 'Ctrl K';
