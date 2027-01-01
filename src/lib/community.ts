export const communityApi = (import.meta.env.PUBLIC_COMMUNITY_API_URL ?? '').trim().replace(/\/+$/, '');

function browserId() {
  const key = 'pinomaker-visitor';
  try {
    const saved = localStorage.getItem(key);
    if (saved) return saved;

    const id = crypto.randomUUID();
    localStorage.setItem(key, id);
    return id;
  } catch {
    return null;
  }
}

export async function updateVisitCounts() {
  const counter = document.querySelector<HTMLElement>('[data-visit-counts]');
  const today = counter?.querySelector('[data-today]');
  const total = counter?.querySelector('[data-total]');
  if (!communityApi || !counter || !today || !total) return;

  try {
    const id = navigator.locks ? await navigator.locks.request('pinomaker-visitor', browserId) : browserId();
    const endpoint = `${communityApi}/visits`;
    let response = id && await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ browserId: id }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response || !response.ok) {
      response = await fetch(endpoint, { signal: AbortSignal.timeout(10_000) });
    }
    if (!response.ok) return;

    const counts = await response.json();
    if (!Number.isSafeInteger(counts.today) || !Number.isSafeInteger(counts.total)) return;

    const format = new Intl.NumberFormat(document.documentElement.lang);
    today.textContent = format.format(counts.today);
    total.textContent = format.format(counts.total);
  } catch {
    // Keep the placeholder visible when counts cannot be loaded.
  }
}
