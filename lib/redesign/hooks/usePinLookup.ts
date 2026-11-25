'use client';

import { useEffect, useRef, useState } from 'react';
import { lookupPinCode } from '@/lib/redesign/services/pincodeService';
import { stateOptions } from '@/lib/redesign/data/applyOptions';

export type PinLookupStatus = 'idle' | 'loading' | 'filled' | 'partly-kept' | 'kept' | 'partial' | 'not-found' | 'unavailable';
export interface PinLookup {
  status: PinLookupStatus;
  /** Districts for the PIN code, most post offices first */
  cities: string[];
}

const norm = (s: string) => s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z]/g, '');
/** The lookup's state name as it appears in the form's state list, if it matches one. */
const matchState = (name: string) => stateOptions.find((o) => norm(o.value) === norm(name))?.value;

/**
 * Looks up a PIN code once it has six valid digits (after a short pause) and fills city and
 * state. A field is only filled while it is empty or still holds the value filled earlier,
 * so a city or state the visitor typed is never replaced. Separate from the application
 * backend: it uses /api/pincode (India Post data).
 */
export function usePinLookup(pin: string, city: string, state: string, fill: (patch: { city?: string; state?: string }) => void): PinLookup {
  const [result, setResult] = useState<PinLookup>({ status: 'idle', cities: [] });
  const filled = useRef<{ city?: string; state?: string }>({});
  const current = useRef({ city, state });
  current.current = { city, state };
  const fillRef = useRef(fill);
  fillRef.current = fill;
  const valid = /^[1-9]\d{5}$/.test(pin);

  useEffect(() => {
    if (!valid) {
      setResult({ status: 'idle', cities: [] });
      return;
    }
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setResult({ status: 'loading', cities: [] });
      const res = await lookupPinCode(pin, controller.signal);
      if (controller.signal.aborted) return;
      if (!res.ok) {
        setResult({ status: res.reason, cities: [] });
        return;
      }
      const foundCity = res.data.districts[0];
      const foundState = res.data.states.length === 1 ? matchState(res.data.states[0]) : undefined;
      const now = current.current;
      const patch: { city?: string; state?: string } = {};
      if (foundCity && (!now.city || now.city === filled.current.city)) patch.city = foundCity;
      if (foundState && (!now.state || now.state === filled.current.state)) patch.state = foundState;
      filled.current = { ...filled.current, ...patch };
      if (patch.city !== undefined || patch.state !== undefined) fillRef.current(patch);
      const both = patch.city !== undefined && patch.state !== undefined;
      const some = patch.city !== undefined || patch.state !== undefined;
      const status: PinLookupStatus = !foundCity || !foundState ? 'partial' : both ? 'filled' : some ? 'partly-kept' : 'kept';
      setResult({ status, cities: res.data.districts });
    }, 350);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [pin, valid]);

  return result;
}

/** Hint under the PIN code field. */
export function pinLookupHint(r: PinLookup): string | undefined {
  switch (r.status) {
    case 'loading':
      return 'Finding city and state…';
    case 'filled':
      return 'City and state filled from your PIN code. You can change them.';
    case 'partly-kept':
      return 'Filled from your PIN code. We kept the details you entered yourself.';
    case 'kept':
      return 'PIN code found. We kept the city and state you entered.';
    case 'partial':
      return 'PIN code found. Please check the city and state.';
    case 'not-found':
      return 'We could not find this PIN code. Please check it, or enter city and state yourself.';
    case 'unavailable':
      return 'City and state could not be looked up right now. Please enter them yourself.';
    default:
      return undefined;
  }
}
