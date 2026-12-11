/**
 * Run: cd frontend && npx tsx src/tools/calculators/bsa/calculation.test.ts
 */
import {
  calculateBsa,
  mostellerBsaM2,
  duBoisBsaM2,
} from './calculation';
import { createDefaultInput } from './types';
import { validateBsaInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function assert(cond: unknown, msg: string): asserts cond {
  if (!cond) throw new Error(msg);
}

{
  // Prompt fixture: 180 cm · 80 kg → Mosteller 2.00
  assert(Math.abs(mostellerBsaM2(80, 180) - 2) < 1e-12, 'mosteller 2');
  const r = calculateBsa({
    weightText: '80',
    weightUnit: 'kg',
    heightText: '180',
    heightUnit: 'cm',
    resultUnit: 'm2',
    showAdditional: true,
  });
  assert(r.methods != null, 'methods');
  assert(Math.abs(r.methods!.mosteller - 2) < 1e-12, 'mosteller methods');
  assert(
    r.formattedAdditional?.mosteller === '2.00',
    r.formattedAdditional?.mosteller ?? 'missing mosteller',
  );
  assert(r.primaryDisplay != null && r.primaryDisplay > 0, 'duBois primary');
  const expectedDu = duBoisBsaM2(80, 180);
  assert(
    Math.abs((r.methods!.duBois) - expectedDu) < 1e-12,
    'duBois match',
  );
}

{
  const v = validateBsaInput(createDefaultInput());
  assert(v.result != null && v.result.primaryDisplay == null, 'blank');
}

{
  const v = validateBsaInput({
    weightText: '0',
    weightUnit: 'kg',
    heightText: '180',
    heightUnit: 'cm',
    resultUnit: 'm2',
    showAdditional: false,
  });
  assert(v.errors.weightText != null, 'zero weight');
}

{
  const worked = calculateBsa(WORKED_EXAMPLE.inputs);
  assert(worked.methods != null, 'worked methods');
  assert(worked.weightKg === WORKED_EXAMPLE.outputs.weightKg, 'worked weightKg');
  assert(worked.heightCm === WORKED_EXAMPLE.outputs.heightCm, 'worked heightCm');
  assert(
    Math.abs(worked.methods!.duBois - WORKED_EXAMPLE.outputs.methods.duBois) <
      1e-6,
    'worked duBois',
  );
  assert(
    Math.abs(
      worked.methods!.mosteller - WORKED_EXAMPLE.outputs.methods.mosteller,
    ) < 1e-6,
    'worked mosteller',
  );
  assert(
    Math.abs(
      worked.methods!.fujimoto - WORKED_EXAMPLE.outputs.methods.fujimoto,
    ) < 1e-6,
    'worked fujimoto',
  );
  assert(
    Math.abs(
      worked.methods!.gehanGeorge -
        WORKED_EXAMPLE.outputs.methods.gehanGeorge,
    ) < 1e-6,
    'worked gehanGeorge',
  );
  assert(
    Math.abs(worked.methods!.haycock - WORKED_EXAMPLE.outputs.methods.haycock) <
      1e-6,
    'worked haycock',
  );
  assert(
    worked.primaryDisplay === WORKED_EXAMPLE.outputs.primaryDisplay,
    'worked primaryDisplay',
  );
  assert(
    worked.formattedPrimary === WORKED_EXAMPLE.outputs.formattedPrimary,
    'worked formattedPrimary',
  );
  assert(
    worked.formattedAdditional?.mosteller ===
      WORKED_EXAMPLE.outputs.formattedAdditional.mosteller,
    'worked fmt mosteller',
  );
  assert(
    worked.formattedAdditional?.fujimoto ===
      WORKED_EXAMPLE.outputs.formattedAdditional.fujimoto,
    'worked fmt fujimoto',
  );
  assert(
    worked.formattedAdditional?.gehanGeorge ===
      WORKED_EXAMPLE.outputs.formattedAdditional.gehanGeorge,
    'worked fmt gehanGeorge',
  );
  assert(
    worked.formattedAdditional?.haycock ===
      WORKED_EXAMPLE.outputs.formattedAdditional.haycock,
    'worked fmt haycock',
  );
  assert(
    worked.statusHeadline === WORKED_EXAMPLE.outputs.statusHeadline,
    'worked statusHeadline',
  );
  assert(
    worked.statusDetail === WORKED_EXAMPLE.outputs.statusDetail,
    'worked statusDetail',
  );
}

console.log('bsa calculation.test.ts: ok');
