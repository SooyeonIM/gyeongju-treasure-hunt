const COOLDOWN_MS = 5 * 60 * 1000;

function storageKey(mode) {
  return `treasure_cooldown_${mode}`;
}

function loadFireLog(mode) {
  try {
    const raw = localStorage.getItem(storageKey(mode));
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function shouldFire(mode, siteId) {
  const log = loadFireLog(mode);
  const lastFired = log[siteId];
  if (!lastFired) return true;
  return Date.now() - lastFired > COOLDOWN_MS;
}

export function markFired(mode, siteId) {
  const log = loadFireLog(mode);
  log[siteId] = Date.now();
  localStorage.setItem(storageKey(mode), JSON.stringify(log));
}
