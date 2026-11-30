import {
  calculateDrakeLove,
  pctToFraction,
} from './calculation';
import type {
  DrakeLoveFieldErrors,
  DrakeLoveInput,
  DrakeLoveResult,
} from './types';

const MAX_POP = 1e12;

function parseNum(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (t === '') return null;
  const n = Number(t);
  if (!Number.isFinite(n)) return NaN;
  return n;
}

function requirePct(
  raw: string,
  label: string,
  errors: DrakeLoveFieldErrors,
  key: keyof DrakeLoveFieldErrors
): number | null {
  const n = parseNum(raw);
  if (n === null) {
    errors[key] = `Enter ${label} (0–100%).`;
    return null;
  }
  if (Number.isNaN(n) || n < 0 || n > 100) {
    errors[key] = `${label} must be between 0% and 100%.`;
    return null;
  }
  return n;
}

export function evaluateDrakeLove(input: DrakeLoveInput): {
  errors: DrakeLoveFieldErrors;
  result: DrakeLoveResult | null;
} {
  const errors: DrakeLoveFieldErrors = {};

  const population = parseNum(input.population);
  if (population === null) {
    errors.population = 'Enter the population of the selected area.';
  } else if (Number.isNaN(population) || population < 0) {
    errors.population = 'Population must be a non-negative number.';
  } else if (!Number.isInteger(population)) {
    errors.population = 'Population must be a whole number.';
  } else if (population > MAX_POP) {
    errors.population = 'Population is unreasonably large.';
  }

  const yourAge = parseNum(input.yourAge);
  if (yourAge === null) {
    errors.yourAge = 'Enter your age.';
  } else if (Number.isNaN(yourAge) || yourAge < 18) {
    errors.yourAge =
      'This dating-pool explorer is for adults 18 and older.';
  } else if (yourAge > 120) {
    errors.yourAge = 'Enter a realistic adult age.';
  }

  const ageMin = parseNum(input.partnerAgeMin);
  const ageMax = parseNum(input.partnerAgeMax);
  if (ageMin === null) {
    errors.partnerAgeMin = 'Enter a minimum partner age.';
  } else if (Number.isNaN(ageMin) || ageMin < 18) {
    errors.partnerAgeMin = 'Minimum partner age must be 18 or older.';
  }
  if (ageMax === null) {
    errors.partnerAgeMax = 'Enter a maximum partner age.';
  } else if (Number.isNaN(ageMax) || ageMax < 18) {
    errors.partnerAgeMax = 'Maximum partner age must be 18 or older.';
  } else if (
    ageMin != null &&
    !Number.isNaN(ageMin) &&
    ageMin >= 18 &&
    ageMax < ageMin
  ) {
    errors.partnerAgeMax =
      'Maximum age must be greater than or equal to minimum age.';
  }

  if (input.genderPrefs.length === 0) {
    errors.genderPrefs = 'Select at least one gender preference option.';
  }

  const agePct = requirePct(
    input.ageFractionPct,
    'Age eligibility',
    errors,
    'ageFractionPct'
  );
  const genderPct = requirePct(
    input.genderFractionPct,
    'Gender compatibility',
    errors,
    'genderFractionPct'
  );
  const availPct = requirePct(
    input.availabilityPct,
    'Availability',
    errors,
    'availabilityPct'
  );
  const mutualPct = requirePct(
    input.mutualInterestPct,
    'Mutual interest',
    errors,
    'mutualInterestPct'
  );
  const lifestylePct = requirePct(
    input.lifestylePct,
    'Lifestyle compatibility',
    errors,
    'lifestylePct'
  );
  const valuesPct = requirePct(
    input.valuesPct,
    'Shared values',
    errors,
    'valuesPct'
  );
  const additionalPct = requirePct(
    input.additionalPct,
    'Additional preferences',
    errors,
    'additionalPct'
  );

  let encounterArgs: { encounters: number; q: number } | null = null;
  if (input.encounterOpen) {
    const n = parseNum(input.encounters);
    const qPct = requirePct(
      input.encounterCompatPct,
      'Per-encounter compatibility',
      errors,
      'encounterCompatPct'
    );
    if (n === null) {
      errors.encounters = 'Enter number of people met (encounters).';
    } else if (Number.isNaN(n) || n < 0 || !Number.isInteger(n)) {
      errors.encounters =
        'Encounters must be a non-negative whole number.';
    } else if (n > 1_000_000) {
      errors.encounters = 'Encounter count is unreasonably large.';
    } else if (qPct != null) {
      encounterArgs = { encounters: n, q: pctToFraction(qPct) };
    }
  }

  let scenarioB = null;
  if (input.scenarioOpen) {
    const sp = parseNum(input.scenarioPopulation);
    if (sp === null) {
      errors.scenarioPopulation = 'Enter Scenario B population.';
    } else if (Number.isNaN(sp) || sp < 0 || !Number.isInteger(sp)) {
      errors.scenarioPopulation =
        'Scenario B population must be a non-negative whole number.';
    }

    const sAge = requirePct(
      input.scenarioAgePct,
      'Scenario B age eligibility',
      errors,
      'scenarioAgePct'
    );
    const sGender = requirePct(
      input.scenarioGenderPct,
      'Scenario B gender',
      errors,
      'scenarioGenderPct'
    );
    const sAvail = requirePct(
      input.scenarioAvailabilityPct,
      'Scenario B availability',
      errors,
      'scenarioAvailabilityPct'
    );
    const sMutual = requirePct(
      input.scenarioMutualPct,
      'Scenario B mutual interest',
      errors,
      'scenarioMutualPct'
    );
    const sLife = requirePct(
      input.scenarioLifestylePct,
      'Scenario B lifestyle',
      errors,
      'scenarioLifestylePct'
    );
    const sVal = requirePct(
      input.scenarioValuesPct,
      'Scenario B values',
      errors,
      'scenarioValuesPct'
    );
    const sAdd = requirePct(
      input.scenarioAdditionalPct,
      'Scenario B additional',
      errors,
      'scenarioAdditionalPct'
    );

    if (
      sp != null &&
      !Number.isNaN(sp) &&
      sp >= 0 &&
      Number.isInteger(sp) &&
      sAge != null &&
      sGender != null &&
      sAvail != null &&
      sMutual != null &&
      sLife != null &&
      sVal != null &&
      sAdd != null
    ) {
      scenarioB = {
        population: sp,
        ageFraction: pctToFraction(sAge),
        genderFraction: pctToFraction(sGender),
        availabilityFraction: pctToFraction(sAvail),
        mutualInterestFraction: pctToFraction(sMutual),
        lifestyleFraction: pctToFraction(sLife),
        valuesFraction: pctToFraction(sVal),
        additionalFraction: pctToFraction(sAdd),
      };
    }
  }

  if (
    population == null ||
    Number.isNaN(population) ||
    population < 0 ||
    !Number.isInteger(population) ||
    population > MAX_POP ||
    yourAge == null ||
    Number.isNaN(yourAge) ||
    yourAge < 18 ||
    ageMin == null ||
    Number.isNaN(ageMin) ||
    ageMin < 18 ||
    ageMax == null ||
    Number.isNaN(ageMax) ||
    ageMax < 18 ||
    ageMax < ageMin ||
    input.genderPrefs.length === 0 ||
    agePct == null ||
    genderPct == null ||
    availPct == null ||
    mutualPct == null ||
    lifestylePct == null ||
    valuesPct == null ||
    additionalPct == null ||
    (input.encounterOpen && encounterArgs == null) ||
    (input.scenarioOpen && scenarioB == null)
  ) {
    if (!errors.form && Object.keys(errors).length === 0) {
      errors.form = 'Please complete all required fields.';
    }
    return { errors, result: null };
  }

  const result = calculateDrakeLove({
    population,
    ageFraction: pctToFraction(agePct),
    genderFraction: pctToFraction(genderPct),
    availabilityFraction: pctToFraction(availPct),
    mutualInterestFraction: pctToFraction(mutualPct),
    lifestyleFraction: pctToFraction(lifestylePct),
    valuesFraction: pctToFraction(valuesPct),
    additionalFraction: pctToFraction(additionalPct),
    encounter: encounterArgs,
    scenarioB,
  });

  return { errors, result };
}
