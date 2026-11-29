import assert from 'node:assert/strict';
import test from 'node:test';
import { isConfirmedResistanceBreakout, type BreakoutBar } from './confirmed_breakout.ts';

function makeBars(count: number): BreakoutBar[] {
  return Array.from({ length: count }, () => ({
    open: 98, high: 100, low: 97, close: 99, volume: 1000,
  }));
}

test('confirms close above prior high with green candle and volume expansion', () => {
  const bars = makeBars(252);
  bars.push({ open: 100.2, high: 102, low: 100, close: 101, volume: 1601 });
  assert.equal(isConfirmedResistanceBreakout(bars), true);
});

test('does not call a price near the old high a breakout', () => {
  const bars = makeBars(252);
  bars.push({ open: 99.7, high: 101, low: 99, close: 99.9, volume: 3000 });
  assert.equal(isConfirmedResistanceBreakout(bars), false);
});

test('rejects a close above resistance without >1.5x volume', () => {
  const bars = makeBars(252);
  bars.push({ open: 100.2, high: 102, low: 100, close: 101, volume: 1500 });
  assert.equal(isConfirmedResistanceBreakout(bars), false);
});

test('rejects a red candle even when it trades above resistance on high volume', () => {
  const bars = makeBars(252);
  bars.push({ open: 101.5, high: 102, low: 100, close: 101, volume: 2000 });
  assert.equal(isConfirmedResistanceBreakout(bars), false);
});

test('requires at least 20 prior sessions for the volume baseline', () => {
  const bars = makeBars(20);
  bars.push({ open: 100.2, high: 102, low: 100, close: 101, volume: 2000 });
  assert.equal(isConfirmedResistanceBreakout(bars), true);
  assert.equal(isConfirmedResistanceBreakout(bars.slice(0, 20)), false);
});
