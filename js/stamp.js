function storageKey(mode) {
  return `treasure_progress_${mode}`;
}

export function loadProgress(mode) {
  try {
    const raw = localStorage.getItem(storageKey(mode));
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveProgress(mode, progress) {
  localStorage.setItem(storageKey(mode), JSON.stringify(progress));
}

export function getSiteState(progress, siteId) {
  return progress[siteId] || { unlocked: false, stamped: false };
}

export function markUnlocked(mode, progress, siteId) {
  const state = getSiteState(progress, siteId);
  if (state.unlocked) return progress;
  progress[siteId] = { ...state, unlocked: true, unlockedAt: new Date().toISOString() };
  saveProgress(mode, progress);
  return progress;
}

export function markStamped(mode, progress, siteId, photoDataUrl) {
  const state = getSiteState(progress, siteId);
  progress[siteId] = {
    ...state,
    unlocked: true,
    stamped: true,
    stampedAt: new Date().toISOString(),
    photoDataUrl,
  };
  saveProgress(mode, progress);
  return progress;
}
