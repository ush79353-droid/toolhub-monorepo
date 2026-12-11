import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateDaysUntilFall,
  equinoxMsForYear,
  julianDayToUnixMs,
  marchEquinoxJde,
  nextAutumnalEquinoxMs,
  septemberEquinoxJde,
  toDateOnlyIso,
} from './calculation';
import { evaluateDaysUntilFall } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('days-until-fall equinox engine', () => {
  it('September 2024 equinox lands on Sep 22 UTC calendar day', () => {
    const ms = julianDayToUnixMs(septemberEquinoxJde(2024));
    const iso = new Date(ms).toISOString();
    // Meeus approx should be within ~15 minutes of published ~12:43 UT Sep 22.
    assert.match(iso, /^2024-09-22T/);
    const published = Date.UTC(2024, 8, 22, 12, 43, 0);
    assert.ok(Math.abs(ms - published) < 20 * 60_000);
  });

  it('March 2025 equinox lands on Mar 20 UTC calendar day', () => {
    const ms = julianDayToUnixMs(marchEquinoxJde(2025));
    const iso = new Date(ms).toISOString();
    assert.match(iso, /^2025-03-20T/);
    const published = Date.UTC(2025, 2, 20, 9, 1, 0);
    assert.ok(Math.abs(ms - published) < 20 * 60_000);
  });

  it('Northern next equinox after midsummer is September same year', () => {
    const from = Date.UTC(2026, 6, 1, 12, 0, 0); // Jul 1
    const next = nextAutumnalEquinoxMs(from, 'northern');
    assert.equal(toDateOnlyIso(next).slice(0, 7) >= '2026-09', true);
    assert.equal(new Date(next).getUTCFullYear(), 2026);
    assert.ok(next > from);
  });

  it('Northern next equinox after October rolls to next year', () => {
    const from = Date.UTC(2026, 9, 1, 12, 0, 0); // Oct 1
    const next = nextAutumnalEquinoxMs(from, 'northern');
    assert.equal(new Date(next).getUTCFullYear(), 2027);
    assert.ok(next > from);
  });

  it('Southern next equinox after January is March same year', () => {
    const from = Date.UTC(2026, 0, 15, 12, 0, 0);
    const next = nextAutumnalEquinoxMs(from, 'southern');
    assert.equal(new Date(next).getUTCFullYear(), 2026);
    assert.ok(next > from);
  });

  it('Southern next equinox after April rolls to next March', () => {
    const from = Date.UTC(2026, 3, 15, 12, 0, 0);
    const next = nextAutumnalEquinoxMs(from, 'southern');
    assert.equal(new Date(next).getUTCFullYear(), 2027);
    assert.ok(next > from);
  });

  it('countdown parts for a fixed 2d 2h 30m span', () => {
    const from = Date.UTC(2027, 0, 1, 10, 0, 0);
    const to = Date.UTC(2027, 0, 3, 12, 30, 0);
    const r = calculateDaysUntilFall(from, to, 'northern', '2027-01-01');
    assert.equal(r.days, 2);
    assert.equal(r.hours, 2);
    assert.equal(r.minutes, 30);
    assert.equal(r.seconds, 0);
    assert.equal(r.isPast, false);
  });

  it('past manual target yields zero without negative units', () => {
    const from = Date.UTC(2026, 10, 1, 0, 0, 0);
    const past = Date.UTC(2026, 8, 22, 12, 0, 0);
    const r = calculateDaysUntilFall(from, past, 'northern', '2026-11-01');
    assert.equal(r.isPast, true);
    assert.equal(r.days, 0);
    assert.equal(r.hours, 0);
    assert.equal(r.seconds, 0);
  });

  it('equinoxMsForYear matches hemisphere mapping', () => {
    const n = equinoxMsForYear(2024, 'northern');
    const s = equinoxMsForYear(2024, 'southern');
    assert.ok(new Date(n).getUTCMonth() === 8); // September
    assert.ok(new Date(s).getUTCMonth() === 2); // March
  });

  it('validation auto-fills northern equinox and rejects empty From', () => {
    const empty = evaluateDaysUntilFall({
      fromDate: '',
      hemisphere: 'northern',
      equinoxIsoLocal: '',
      equinoxAuto: true,
      fromFollowsNow: false,
    });
    assert.ok(empty.errors.fromDate);

    const fromMs = Date.UTC(2026, 0, 1, 0, 0, 0);
    const ok = evaluateDaysUntilFall(
      {
        fromDate: '2026-01-01',
        hemisphere: 'northern',
        equinoxIsoLocal: '',
        equinoxAuto: true,
        fromFollowsNow: false,
      },
      fromMs
    );
    assert.ok(ok.result);
    assert.equal(ok.result?.equinoxKind, 'september');
    assert.equal(ok.result?.isPast, false);
    assert.ok((ok.result?.days ?? 0) > 200);
  });

  it('validation southern uses March equinox', () => {
    const fromMs = Date.UTC(2026, 0, 1, 0, 0, 0);
    const ok = evaluateDaysUntilFall(
      {
        fromDate: '2026-01-01',
        hemisphere: 'southern',
        equinoxIsoLocal: '',
        equinoxAuto: true,
        fromFollowsNow: false,
      },
      fromMs
    );
    assert.equal(ok.result?.equinoxKind, 'march');
    assert.ok(ok.result && ok.result.days < 100);
  });

  it('worked example matches engine', () => {
    const worked = calculateDaysUntilFall(
      WORKED_EXAMPLE.inputs.fromMs,
      WORKED_EXAMPLE.inputs.equinoxMs,
      WORKED_EXAMPLE.inputs.hemisphere,
      WORKED_EXAMPLE.inputs.fromDateIso,
    );
    assert.equal(worked.days, WORKED_EXAMPLE.outputs.days);
    assert.equal(worked.hours, WORKED_EXAMPLE.outputs.hours);
    assert.equal(worked.minutes, WORKED_EXAMPLE.outputs.minutes);
    assert.equal(worked.seconds, WORKED_EXAMPLE.outputs.seconds);
    assert.equal(worked.totalSeconds, WORKED_EXAMPLE.outputs.totalSeconds);
    assert.equal(
      worked.totalMilliseconds,
      WORKED_EXAMPLE.outputs.totalMilliseconds,
    );
    assert.equal(worked.isZero, WORKED_EXAMPLE.outputs.isZero);
    assert.equal(worked.isPast, WORKED_EXAMPLE.outputs.isPast);
    assert.equal(worked.equinoxKind, WORKED_EXAMPLE.outputs.equinoxKind);
    assert.equal(worked.primaryLabel, WORKED_EXAMPLE.outputs.primaryLabel);
    assert.equal(worked.statusLabel, WORKED_EXAMPLE.outputs.statusLabel);
  });
});
