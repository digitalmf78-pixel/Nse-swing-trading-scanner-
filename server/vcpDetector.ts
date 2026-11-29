export interface VcpBar {
  date: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export type VcpStatus = 'DATA_NOT_AVAILABLE' | 'NONE' | 'WATCH' | 'BREAKOUT_CONFIRMED';

export interface VcpDetection {
  status: VcpStatus;
  detail: string;
  ranges: [number, number, number] | null;
}

function ema(values: number[], period: number): number | null {
  if (values.length < period) return null;
  const k = 2 / (period + 1);
  let value = values.slice(0, period).reduce((a, b) => a + b, 0) / period;
  for (let i = period; i < values.length; i++) value = values[i] * k + value * (1 - k);
  return value;
}

function avgVolume(bars: VcpBar[]): number {
  return bars.length ? bars.reduce((sum, bar) => sum + bar.volume, 0) / bars.length : 0;
}

function rangePct(bars: VcpBar[]): number {
  const high = Math.max(...bars.map((bar) => bar.high));
  const low = Math.min(...bars.map((bar) => bar.low));
  return low > 0 ? ((high - low) / low) * 100 : 0;
}

export function detectVcp(bars: VcpBar[]): VcpDetection {
  if (bars.length < 45) {
    return { status: 'DATA_NOT_AVAILABLE', detail: 'VCP needs at least 45 OHLCV bars.', ranges: null };
  }

  const closes = bars.map((bar) => bar.close);
  const ema21 = ema(closes, 21);
  const ema44 = ema(closes, 44);
  const last = bars[bars.length - 1];
  if (ema21 === null || ema44 === null) {
    return { status: 'DATA_NOT_AVAILABLE', detail: 'EMA21/EMA44 history unavailable.', ranges: null };
  }

  // The latest candle is kept outside the three 13-session contraction legs.
  const base = bars.slice(-40, -1);
  const segments = [base.slice(0, 13), base.slice(13, 26), base.slice(26, 39)];
  const [s1, s2, s3] = segments;
  const ranges = [rangePct(s1), rangePct(s2), rangePct(s3)] as [number, number, number];
  const lows = segments.map((segment) => Math.min(...segment.map((bar) => bar.low)));
  const volumes = segments.map(avgVolume);
  const priorUptrend = last.close > ema21 && ema21 > ema44;
  const contracting = ranges[0] >= 7 && ranges[1] < ranges[0] &&
    ranges[2] < ranges[1] && ranges[2] <= ranges[0] * 0.65;
  const higherLows = lows[0] < lows[1] && lows[1] < lows[2];
  const volumeTaper = volumes[0] > volumes[1] && volumes[1] > volumes[2];

  const watch = priorUptrend && contracting && higherLows && volumeTaper;
  if (!watch) {
    const failed = [
      !priorUptrend ? 'prior uptrend absent (Close > EMA21 > EMA44)' : null,
      !contracting ? 'three-range contraction failed' : null,
      !higherLows ? 'higher-low pivot structure failed' : null,
      !volumeTaper ? 'volume did not taper across all three legs' : null,
    ].filter(Boolean).join('; ');
    return {
      status: 'NONE',
      detail: `No VCP: ${failed}. Ranges ${ranges.map((x) => x.toFixed(1) + '%').join(' → ')}.`,
      ranges,
    };
  }

  const pivotHigh = Math.max(...base.map((bar) => bar.high));
  const prior20Volume = avgVolume(bars.slice(-21, -1));
  const breakout = last.close > pivotHigh && last.close > last.open &&
    prior20Volume > 0 && last.volume >= prior20Volume * 1.5;

  const rangeText = ranges.map((x) => x.toFixed(1) + '%').join(' → ');
  if (breakout) {
    return {
      status: 'BREAKOUT_CONFIRMED',
      detail: `VCP BREAKOUT CONFIRMED: close above 39-session pivot with green candle and ≥1.5x prior-20-session volume. Ranges ${rangeText}.`,
      ranges,
    };
  }
  return {
    status: 'WATCH',
    detail: `VCP WATCH: uptrend, contracting ranges, higher lows and tapering volume; breakout not confirmed. Ranges ${rangeText}.`,
    ranges,
  };
}
