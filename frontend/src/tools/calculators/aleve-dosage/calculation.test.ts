/**
 * Aleve dosage engine self-check (run: npx tsx src/tools/calculators/aleve-dosage/calculation.test.ts)
 */
import assert from 'node:assert/strict';
import { calculateAleveDosage, wholeUnitCount } from './calculation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

function check(cond: boolean, msg: string): void {
  if (!cond) throw new Error(msg);
}

// Whole units only — never fractional (rejects specimen 500/220 ≈ 2.27).
check(wholeUnitCount(220, 220) === 1, '220/220 → 1');
check(wholeUnitCount(440, 220) === 2, '440/220 → 2');
check(wholeUnitCount(660, 220) === 3, '660/220 → 3');
check(wholeUnitCount(500, 220) === null, '500/220 must not invent 2.3');
check(wholeUnitCount(250, 500) === null, '250/500 half-tablet not auto-counted');
check(wholeUnitCount(500, 500) === 1, '500/500 → 1');
check(wholeUnitCount(0, 220) === 0, 'zero dose → 0 units');
check(wholeUnitCount(-1, 220) === null, 'negative rejected');
check(wholeUnitCount(220, 0) === null, 'zero strength rejected');

const otc = calculateAleveDosage(createDefaultInput());
check(otc != null, 'default OTC result');
check(otc!.channel === 'otc', 'default channel otc');
check(otc!.typicalDosageLine.includes('8 to 12 hours'), 'OTC interval');
check(otc!.typicalDosageLine.includes('220'), 'OTC 220 mg');
check(!otc!.typicalDosageLine.includes('500 mg per day'), 'no specimen 500/day');
check(otc!.hasWholeUnitCount === true, 'OTC whole units');
check(otc!.maxLines.some((l) => l.includes('3')), 'OTC max 3 units');

const wrongPair = calculateAleveDosage({
  indication: 'acute_gout',
  drugType: 'otc_tablet_220',
});
check(wrongPair != null, 'gout+otc result');
check(
  wrongPair!.typicalDosageLine.includes('No OTC Aleve dosage'),
  'gout blocked on OTC'
);
check(wrongPair!.mismatchMessage != null, 'mismatch message present');

const rx500 = calculateAleveDosage({
  indication: 'pain',
  drugType: 'rx_naproxen_500',
});
check(rx500 != null, 'rx 500 pain');
check(rx500!.channel === 'rx', 'rx channel');
check(rx500!.typicalDosageLine.includes('500 mg'), 'rx initial 500');
check(rx500!.hasWholeUnitCount === true, '500 mg tablet matches initial');
check(
  rx500!.unitEquivalenceLine.includes('1 tablet'),
  'initial is 1×500 mg tablet'
);

const rx250Pain = calculateAleveDosage({
  indication: 'pain',
  drugType: 'rx_naproxen_250',
});
check(rx250Pain != null, 'rx 250 pain');
// 500 mg initial does not divide into 250? Actually 500/250 = 2 whole tablets.
check(wholeUnitCount(500, 250) === 2, '500 with 250 → 2 tablets');
check(rx250Pain!.hasWholeUnitCount === true, '250 strength can express 500');

const rxNs = calculateAleveDosage({
  indication: 'pain',
  drugType: 'rx_naproxen_sodium_550',
});
check(rxNs != null && rxNs.typicalDosageLine.includes('550 mg'), 'NS 550 path');

const otcCaplet = calculateAleveDosage({
  indication: 'fever',
  drugType: 'otc_caplet_220',
});
check(otcCaplet != null && otcCaplet.unitNoun === 'caplet', 'caplet noun');

{
  const example = calculateAleveDosage(WORKED_EXAMPLE.inputs);
  assert.ok(example);
  assert.equal(example.channel, WORKED_EXAMPLE.outputs.channel);
  assert.equal(example.strengthMg, WORKED_EXAMPLE.outputs.strengthMg);
  assert.equal(
    example.typicalDosageLine,
    WORKED_EXAMPLE.outputs.typicalDosageLine,
  );
  assert.equal(
    example.unitEquivalenceLine,
    WORKED_EXAMPLE.outputs.unitEquivalenceLine,
  );
  assert.equal(
    example.hasWholeUnitCount,
    WORKED_EXAMPLE.outputs.hasWholeUnitCount,
  );
}

console.log('aleve-dosage calculation.test.ts: ok');

