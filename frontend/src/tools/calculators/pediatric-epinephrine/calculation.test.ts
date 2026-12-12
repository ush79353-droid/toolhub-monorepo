import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculatePediatricEpinephrine } from './calculation';
import { createDefaultInput } from './types';
import { validatePediatricEpinephrineInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('Pediatric epinephrine verified regimens', () => {
  it('AHA PALS IV/IO: 10 kg → 0.1 mg → 1 mL of 1:10,000', () => {
    const r = calculatePediatricEpinephrine(10, 'arrestIvIo');
    assert.ok(r);
    assert.equal(r!.doseMg, 0.1);
    assert.equal(r!.volumeMl, 1);
    assert.equal(r!.capped, false);
  });

  it('AHA PALS IV/IO caps at 1 mg (150 kg uncapped would be 1.5)', () => {
    const r = calculatePediatricEpinephrine(150, 'arrestIvIo');
    assert.ok(r);
    assert.equal(r!.doseMg, 1);
    assert.equal(r!.volumeMl, 10);
    assert.equal(r!.capped, true);
  });

  it('ET historical: 10 kg → 1 mg → 1 mL of 1:1,000', () => {
    const r = calculatePediatricEpinephrine(10, 'arrestEt');
    assert.ok(r);
    assert.equal(r!.doseMg, 1);
    assert.equal(r!.volumeMl, 1);
  });

  it('Anaphylaxis IM: 20 kg → 0.2 mg → 0.2 mL; 40 kg caps at 0.3 mg', () => {
    const mid = calculatePediatricEpinephrine(20, 'anaphylaxisIm');
    assert.ok(mid);
    assert.equal(mid!.doseMg, 0.2);
    assert.equal(mid!.volumeMl, 0.2);

    const heavy = calculatePediatricEpinephrine(40, 'anaphylaxisIm');
    assert.ok(heavy);
    assert.equal(heavy!.doseMg, 0.3);
    assert.equal(heavy!.capped, true);
  });

  it('Nebulized croup teaching: 10 kg → 5 mg capped → 5 mL', () => {
    const r = calculatePediatricEpinephrine(10, 'nebulizedCroup');
    assert.ok(r);
    // 0.5*10=5 mg exactly at max
    assert.equal(r!.doseMg, 5);
    assert.equal(r!.volumeMl, 5);
  });
});

describe('Pediatric epinephrine validation', () => {
  it('blank defaults → no result', () => {
    const v = validatePediatricEpinephrineInput(createDefaultInput());
    assert.equal(v.result, null);
  });

  it('complete IV/IO path', () => {
    const v = validatePediatricEpinephrineInput({
      weight: '10',
      weightUnit: 'kg',
      context: 'arrestIvIo',
    });
    assert.ok(v.result);
    assert.equal(v.result!.formattedVolumeMl, '1');
  });
});

{
  const example = calculatePediatricEpinephrine(
    WORKED_EXAMPLE.inputs.weightKg,
    WORKED_EXAMPLE.inputs.context,
  );
  assert.ok(example);
  assert.equal(example.doseMg, WORKED_EXAMPLE.outputs.doseMg);
  assert.equal(example.volumeMl, WORKED_EXAMPLE.outputs.volumeMl);
  assert.equal(example.capped, WORKED_EXAMPLE.outputs.capped);
  assert.equal(
    example.formattedVolumeMl,
    WORKED_EXAMPLE.outputs.formattedVolumeMl,
  );
  assert.equal(example.formattedDoseMg, WORKED_EXAMPLE.outputs.formattedDoseMg);
}
