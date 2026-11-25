/**
 * PIN code → districts and state, through this site's /api/pincode route (India Post data,
 * cached on the server). Not part of the application backend; no key is involved.
 */
export type PinCodeResult =
  | { ok: true; data: { districts: string[]; states: string[] } }
  | { ok: false; reason: 'not-found' | 'unavailable' };

const TIMEOUT_MS = 8000;

export async function lookupPinCode(pin: string, signal?: AbortSignal): Promise<PinCodeResult> {
  const controller = new AbortController();
  const abort = () => controller.abort();
  signal?.addEventListener('abort', abort);
  const timer = setTimeout(abort, TIMEOUT_MS);
  try {
    const res = await fetch(`/api/pincode/${encodeURIComponent(pin)}`, { signal: controller.signal });
    if (res.status === 404) return { ok: false, reason: 'not-found' };
    if (!res.ok) return { ok: false, reason: 'unavailable' };
    const data = (await res.json()) as { districts?: string[]; states?: string[] };
    if (!data.districts?.length && !data.states?.length) return { ok: false, reason: 'not-found' };
    return { ok: true, data: { districts: data.districts ?? [], states: data.states ?? [] } };
  } catch {
    return { ok: false, reason: 'unavailable' };
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener('abort', abort);
  }
}
