/** True on macOS, iOS and iPadOS, where the palette shortcut is ⌘K instead of Ctrl K. */
export function isApplePlatform(): boolean {
  if (typeof navigator === 'undefined') return false;
  const uaData = (navigator as Navigator & { userAgentData?: { platform?: string } }).userAgentData;
  const platform = uaData?.platform ?? navigator.platform;
  return /mac|iphone|ipad|ipod/i.test(platform) || /Mac OS X|iPhone|iPad/.test(navigator.userAgent);
}

/** Label for the palette shortcut. Uses a no-break space so "Ctrl K" never wraps. */
export function paletteKeys(): string {
  return isApplePlatform() ? '⌘K' : 'Ctrl K';
}
