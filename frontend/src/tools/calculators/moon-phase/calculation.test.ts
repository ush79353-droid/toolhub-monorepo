import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateMoonAge,
  calculateMoonIllumination,
  calculateMoonPhase,
  calculateMoonPhaseAngle,
  dateToJulianDay,
  findNextFullMoonJd,
  findNextNewMoonJd,
  findPreviousFullMoonJd,
  findPreviousNewMoonJd,
  getMoonPhaseName,
  getNextMoonPhase,
  isWaxingPhase,
  julianDayToIso,
  meanNewMoonJd,
  withEventFocus,
} from './calculation';
import { SYNODIC_MONTH, createEmptyInput } from './types';
import { evaluateMoonPhase, isValidCalendarDate } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('moon-phase-calculator', () => {
  it('classifies eight phases by phase angle', () => {
    assert.equal(getMoonPhaseName(0), 'New Moon');
    assert.equal(getMoonPhaseName(45), 'Waxing Crescent');
    assert.equal(getMoonPhaseName(90), 'First Quarter');
    assert.equal(getMoonPhaseName(135), 'Waxing Gibbous');
    assert.equal(getMoonPhaseName(180), 'Full Moon');
    assert.equal(getMoonPhaseName(225), 'Waning Gibbous');
    assert.equal(getMoonPhaseName(270), 'Last Quarter');
    assert.equal(getMoonPhaseName(315), 'Waning Crescent');
    assert.equal(getMoonPhaseName(359), 'New Moon');
  });

  it('moon age wraps within synodic month', () => {
    const jd = dateToJulianDay('2024-10-17');
    const age = calculateMoonAge(jd);
    assert.ok(age >= 0 && age < SYNODIC_MONTH);
  });

  it('illumination from phase angle: new≈0 full≈1', () => {
    assert.ok(calculateMoonIllumination(0) < 0.01);
    assert.ok(calculateMoonIllumination(180) > 0.99);
    assert.ok(
      Math.abs(calculateMoonIllumination(90) - 0.5) < 0.01
    );
  });

  it('phase angle from age', () => {
    assert.ok(Math.abs(calculateMoonPhaseAngle(0) - 0) < 1e-9);
    assert.ok(
      Math.abs(calculateMoonPhaseAngle(SYNODIC_MONTH / 2) - 180) < 0.01
    );
  });

  it('waxing vs waning', () => {
    assert.equal(isWaxingPhase(45), true);
    assert.equal(isWaxingPhase(225), false);
  });

  it('mean New Moon k=0 near 2000-01-06', () => {
    const iso = julianDayToIso(meanNewMoonJd(0));
    assert.equal(iso, '2000-01-06');
  });

  it('next New Moon is strictly after selected JD', () => {
    const jd = dateToJulianDay('2024-10-17');
    const next = findNextNewMoonJd(jd);
    assert.ok(next > jd);
    const prev = findPreviousNewMoonJd(jd);
    assert.ok(prev <= jd);
    assert.ok(next - prev < SYNODIC_MONTH + 0.5);
  });

  it('next Full Moon is strictly after selected JD', () => {
    const jd = dateToJulianDay('2024-10-17');
    const next = findNextFullMoonJd(jd);
    assert.ok(next > jd);
    const prev = findPreviousFullMoonJd(jd);
    assert.ok(prev <= jd);
  });

  it('getNextMoonPhase switches new/full', () => {
    const jd = dateToJulianDay('2026-01-15');
    assert.equal(getNextMoonPhase(jd, 'new'), findNextNewMoonJd(jd));
    assert.equal(getNextMoonPhase(jd, 'full'), findNextFullMoonJd(jd));
  });

  it('2024-10-17 near full (full / waxing-gibbous band)', () => {
    const r = calculateMoonPhase('2024-10-17');
    assert.ok(r.illumination > 0.9);
    assert.equal(r.phaseName, 'Full Moon');
    assert.ok(r.ageInDays > 12 && r.ageInDays < 17);
    assert.ok(r.secondaryLines.some((l) => l.includes('Transition')));
  });

  it('near solar-eclipse New Moons: low illumination', () => {
    for (const d of ['2017-08-21', '2024-04-08'] as const) {
      const r = calculateMoonPhase(d);
      assert.ok(
        r.illumination < 0.15,
        `${d} ill=${r.illumination}`
      );
    }
  });

  it('historical and future dates', () => {
    const past = calculateMoonPhase('1999-12-22');
    const future = calculateMoonPhase('2030-06-15');
    assert.ok(past.illumination >= 0 && past.illumination <= 1);
    assert.ok(future.ageInDays >= 0);
  });

  it('leap-year date and year boundary', () => {
    const leap = calculateMoonPhase('2024-02-29');
    const nye = calculateMoonPhase('2025-12-31');
    assert.equal(leap.selectedDate, '2024-02-29');
    assert.equal(nye.selectedDate, '2025-12-31');
  });

  it('JD round-trip for civil dates', () => {
    for (const d of ['1600-03-01', '2000-01-01', '2026-12-03', '2499-12-31']) {
      assert.equal(julianDayToIso(dateToJulianDay(d)), d);
    }
  });

  it('event focus does not change phase-on-date', () => {
    const base = calculateMoonPhase('2026-06-01');
    const focused = withEventFocus(base, 'new');
    assert.equal(focused.phaseName, base.phaseName);
    assert.equal(focused.focusedEventIso, base.nextNewMoonIso);
    assert.equal(focused.focusedEventLabel, 'Next New Moon');
  });

  it('evaluate defaults and invalid date', () => {
    const ok = evaluateMoonPhase(createEmptyInput('2024-10-17'));
    assert.ok(ok.result);
    assert.equal(ok.result?.phaseName, calculateMoonPhase('2024-10-17').phaseName);

    const bad = evaluateMoonPhase({
      date: 'not-a-date',
      displayMore: false,
      eventFocus: 'full',
      settingsOpen: true,
    });
    assert.equal(bad.result, null);
    assert.ok(bad.errors.date);
  });

  it('calendar validation rejects impossible dates', () => {
    assert.equal(isValidCalendarDate('2023-02-29'), false);
    assert.equal(isValidCalendarDate('2024-02-29'), true);
  });

  it('illumination boundaries continuous', () => {
    let prev = calculateMoonIllumination(0);
    for (let a = 1; a <= 180; a++) {
      const next = calculateMoonIllumination(a);
      assert.ok(next >= prev - 1e-12);
      prev = next;
    }
  });

  it('worked example matches engine', () => {
    const example = calculateMoonPhase(WORKED_EXAMPLE.inputs.dateIso);
    assert.equal(example.phaseName, WORKED_EXAMPLE.outputs.phaseName);
    assert.ok(Math.abs(example.illumination - WORKED_EXAMPLE.outputs.illumination) < 1e-6);
    assert.ok(Math.abs(example.ageInDays - WORKED_EXAMPLE.outputs.ageInDays) < 1e-6);
    assert.ok(Math.abs(example.phaseAngle - WORKED_EXAMPLE.outputs.phaseAngle) < 1e-6);
    assert.equal(example.isWaxing, WORKED_EXAMPLE.outputs.isWaxing);
    assert.equal(example.previousNewMoonIso, WORKED_EXAMPLE.outputs.previousNewMoonIso);
    assert.equal(example.nextNewMoonIso, WORKED_EXAMPLE.outputs.nextNewMoonIso);
    assert.equal(example.previousFullMoonIso, WORKED_EXAMPLE.outputs.previousFullMoonIso);
    assert.equal(example.nextFullMoonIso, WORKED_EXAMPLE.outputs.nextFullMoonIso);
    assert.equal(example.selectedDateLabel, WORKED_EXAMPLE.outputs.selectedDateLabel);
    assert.equal(example.primaryLabel, WORKED_EXAMPLE.outputs.primaryLabel);
  });
});
