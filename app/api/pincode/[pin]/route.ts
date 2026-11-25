import { NextResponse } from 'next/server';

/**
 * PIN code lookup for the Apply Now form (city and state auto-fill).
 * Source: India Post's public PIN code data via api.postalpincode.in (no key). Results are
 * cached for a day. Returns districts and states ordered by how many post offices use them.
 */
const SOURCE = 'https://api.postalpincode.in/pincode/';
const DAY = 60 * 60 * 24;

type PostOffice = { District?: string; State?: string };
type SourceResponse = Array<{ Status?: string; PostOffice?: PostOffice[] | null }>;

const byFrequency = (values: Array<string | undefined>) => {
  const counts = new Map<string, number>();
  for (const v of values) {
    const name = v?.trim();
    if (name) counts.set(name, (counts.get(name) ?? 0) + 1);
  }
  return [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([name]) => name);
};

export async function GET(_request: Request, { params }: { params: Promise<{ pin: string }> }) {
  const { pin } = await params;
  if (!/^[1-9]\d{5}$/.test(pin)) return NextResponse.json({ error: 'invalid-pin' }, { status: 400 });

  try {
    const res = await fetch(SOURCE + pin, { next: { revalidate: DAY }, signal: AbortSignal.timeout(6000) });
    if (!res.ok) return NextResponse.json({ error: 'unavailable' }, { status: 502 });
    const body = (await res.json()) as SourceResponse;
    const offices = body?.[0]?.Status === 'Success' ? (body[0].PostOffice ?? []) : [];
    if (!offices.length) return NextResponse.json({ error: 'not-found' }, { status: 404, headers: { 'Cache-Control': `public, max-age=${DAY}` } });
    return NextResponse.json(
      { pin, districts: byFrequency(offices.map((o) => o.District)), states: byFrequency(offices.map((o) => o.State)) },
      { headers: { 'Cache-Control': `public, max-age=${DAY}, s-maxage=${DAY}` } },
    );
  } catch {
    return NextResponse.json({ error: 'unavailable' }, { status: 502 });
  }
}
