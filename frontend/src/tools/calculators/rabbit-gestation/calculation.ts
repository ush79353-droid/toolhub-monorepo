import { addDaysToIsoDate } from '@/tools/calculators/loan/calculation';
import {
  NEST_BOX_BEFORE_BIRTH_DAYS,
  PALPATE_OFFSET_DAYS,
  RABBIT_TYPES,
  type RabbitGestationInput,
  type RabbitGestationResult,
} from './types';

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

export function isValidIsoDate(iso: string): boolean {
  if (!ISO_DATE.test(iso)) return false;
  const [y, m, d] = iso.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return (
    dt.getUTCFullYear() === y &&
    dt.getUTCMonth() === m - 1 &&
    dt.getUTCDate() === d
  );
}

export function formatUsDate(iso: string): string {
  const [y, m, d] = iso.split('-');
  return `${m}/${d}/${y}`;
}

/**
 * Omni rabbit-gestation:
 * birth = conception + typeDays
 * palpate = conception + 12
 * nestBox = birth − 2
 */
export function calculateRabbitGestation(
  input: RabbitGestationInput,
): RabbitGestationResult {
  const type =
    RABBIT_TYPES.find((t) => t.id === input.rabbitTypeId) ??
    RABBIT_TYPES.find((t) => t.id === 'tapeti')!;
  const g = type.gestationDays;

  let conception = input.conceptionDate.trim();
  let birth = input.birthDate.trim();
  let palpate = input.palpateDate.trim();
  let nest = input.nestBoxDate.trim();

  switch (input.lastEdited) {
    case 'conceptionDate': {
      if (!isValidIsoDate(conception)) {
        throw new Error('Enter a valid conception date.');
      }
      birth = addDaysToIsoDate(conception, g);
      palpate = addDaysToIsoDate(conception, PALPATE_OFFSET_DAYS);
      nest = addDaysToIsoDate(birth, -NEST_BOX_BEFORE_BIRTH_DAYS);
      break;
    }
    case 'birthDate': {
      if (!isValidIsoDate(birth)) {
        throw new Error('Enter a valid birth date.');
      }
      conception = addDaysToIsoDate(birth, -g);
      palpate = addDaysToIsoDate(conception, PALPATE_OFFSET_DAYS);
      nest = addDaysToIsoDate(birth, -NEST_BOX_BEFORE_BIRTH_DAYS);
      break;
    }
    case 'palpateDate': {
      if (!isValidIsoDate(palpate)) {
        throw new Error('Enter a valid palpation date.');
      }
      conception = addDaysToIsoDate(palpate, -PALPATE_OFFSET_DAYS);
      birth = addDaysToIsoDate(conception, g);
      nest = addDaysToIsoDate(birth, -NEST_BOX_BEFORE_BIRTH_DAYS);
      break;
    }
    case 'nestBoxDate': {
      if (!isValidIsoDate(nest)) {
        throw new Error('Enter a valid nest box date.');
      }
      birth = addDaysToIsoDate(nest, NEST_BOX_BEFORE_BIRTH_DAYS);
      conception = addDaysToIsoDate(birth, -g);
      palpate = addDaysToIsoDate(conception, PALPATE_OFFSET_DAYS);
      break;
    }
  }

  return {
    conceptionDateIso: conception,
    palpateDateIso: palpate,
    nestBoxDateIso: nest,
    birthDateIso: birth,
    gestationDays: g,
    interpretation: `${type.label}: conception ${formatUsDate(conception)} → birth ${formatUsDate(birth)} (${g} days). Palpate ${formatUsDate(palpate)}; nest box ${formatUsDate(nest)}.`,
    sourceNote:
      'Omni Rabbit Gestation: birth = conception + type days; palpate = conception + 12; nest box = birth − 2.',
    disclaimer:
      'Educational calendar estimate — confirm milestones with a rabbit-experienced veterinarian.',
  };
}
