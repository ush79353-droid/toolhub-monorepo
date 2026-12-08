import type {
  CostOfOwningADogInput,
  CostOfOwningADogResult,
} from './types';

function parseMoney(raw: string, label: string): number {
  const t = raw.trim();
  if (!t) throw new Error(`Enter ${label}.`);
  const n = Number(t);
  if (!Number.isFinite(n) || n < 0) {
    throw new Error(`${label} must be zero or a positive amount.`);
  }
  return n;
}

function parseVisits(raw: string): number {
  const t = raw.trim();
  if (!t) throw new Error('Enter grooming appointments per year.');
  const n = Number(t);
  if (!Number.isFinite(n) || n < 0 || !Number.isInteger(n)) {
    throw new Error('Grooming appointments must be a whole number ≥ 0.');
  }
  return n;
}

function roundMoney(n: number): number {
  return Math.round(n * 100) / 100;
}

/**
 * Cost of owning a dog (Omni biology/the-cost-of-owning-a-dog).
 * Medical = vaccination + dental + flea + heartworm + wellness + neutering
 * Food = treats + kibble
 * Grooming = service × visits/year
 * Equipment = crate + bedding + grooming gear + leash + bowls + toys
 * Grand total = medical + food + grooming + equipment
 *
 * Screenshot/prompt include neutering in medical and grooming in the grand
 * total (Omni's published total_price equation omitted both).
 */
export function calculateCostOfOwningADog(
  input: CostOfOwningADogInput,
): CostOfOwningADogResult {
  const vaccination = parseMoney(input.vaccination, 'vaccination');
  const dentalCare = parseMoney(input.dentalCare, 'dental care');
  const fleaControl = parseMoney(input.fleaControl, 'flea and tick control');
  const heartworm = parseMoney(input.heartworm, 'heartworm prevention');
  const wellness = parseMoney(input.wellness, 'wellness check-ups');
  const neutering = parseMoney(input.neutering, 'neutering/spaying');
  const treats = parseMoney(input.treats, 'treats');
  const kibble = parseMoney(input.kibble, 'kibble');
  const groomingService = parseMoney(input.groomingService, 'grooming service');
  const visits = parseVisits(input.groomingVisits);
  const crate = parseMoney(input.crate, 'crate');
  const bedding = parseMoney(input.bedding, 'bedding');
  const groomingEquipment = parseMoney(
    input.groomingEquipment,
    'grooming equipment',
  );
  const leash = parseMoney(input.leash, 'leash/collar/tag');
  const bowls = parseMoney(input.bowls, 'bowls');
  const toys = parseMoney(input.toys, 'toys');

  const medicalTotal = roundMoney(
    vaccination +
      dentalCare +
      fleaControl +
      heartworm +
      wellness +
      neutering,
  );
  const foodTotal = roundMoney(treats + kibble);
  const groomingTotal = roundMoney(groomingService * visits);
  const equipmentTotal = roundMoney(
    crate + bedding + groomingEquipment + leash + bowls + toys,
  );
  const grandTotal = roundMoney(
    medicalTotal + foodTotal + groomingTotal + equipmentTotal,
  );

  return {
    medicalTotal,
    foodTotal,
    groomingTotal,
    equipmentTotal,
    grandTotal,
    interpretation: `Estimated dog ownership cost ≈ ${grandTotal.toFixed(2)} PKR (medical ${medicalTotal.toFixed(2)}, food ${foodTotal.toFixed(2)}, grooming ${groomingTotal.toFixed(2)}, equipment ${equipmentTotal.toFixed(2)}).`,
    sourceNote:
      'Omni Cost of Owning a Dog: category sums; size presets from Omni imperial example amounts; PKR denomination only.',
    disclaimer:
      'Estimates vary by location, breed, and brand — not a quote for veterinary or retailer pricing.',
  };
}
