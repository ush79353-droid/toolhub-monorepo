import assert from 'node:assert/strict';
import {
  buildParamsFromUi,
  calculateExtinctionTime,
  calculatePopulationCrossover,
  generatePopulationChartData,
  generateVampireResult,
  lotkaVolterraDeriv,
  simulateVampireApocalypse,
} from './calculation';
import { scenarioById } from './types';
import { evaluateVampireApocalypse } from './validation';
import { createEmptyInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

function approx(a: number, b: number, tol = 1e-9) {
  assert.ok(Math.abs(a - b) <= tol, `expected ${a} ≈ ${b}`);
}

{
  const p = scenarioById('vampire-outbreak').params;
  const points = simulateVampireApocalypse(p);
  assert.equal(points[0]!.H, p.H0);
  assert.equal(points[0]!.V, p.V0);
  assert.ok(points.length > 10);
  for (const pt of points) {
    assert.ok(pt.H >= 0 && pt.V >= 0);
    assert.ok(Number.isFinite(pt.H) && Number.isFinite(pt.V));
  }
  const again = simulateVampireApocalypse(p);
  assert.equal(again.length, points.length);
  assert.equal(again[again.length - 1]!.H, points[points.length - 1]!.H);
  assert.equal(again[again.length - 1]!.V, points[points.length - 1]!.V);
}

{
  // Zero vampires: humans grow (no logistic)
  const points = simulateVampireApocalypse({
    H0: 1000,
    V0: 0,
    rH: 0.1,
    a: 0.01,
    b: 0.01,
    d: 0.1,
    K: Number.POSITIVE_INFINITY,
    years: 1,
  });
  assert.ok(points[points.length - 1]!.H > 1000);
  assert.equal(points[points.length - 1]!.V, 0);
}

{
  // Zero humans: vampires decay
  const points = simulateVampireApocalypse({
    H0: 0,
    V0: 100,
    rH: 0.01,
    a: 1e-3,
    b: 1e-3,
    d: 0.5,
    K: Number.POSITIVE_INFINITY,
    years: 5,
  });
  assert.ok(points[points.length - 1]!.V < 100);
  assert.equal(points[points.length - 1]!.H, 0);
}

{
  const d = lotkaVolterraDeriv(100, 10, {
    H0: 100,
    V0: 10,
    rH: 0.02,
    a: 0.001,
    b: 0.0005,
    d: 0.1,
    K: 200,
    years: 1,
  });
  // dH = 0.02*100*(1-100/200) - 0.001*100*10 = 1 - 1 = 0
  approx(d.dH, 0);
  // dV = 0.0005*100*10 - 0.1*10 = 0.5 - 1 = -0.5
  approx(d.dV, -0.5);
}

{
  const params = buildParamsFromUi({
    H0: 1e9,
    V0: 10,
    rH: 0.01,
    a: 1e-8,
    convertProb: 0.5,
    d: 0.05,
    years: 10,
    K: Number.POSITIVE_INFINITY,
  });
  approx(params.b, 5e-9);
  const result = generateVampireResult({
    scenarioId: 'custom',
    params,
  });
  assert.equal(result.initialH, 1e9);
  assert.equal(result.initialV, 10);
  assert.ok(result.chartPoints.length >= 2);
  assert.ok(result.chartPoints.length <= 240);
  assert.equal(
    result.deltaH,
    result.finalH - result.initialH
  );
  assert.equal(
    result.deltaV,
    result.finalV - result.initialV
  );
  assert.ok(result.peakV >= result.initialV);
}

{
  // Artificial crossover series
  const series = [
    { t: 0, H: 100, V: 10 },
    { t: 1, H: 80, V: 50 },
    { t: 2, H: 40, V: 60 },
  ];
  assert.equal(calculatePopulationCrossover(series), 2);
  assert.equal(
    calculatePopulationCrossover([
      { t: 0, H: 100, V: 10 },
      { t: 1, H: 90, V: 20 },
    ]),
    null
  );
  assert.equal(
    calculateExtinctionTime(
      [
        { t: 0, H: 5, V: 1 },
        { t: 1, H: 0.5, V: 2 },
      ],
      'H',
      1
    ),
    1
  );
}

{
  const dense = Array.from({ length: 1000 }, (_, i) => ({
    t: i,
    H: 1000 - i,
    V: i,
  }));
  const chart = generatePopulationChartData(dense, 100);
  assert.equal(chart.length, 100);
}

{
  const evalOk = evaluateVampireApocalypse(createEmptyInput('vampire-outbreak'));
  assert.equal(Object.keys(evalOk.errors).length, 0);
  assert.ok(evalOk.result);
  assert.equal(evalOk.result!.scenarioId, 'vampire-outbreak');
  // Outbreak should drive humans down and vampires up in the window
  assert.ok(evalOk.result!.finalH < evalOk.result!.initialH);
  assert.ok(evalOk.result!.finalV > evalOk.result!.initialV);
}

{
  const bad = evaluateVampireApocalypse({
    ...createEmptyInput('custom'),
    H0: '-1',
  });
  assert.ok(bad.errors.H0);
  assert.equal(bad.result, null);
}

{
  const identicalA = simulateVampireApocalypse(
    scenarioById('slow-expansion').params
  );
  const identicalB = simulateVampireApocalypse(
    scenarioById('slow-expansion').params
  );
  assert.deepEqual(identicalA, identicalB);
}

{
  const worked = evaluateVampireApocalypse(
    createEmptyInput(WORKED_EXAMPLE.inputs.scenarioId),
  );
  assert.ok(worked.result);
  const r = worked.result!;
  assert.equal(r.initialH, WORKED_EXAMPLE.outputs.initialH);
  assert.equal(r.initialV, WORKED_EXAMPLE.outputs.initialV);
  approx(r.finalH, WORKED_EXAMPLE.outputs.finalH);
  approx(r.finalV, WORKED_EXAMPLE.outputs.finalV);
  approx(r.crossoverYear!, WORKED_EXAMPLE.outputs.crossoverYear!);
  approx(r.peakVYear!, WORKED_EXAMPLE.outputs.peakVYear!);
}

console.log('vampire-apocalypse calculation.test.ts: ok');
