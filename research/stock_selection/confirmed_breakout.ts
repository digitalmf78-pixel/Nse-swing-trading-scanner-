export interface BreakoutBar {
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

/**
 * Confirms a resistance breakout only when the latest completed candle closes
 * >0.3% above the previous 252-session high, is green, and trades at >1.5x
 * the prior 20-session average volume. The current candle is excluded from
 * the resistance and volume baselines.
 */
export function isConfirmedResistanceBreakout(bars: BreakoutBar[]): boolean {
  if (bars.length < 21) return false;

  const latest = bars[bars.length - 1];
  const history = bars.slice(0, -1);
  const priorHigh = Math.max(...history.slice(-252).map((bar) => bar.high));
  const prior20 = history.slice(-20);
  if (prior20.length !== 20 || priorHigh <= 0) return false;

  const avgVolume20 = prior20.reduce((sum, bar) => sum + bar.volume, 0) / 20;
  if (!Number.isFinite(avgVolume20) || avgVolume20 <= 0) return false;

  return latest.close > priorHigh * 1.003 &&
    latest.close > latest.open &&
    latest.volume > avgVolume20 * 1.5;
}
