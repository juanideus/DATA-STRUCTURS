export const SECTION_TEST_STORAGE_KEY = 'dsa-section-test-results-v1';
export const SECTION_TEST_LOCK_STORAGE_KEY = 'dsa-section-test-locks-v1';
export const SECTION_TEST_LOCK_DURATION_MS = 45 * 60 * 1000;

function readSectionTestLocks() {
  try { const value = JSON.parse(window.localStorage.getItem(SECTION_TEST_LOCK_STORAGE_KEY) ?? '{}'); return value && typeof value === 'object' && !Array.isArray(value) ? value : {}; } catch { return {}; }
}

export function lockSectionTest(algorithmId, now = Date.now()) {
  const lockedUntil = now + SECTION_TEST_LOCK_DURATION_MS;
  try { const locks = readSectionTestLocks(); window.localStorage.setItem(SECTION_TEST_LOCK_STORAGE_KEY, JSON.stringify({ ...locks, [algorithmId]: lockedUntil })); } catch { /* La cancelación continúa sin almacenamiento. */ }
  return lockedUntil;
}

export function getSectionTestLockedUntil(algorithmId, now = Date.now()) {
  const locks = readSectionTestLocks();
  const lockedUntil = Number(locks[algorithmId]) || 0;
  if (lockedUntil <= now && lockedUntil !== 0) {
    try { delete locks[algorithmId]; window.localStorage.setItem(SECTION_TEST_LOCK_STORAGE_KEY, JSON.stringify(locks)); } catch { /* Se ignora un bloqueo vencido. */ }
    return 0;
  }
  return lockedUntil;
}

export function saveSectionTestResult(result) {
  try { const previous = JSON.parse(window.localStorage.getItem(SECTION_TEST_STORAGE_KEY) ?? '[]'); const history = Array.isArray(previous) ? previous : []; window.localStorage.setItem(SECTION_TEST_STORAGE_KEY, JSON.stringify([...history.slice(-99), result])); } catch { /* La evaluación continúa sin almacenamiento. */ }
}
