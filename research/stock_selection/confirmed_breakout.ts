export interface BreakoutBar {
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

/**
 * Confirms a resistance breakout only when the latest completed candle closes
 * >0.3% above the previous 252 completed sessions' high, is green, and trades
 * at >1.5x the prior 20-session average volume. The current candle is excluded
 * from both historical baselines. A full 252-session resistance history is
 * mandatory; shorter histories fail closed rather than using a partial-year high.
 */
export function isConfirmedResistanceBreakout(bars: BreakoutBar[]): boolean {
  // 252 prior sessions are required, plus the latest completed breakout candle.
  if (bars.length < 253) return false;

  const latest = bars[bars.length - 1];
  const history = bars.slice(0, -1);
  const prior252 = history.slice(-252);
  const prior20 = history.slice(-20);
  if (prior252.length !== 252 || prior20.length !== 20) return false;

  const priorHigh = Math.max(...prior252.map((bar) => bar.high));
  if (!Number.isFinite(priorHigh) || priorHigh <= 0) return false;

  const avgVolume20 = prior20.reduce((sum, bar) => sum + bar.volume, 0) / 20;
  if (!Number.isFinite(avgVolume20) || avgVolume20 <= 0) return false;

  return latest.close > priorHigh * 1.003 &&
    latest.close > latest.open &&
    latest.volume > avgVolume20 * 1.5;
}
