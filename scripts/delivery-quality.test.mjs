import test from 'node:test';
import assert from 'node:assert/strict';
import { assessFreshness, assessNseSessionCompleteness, calculateDeliveryCycles, expectedNseTradingSessions, lastNseTradingSessions, liquidityFlag, parseCsvLine, parseMainboardSymbols } from './delivery-quality.mjs';

test('recent EOD session is READY', () => {
  assert.deepEqual(assessFreshness('2026-11-23', '2026-11-24'), { ageDays: 1, freshnessStatus: 'FRESH', status: 'READY' });
});
test('weekend gap remains fresh within the configured age window', () => {
  assert.equal(assessFreshness('2026-11-20', '2026-11-23').status, 'READY');
});
test('old session is never labelled READY', () => {
  assert.equal(assessFreshness('2026-11-10', '2026-11-24').status, 'STALE_DATA');
});
test('future or invalid session date fails closed', () => {
  assert.equal(assessFreshness('2026-11-25', '2026-11-24').status, 'STALE_DATA');
  assert.equal(assessFreshness('bad-date', '2026-11-24').status, 'STALE_DATA');
  assert.equal(assessFreshness('2026-02-31', '2026-11-24').status, 'STALE_DATA');
});
test('low volume is review-only and does not alter eligibility', () => {
  assert.equal(liquidityFlag(1), 'LOW_VOLUME_REVIEW');
  assert.equal(liquidityFlag(999), 'LOW_VOLUME_REVIEW');
  assert.equal(liquidityFlag(1000), 'OK');
});
test('official main-board CSV parser validates schema and EQ/BE/BZ rows', () => {
  const rows = ['SYMBOL,NAME OF COMPANY,SERIES,DATE OF LISTING,PAID UP VALUE,MARKET LOT,ISIN NUMBER,FACE VALUE'];
  for (let i = 0; i < 1001; i += 1) rows.push('SYM' + i + ',"Example, Limited",EQ,01-JAN-2020,10,1,INE000A01000,10');
  rows.push('BETA,Example Beta Limited,BE,01-JAN-2020,10,1,INE000B01000,10');
  const symbols = parseMainboardSymbols(rows.join('\n'));
  assert.equal(symbols.size, 1002);
  assert.ok(symbols.has('SYM0'));
  assert.ok(symbols.has('BETA'));
});

test('CSV parser preserves quoted commas and escaped quotes', () => {
  assert.deepEqual(parseCsvLine('ABC,"Example, Limited","A ""quoted"" name",EQ'), [
    'ABC', 'Example, Limited', 'A "quoted" name', 'EQ'
  ]);
});

test('Cycle A counts only the current consecutive run of qualifying rolling five-session averages', () => {
  const uninterrupted = calculateDeliveryCycles(Array(15).fill(60));
  assert.equal(uninterrupted.rolling5dPassCount, 11);
  assert.equal(uninterrupted.cycleA, true);

  const broken = calculateDeliveryCycles([...Array(13).fill(60), 40, ...Array(5).fill(60)]);
  assert.equal(broken.rolling5dPassCount, 1);
  assert.equal(broken.cycleA, false);
});
test('30-day Cycle B counts qualifying individual sessions independently', () => {
  const result = calculateDeliveryCycles([60, 59, 61, 40, 62, 30, 63, 20, 64]);
  assert.equal(result.dailyPassCount, 5);
  assert.equal(result.cycleB, true);
  assert.equal(result.cycleA, false);
  assert.equal(result.deliveryCyclePass, true);
});
test('exactly 60 qualifies and missing values fail rolling windows', () => {
  const result = calculateDeliveryCycles([60, 60, null, 60, 60, 60, 60, 60, 60, 60]);
  assert.equal(result.dailyPassCount, 9);
  assert.equal(result.rolling5dPassCount, 3);
  assert.equal(result.cycleA, false);
  assert.equal(result.cycleB, true);
});
test('out-of-range delivery percentages are invalid for both Cycle A and Cycle B', () => {
  const result = calculateDeliveryCycles([101, -1, 60, 60, 60, 60, 60, 60]);
  assert.equal(result.dailyPassCount, 6);
  assert.equal(result.cycleB, true);
  assert.equal(result.rolling5dPassCount, 2);
  assert.equal(result.cycleA, false);
});

test('Cycle A and Cycle B both fail when neither threshold is met', () => {
  const result = calculateDeliveryCycles([59, 59, 59, 59, 59, 59, 59, 59, 59]);
  assert.equal(result.cycleA, false);
  assert.equal(result.cycleB, false);
  assert.equal(result.deliveryCyclePass, false);
});


test('official NSE calendar includes special weekend sessions and excludes holidays', () => {
  const calendar = { years: { '2026': { holidays: ['2026-11-08','2026-11-10'], special_sessions: { '2026-11-08': 'Muhurat Trading' } } } };
  assert.deepEqual(expectedNseTradingSessions('2026-11-07','2026-11-11',calendar), ['2026-11-08','2026-11-09','2026-11-11']);
});

test('missing full NSE trading session fails completeness closed', () => {
  const expected = ['2026-11-06','2026-11-08','2026-11-09','2026-11-11'];
  const check = assessNseSessionCompleteness(expected, ['2026-11-06','2026-11-09','2026-11-11']);
  assert.equal(check.complete, false);
  assert.deepEqual(check.missingDates, ['2026-11-08']);
  assert.equal(assessNseSessionCompleteness(expected, expected).complete, true);
});

test('unknown calendar year is never guessed from weekdays', () => {
  assert.throws(() => expectedNseTradingSessions('2027-01-01','2027-01-03',{years:{'2026':{holidays:[]}}}), /missing year 2027/);
});

test('200-session cache window selects the latest 200 official NSE sessions', () => {
  const sessions = lastNseTradingSessions('2026-11-24', { years: { '2026': { holidays: [] } } }, 200, 300);
  assert.equal(sessions.length, 200);
  assert.equal(sessions.at(-1), '2026-11-24');
  assert.ok(sessions.every(date => ![0, 6].includes(new Date(date + 'T00:00:00Z').getUTCDay())));
  assert.deepEqual(sessions, [...sessions].sort());
});
test('200-session cache fails closed when official calendar coverage is insufficient', () => {
  assert.throws(() => lastNseTradingSessions('2026-11-24', { years: { '2026': { holidays: [] } } }, 250, 300), /provides only/);
});
