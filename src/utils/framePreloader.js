// Background frame asset preloader for instant, conflict-free frame switching

const loadedUrls = new Set();
const inFlight = new Map();

export function getThemeAssetUrls(theme) {
  if (!theme) return [];
  const urls = [];
  if (theme.bgSvg) urls.push(theme.bgSvg);
  if (theme.bgTexture) urls.push(theme.bgTexture);
  if (theme.overlaySvg) urls.push(theme.overlaySvg);
  if (theme.isBookmarkFrame && !theme.overlaySvg) {
    urls.push('/frames/bookmark_bg.svg', '/frames/bookmark_overlay.svg');
  }
  return urls;
}

export function isUrlLoaded(url) {
  return !url || loadedUrls.has(url);
}

export function areUrlsLoaded(urls) {
  return urls.every((u) => loadedUrls.has(u));
}

export function preloadImageUrl(url) {
  if (!url) return Promise.resolve();
  if (loadedUrls.has(url)) return Promise.resolve();
  if (inFlight.has(url)) return inFlight.get(url);

  const promise = new Promise((resolve) => {
    const img = new Image();
    img.decoding = 'async';

    const finish = () => {
      loadedUrls.add(url);
      inFlight.delete(url);
      resolve();
    };

    img.onload = () => {
      if (typeof img.decode === 'function') {
        img.decode().then(finish).catch(finish);
      } else {
        finish();
      }
    };
    img.onerror = () => {
      inFlight.delete(url);
      resolve();
    };
    img.src = url;
  });

  inFlight.set(url, promise);
  return promise;
}

export function preloadFrame(theme) {
  const urls = getThemeAssetUrls(theme);
  return Promise.all(urls.map(preloadImageUrl));
}

export function preloadAllFrames(themes = [], activeThemeId = null) {
  if (typeof window === 'undefined') return;
  // Prioritize active theme first, then preload remaining frames in background
  const sorted = [...themes].sort((a, b) => {
    if (a.id === activeThemeId) return -1;
    if (b.id === activeThemeId) return 1;
    return 0;
  });

  const run = async () => {
    if (sorted.length > 0) {
      await preloadFrame(sorted[0]);
    }
    // Preload the rest in small parallel batches so we don't starve the active frame
    for (let i = 1; i < sorted.length; i += 2) {
      const batch = sorted.slice(i, i + 2);
      await Promise.all(batch.map(preloadFrame));
    }
  };

  if (typeof window.requestIdleCallback === 'function') {
    window.requestIdleCallback(() => run(), { timeout: 1000 });
  } else {
    setTimeout(run, 150);
  }
}
