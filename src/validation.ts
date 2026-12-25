export function positiveInteger(value: number, flag: string): number {
  if (!Number.isInteger(value) || value <= 0) {
    throw new Error(`${flag} must be a positive integer`);
  }
  return value;
}

export function boundedInteger(value: number, flag: string, maximum: number): number {
  if (positiveInteger(value, flag) > maximum) {
    throw new Error(`${flag} must be at most ${maximum}`);
  }
  return value;
}

export const SUWAPPU_QUOTE_MAX_LEVERAGE = 20;

// The quote route answers a generic HTTP 500 below this, so check it here first.
export const SUWAPPU_QUOTE_MIN_MARGIN_USD = 10;

export function validateQuoteMargin(size: number, leverage: number, markPrice: number): void {
  const margin = (size * markPrice) / leverage;
  if (!Number.isFinite(margin) || margin < SUWAPPU_QUOTE_MIN_MARGIN_USD) {
    throw new Error(
      `Quotes need at least $${SUWAPPU_QUOTE_MIN_MARGIN_USD} of margin; this size and leverage come to about $${margin.toFixed(2)} at the current mark price`,
    );
  }
}

export function effectiveQuoteMaxLeverage(marketMaxLeverage: number): number {
  if (!Number.isFinite(marketMaxLeverage) || marketMaxLeverage <= 0) {
    throw new Error("No valid leverage limit returned for market");
  }
  return Math.min(marketMaxLeverage, SUWAPPU_QUOTE_MAX_LEVERAGE);
}

export function validatePerpsQuote(options: {
  market: string;
  side: string;
  size: number;
  leverage: number;
  maxLeverage: number;
}): "long" | "short" {
  const side = options.side.toLowerCase();
  if (side !== "long" && side !== "short") {
    throw new Error("--side must be long or short");
  }
  if (!Number.isFinite(options.size) || options.size <= 0) {
    throw new Error("--size must be positive");
  }
  if (!Number.isFinite(options.leverage) || options.leverage < 1) {
    throw new Error("--leverage must be at least 1");
  }
  if (!Number.isFinite(options.maxLeverage) || options.maxLeverage <= 0) {
    throw new Error(`No valid leverage limit returned for ${options.market}`);
  }
  if (options.leverage > options.maxLeverage) {
    throw new Error(
      `${options.market} supports at most ${options.maxLeverage}x leverage; requested ${options.leverage}x`,
    );
  }
  return side;
}

export function validateAddress(address: string): string {
  if (address !== address.trim()) {
    throw new Error("HyperLiquid address must not contain leading or trailing whitespace");
  }
  if (!/^0x[a-fA-F0-9]{40}$/.test(address)) {
    throw new Error("HyperLiquid address must be a 0x-prefixed 20-byte address");
  }
  return address;
}
