import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  buildParamsFromUi,
  calculateNewInfections,
  calculateZombieHumanRatio,
  generateZombieResult,
  initializePopulationCompartments,
  simulateZombieOutbreak,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('compartment init', () => {
  it('does not double-count infected and immune', () => {
    const c = initializePopulationCompartments({
      humans: 1000,
      zombies: 5,
      infected: 100,
      immunityPct: 10,
    });
    assert.equal(c.E0, 100);
    assert.equal(c.R0, 100);
    assert.equal(c.S0, 800);
    assert.equal(c.Z0, 5);
    assert.equal(c.S0 + c.E0 + c.I0 + c.R0, 1000);
  });

  it('caps infected at humans', () => {
    const c = initializePopulationCompartments({
      humans: 50,
      zombies: 1,
      infected: 200,
      immunityPct: 0,
    });
    assert.equal(c.E0, 50);
    assert.equal(c.S0, 0);
  });
});

describe('infection and ratio', () => {
  it('caps new infections at S', () => {
    const n = calculateNewInfections({
      S: 10,
      E: 0,
      I: 0,
      Z: 1e9,
      transmissionProb: 1,
      contactRate: 1e6,
      defenseFactor: 0,
    });
    assert.equal(n, 10);
  });

  it('returns null ratio when humans are zero', () => {
    assert.equal(calculateZombieHumanRatio(100, 0), null);
    assert.equal(calculateZombieHumanRatio(50, 25), 2);
  });
});

describe('simulation', () => {
  it('is deterministic and conserves population', () => {
    const params = buildParamsFromUi({
      humans: 10_000,
      zombies: 10,
      infected: 5,
      transmissionPct: 40,
      contactRate: 1.5,
      incubationDays: 2,
      conversionPct: 50,
      immunityPct: 5,
      zombieRemovalPct: 1,
      activityPct: 100,
      efficiencyPct: 100,
      defensePct: 0,
      recoveryPct: 0,
      days: 30,
    });
    const a = simulateZombieOutbreak(params);
    const b = simulateZombieOutbreak(params);
    assert.equal(a.points.length, b.points.length);
    assert.deepEqual(a.points[a.points.length - 1], b.points[b.points.length - 1]);
    assert.ok(a.maxConservationDrift < 1e-6);
    const last = a.points[a.points.length - 1]!;
    assert.ok(last.S >= 0 && last.E >= 0 && last.I >= 0 && last.Z >= 0 && last.R >= 0);
  });

  it('never produces NaN or negative pops', () => {
    const params = buildParamsFromUi({
      humans: 1000,
      zombies: 0,
      infected: 0,
      transmissionPct: 50,
      contactRate: 2,
      incubationDays: 1,
      conversionPct: 100,
      immunityPct: 0,
      zombieRemovalPct: 0,
      activityPct: 100,
      efficiencyPct: 100,
      defensePct: 0,
      recoveryPct: 0,
      days: 14,
    });
    const { points } = simulateZombieOutbreak(params);
    for (const p of points) {
      assert.ok(Number.isFinite(p.S));
      assert.ok(Number.isFinite(p.Z));
      assert.ok(p.humans >= 0);
      assert.ok(p.zombies >= 0);
    }
  });

  it('grows zombies under classic-like pressure', () => {
    const params = buildParamsFromUi({
      humans: 100_000,
      zombies: 50,
      infected: 20,
      transmissionPct: 60,
      contactRate: 2,
      incubationDays: 1,
      conversionPct: 60,
      immunityPct: 0,
      zombieRemovalPct: 0,
      activityPct: 100,
      efficiencyPct: 100,
      defensePct: 0,
      recoveryPct: 0,
      days: 40,
    });
    const result = generateZombieResult({
      scenarioId: 'classic',
      params,
      initialHumans: 100_000,
      initialZombies: 50,
    });
    assert.ok(result.finalZombies > 50);
    assert.ok(result.finalHumans < 100_000);
    assert.ok(result.totalConversions > 0);
  });
});

describe('worked example', () => {
  it('matches verified classic outbreak scenario', () => {
    const { scenarioId, initialHumans, initialZombies, ...ui } = WORKED_EXAMPLE.inputs;
    const params = buildParamsFromUi(ui);
    const result = generateZombieResult({
      scenarioId,
      params,
      initialHumans,
      initialZombies,
    });
    assert.ok(Math.abs(result.finalHumans - WORKED_EXAMPLE.outputs.finalHumans) < 1e-6);
    assert.ok(Math.abs(result.finalZombies - WORKED_EXAMPLE.outputs.finalZombies) < 1e-3);
    assert.ok(
      Math.abs(result.humanPctRemaining - WORKED_EXAMPLE.outputs.humanPctRemaining) < 1e-12,
    );
    assert.ok(Math.abs(result.finalRatio! - WORKED_EXAMPLE.outputs.finalRatio) < 1e-3);
    assert.equal(result.status, WORKED_EXAMPLE.outputs.status);
    assert.equal(result.statusLabel, WORKED_EXAMPLE.outputs.statusLabel);
    assert.ok(Math.abs(result.totalInfections - WORKED_EXAMPLE.outputs.totalInfections) < 1e-3);
    assert.ok(Math.abs(result.totalConversions - WORKED_EXAMPLE.outputs.totalConversions) < 1e-3);
    assert.ok(Math.abs(result.peakZombies - WORKED_EXAMPLE.outputs.peakZombies) < 1e-3);
    assert.equal(result.peakZombieDay, WORKED_EXAMPLE.outputs.peakZombieDay);
    assert.equal(result.conservationOk, WORKED_EXAMPLE.outputs.conservationOk);
  });
});
