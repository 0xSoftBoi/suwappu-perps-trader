import { isRegionRestricted, perpsApi, type FundingPoint } from "./api.js";

export const MAX_FUNDING_HOURS = 24;

export interface FundingTrend {
  market: string;
  hours: number;
  /** "no_data": nothing captured in the window. "unavailable": the read failed. */
  status: "ok" | "no_data" | "unavailable";
  samples: number;
  firstAt: string | null;
  latestAt: string | null;
  averageRate: number | null;
  minRate: number | null;
  maxRate: number | null;
  firstRate: number | null;
  latestRate: number | null;
}

export function summarizeFunding(
  market: string,
  hours: number,
  points: FundingPoint[] | null,
): FundingTrend {
  const usable = (points ?? []).filter(
    (point): point is { ts: string; fundingRate: number } => point.fundingRate !== null,
  );
  const rates = usable.map((point) => point.fundingRate);
  const first = usable[0];
  const latest = usable[usable.length - 1];
  return {
    market,
    hours,
    status: points === null ? "unavailable" : usable.length ? "ok" : "no_data",
    samples: usable.length,
    firstAt: first?.ts ?? null,
    latestAt: latest?.ts ?? null,
    averageRate: rates.length
      ? Number((rates.reduce((sum, rate) => sum + rate, 0) / rates.length).toFixed(12))
      : null,
    minRate: rates.length ? Math.min(...rates) : null,
    maxRate: rates.length ? Math.max(...rates) : null,
    firstRate: first?.fundingRate ?? null,
    latestRate: latest?.fundingRate ?? null,
  };
}

/**
 * Call only after a successful positions read (perpsApi enforces it). A failed
 * history read must not hide the risk snapshot; a region block stops everything.
 */
export async function fundingTrends(
  markets: string[],
  hours: number,
  now = new Date(),
): Promise<FundingTrend[]> {
  const start = new Date(now.getTime() - hours * 3_600_000);
  const trends: FundingTrend[] = [];
  // One at a time: the free tier allows 30 requests a minute.
  for (const market of new Set(markets)) {
    let points: FundingPoint[] | null = null;
    try {
      points = await perpsApi.fundingHistory(market.replace(/-USD$/, ""), start);
    } catch (error) {
      if (isRegionRestricted(error)) throw error;
    }
    trends.push(summarizeFunding(market, hours, points));
  }
  return trends;
}
