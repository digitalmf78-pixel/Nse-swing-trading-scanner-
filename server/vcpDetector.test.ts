import assert from 'node:assert/strict';
import testCase from 'node:test';
import { detectVcp, type VcpBar } from './vcpDetector.ts';

function fixture(opts: { downtrend?: boolean; flatLows?: boolean; noTaper?: boolean; breakout?: boolean } = {}): VcpBar[] {
  const bars: VcpBar[] = [];
  let previous = 50;
  for (let i = 0; i < 80; i++) {
    const close = opts.downtrend ? 180 - i * 0.7 : 50 + i * 0.7;
    bars.push({ date: String(i), open: close - 0.2, high: close + 0.6, low: close - 0.6, close, volume: 1000 });
    previous = close;
  }
  const legs = [
    { low: 100, width: 10, volume: 900 },
    { low: opts.flatLows ? 100 : 103, width: 6, volume: opts.noTaper ? 900 : 700 },
    { low: opts.flatLows ? 100 : 105, width: 3, volume: opts.noTaper ? 900 : 500 },
  ];
  for (let leg = 0; leg < 3; leg++) {
    const x = legs[leg];
    for (let i = 0; i < 13; i++) {
      const close = x.low + x.width * (0.45 + (i % 3) * 0.01);
      bars.push({ date: `leg-${leg}-${i}`, open: close - 0.1, high: x.low + x.width, low: x.low, close, volume: x.volume });
    }
  }
  const pivot = Math.max(...bars.slice(-39).map((bar) => bar.high));
  const close = opts.breakout ? pivot + 2 : previous + 1;
  bars.push({ date: 'last', open: close - 0.5, high: close + 0.5, low: close - 1, close, volume: opts.breakout ? 2000 : 400 });
  return bars;
}

testCase('rejects a contracting pattern without EMA21 > EMA44 uptrend', () => {
  assert.equal(detectVcp(fixture({ downtrend: true })).status, 'NONE');
});

testCase('rejects contraction without rising pivot lows', () => {
  assert.equal(detectVcp(fixture({ flatLows: true })).status, 'NONE');
});

testCase('rejects contraction without volume taper in every leg', () => {
  assert.equal(detectVcp(fixture({ noTaper: true })).status, 'NONE');
});

testCase('classifies a valid contraction as WATCH until breakout', () => {
  assert.equal(detectVcp(fixture()).status, 'WATCH');
});

testCase('requires pivot close, green candle and 1.5x volume for breakout confirmation', () => {
  assert.equal(detectVcp(fixture({ breakout: true })).status, 'BREAKOUT_CONFIRMED');
});

testCase('returns DATA_NOT_AVAILABLE when history is insufficient', () => {
  assert.equal(detectVcp(fixture().slice(0, 40)).status, 'DATA_NOT_AVAILABLE');
});
