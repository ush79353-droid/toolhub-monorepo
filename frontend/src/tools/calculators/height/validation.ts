import {
  buildPrediction,
  calculateMetricHeightConversion,
  calculateUSHeightConversion,
  cmToCompoundTexts,
  compoundToCm,
  convertCmToUnit,
  convertHeightToCm,
  parseNumber,
  weightToKg,
  kgToWeight,
} from './calculation';
import {
  AGE_MAX,
  AGE_MIN,
  HEIGHT_CM_MAX,
  HEIGHT_CM_MIN,
  METHOD_NOTE,
  WEIGHT_KG_MAX,
  WEIGHT_KG_MIN,
  type ChildFieldErrors,
  type ChildHeightInput,
  type ChildHeightResult,
  type ConverterMetricErrors,
  type ConverterMetricInput,
  type ConverterMetricResult,
  type ConverterUsErrors,
  type ConverterUsInput,
  type ConverterUsResult,
  type LengthUnit,
  type ParentFieldErrors,
  type ParentHeightInput,
  type ParentHeightResult,
  type UnitSystem,
  type WeightUnit,
} from './types';

function resolveHeightCm(args: {
  unitSystem: UnitSystem;
  single: string;
  unit: LengthUnit;
  feet: string;
  inches: string;
}): { cm: number | null; error?: string } {
  if (args.unitSystem === 'us') {
    const cm = compoundToCm(args.feet, args.inches);
    if (cm == null) return { cm: null, error: 'Enter feet and/or inches.' };
    if (cm < HEIGHT_CM_MIN || cm > HEIGHT_CM_MAX) {
      return {
        cm: null,
        error: `Height must be about ${HEIGHT_CM_MIN}–${HEIGHT_CM_MAX} cm.`,
      };
    }
    return { cm };
  }

  const n = parseNumber(args.single);
  if (n == null) return { cm: null, error: 'Enter a height.' };
  if (n < 0) return { cm: null, error: 'Height cannot be negative.' };
  const cm = convertHeightToCm(n, args.unit);
  if (cm < HEIGHT_CM_MIN || cm > HEIGHT_CM_MAX) {
    return {
      cm: null,
      error: `Height must be about ${HEIGHT_CM_MIN}–${HEIGHT_CM_MAX} cm.`,
    };
  }
  return { cm };
}

export function validateChildInputs(input: ChildHeightInput): ChildFieldErrors {
  const errors: ChildFieldErrors = {};
  const age = parseNumber(input.age);
  if (input.age.trim() && (age == null || age < AGE_MIN || age > AGE_MAX)) {
    errors.age = `Enter age ${AGE_MIN}–${AGE_MAX} years.`;
  }
  if (!input.sex) errors.sex = 'Select a gender.';

  const childH = resolveHeightCm({
    unitSystem: input.unitSystem,
    single: input.childHeight,
    unit: input.childHeightUnit,
    feet: input.childFeet,
    inches: input.childInches,
  });
  if (
    (input.unitSystem === 'us'
      ? input.childFeet.trim() || input.childInches.trim()
      : input.childHeight.trim()) &&
    childH.error
  ) {
    errors.childHeight = childH.error;
  }

  if (input.childWeight.trim()) {
    const w = parseNumber(input.childWeight);
    if (w == null || w < 0) {
      errors.childWeight = 'Enter a valid non-negative weight.';
    } else {
      const kg = weightToKg(w, input.childWeightUnit);
      if (kg < WEIGHT_KG_MIN || kg > WEIGHT_KG_MAX) {
        errors.childWeight = `Weight must be about ${WEIGHT_KG_MIN}–${WEIGHT_KG_MAX} kg.`;
      }
    }
  }

  const mother = resolveHeightCm({
    unitSystem: input.unitSystem,
    single: input.motherHeight,
    unit: input.motherHeightUnit,
    feet: input.motherFeet,
    inches: input.motherInches,
  });
  if (
    (input.unitSystem === 'us'
      ? input.motherFeet.trim() || input.motherInches.trim()
      : input.motherHeight.trim()) &&
    mother.error
  ) {
    errors.motherHeight = mother.error;
  }

  const father = resolveHeightCm({
    unitSystem: input.unitSystem,
    single: input.fatherHeight,
    unit: input.fatherHeightUnit,
    feet: input.fatherFeet,
    inches: input.fatherInches,
  });
  if (
    (input.unitSystem === 'us'
      ? input.fatherFeet.trim() || input.fatherInches.trim()
      : input.fatherHeight.trim()) &&
    father.error
  ) {
    errors.fatherHeight = father.error;
  }

  return errors;
}

export function evaluateChildHeight(input: ChildHeightInput): {
  errors: ChildFieldErrors;
  result: ChildHeightResult | null;
} {
  const errors = validateChildInputs(input);
  const age = parseNumber(input.age);
  if (age == null || age < AGE_MIN || age > AGE_MAX) {
    errors.age = `Enter age ${AGE_MIN}–${AGE_MAX} years.`;
  }

  const childH = resolveHeightCm({
    unitSystem: input.unitSystem,
    single: input.childHeight,
    unit: input.childHeightUnit,
    feet: input.childFeet,
    inches: input.childInches,
  });
  if (childH.cm == null) {
    errors.childHeight = childH.error ?? 'Enter child height.';
  }

  const w = parseNumber(input.childWeight);
  let childWeightKg: number | null = null;
  if (w == null || w < 0) {
    errors.childWeight = 'Enter child weight.';
  } else {
    childWeightKg = weightToKg(w, input.childWeightUnit);
    if (
      childWeightKg < WEIGHT_KG_MIN ||
      childWeightKg > WEIGHT_KG_MAX
    ) {
      errors.childWeight = `Weight must be about ${WEIGHT_KG_MIN}–${WEIGHT_KG_MAX} kg.`;
    }
  }

  const mother = resolveHeightCm({
    unitSystem: input.unitSystem,
    single: input.motherHeight,
    unit: input.motherHeightUnit,
    feet: input.motherFeet,
    inches: input.motherInches,
  });
  if (mother.cm == null) {
    errors.motherHeight = mother.error ?? 'Enter mother height.';
  }

  const father = resolveHeightCm({
    unitSystem: input.unitSystem,
    single: input.fatherHeight,
    unit: input.fatherHeightUnit,
    feet: input.fatherFeet,
    inches: input.fatherInches,
  });
  if (father.cm == null) {
    errors.fatherHeight = father.error ?? 'Enter father height.';
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  const prediction = buildPrediction(mother.cm!, father.cm!, input.sex);
  const result: ChildHeightResult = {
    sex: input.sex,
    ageYears: age!,
    childHeightCm: childH.cm!,
    childWeightKg: childWeightKg!,
    motherHeightCm: mother.cm!,
    fatherHeightCm: father.cm!,
    prediction,
    methodNote: METHOD_NOTE,
    summaryText: `Predicted adult height ${prediction.displayImperial} (${prediction.displayMetric}) · mid-parental`,
  };
  return { errors: {}, result };
}

export function validateParentInputs(
  input: ParentHeightInput,
): ParentFieldErrors {
  const errors: ParentFieldErrors = {};
  const mother = resolveHeightCm({
    unitSystem: input.unitSystem,
    single: input.motherHeight,
    unit: input.motherHeightUnit,
    feet: input.motherFeet,
    inches: input.motherInches,
  });
  if (
    (input.unitSystem === 'us'
      ? input.motherFeet.trim() || input.motherInches.trim()
      : input.motherHeight.trim()) &&
    mother.error
  ) {
    errors.motherHeight = mother.error;
  }
  const father = resolveHeightCm({
    unitSystem: input.unitSystem,
    single: input.fatherHeight,
    unit: input.fatherHeightUnit,
    feet: input.fatherFeet,
    inches: input.fatherInches,
  });
  if (
    (input.unitSystem === 'us'
      ? input.fatherFeet.trim() || input.fatherInches.trim()
      : input.fatherHeight.trim()) &&
    father.error
  ) {
    errors.fatherHeight = father.error;
  }
  return errors;
}

export function evaluateParentHeight(input: ParentHeightInput): {
  errors: ParentFieldErrors;
  result: ParentHeightResult | null;
} {
  const errors: ParentFieldErrors = {};
  const mother = resolveHeightCm({
    unitSystem: input.unitSystem,
    single: input.motherHeight,
    unit: input.motherHeightUnit,
    feet: input.motherFeet,
    inches: input.motherInches,
  });
  if (mother.cm == null) {
    errors.motherHeight = mother.error ?? 'Enter mother height.';
  }
  const father = resolveHeightCm({
    unitSystem: input.unitSystem,
    single: input.fatherHeight,
    unit: input.fatherHeightUnit,
    feet: input.fatherFeet,
    inches: input.fatherInches,
  });
  if (father.cm == null) {
    errors.fatherHeight = father.error ?? 'Enter father height.';
  }
  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  const boy = buildPrediction(mother.cm!, father.cm!, 'male');
  const girl = buildPrediction(mother.cm!, father.cm!, 'female');
  return {
    errors: {},
    result: {
      motherHeightCm: mother.cm!,
      fatherHeightCm: father.cm!,
      boy,
      girl,
      summaryText: `Boy ${boy.displayImperial}; Girl ${girl.displayImperial}`,
    },
  };
}

export function evaluateConverterUs(input: ConverterUsInput): {
  errors: ConverterUsErrors;
  result: ConverterUsResult | null;
} {
  const errors: ConverterUsErrors = {};
  const feet = parseNumber(input.feet);
  const inches = parseNumber(input.inches);
  if (feet == null && !input.feet.trim()) {
    errors.feet = 'Enter feet.';
  } else if (feet == null || feet < 0) {
    errors.feet = 'Enter a valid non-negative value.';
  }
  if (inches == null && !input.inches.trim()) {
    // inches optional if feet set — treat empty as 0 when feet present
    if (feet == null) errors.inches = 'Enter inches.';
  } else if (inches != null && inches < 0) {
    errors.inches = 'Inches cannot be negative.';
  } else if (inches != null && inches >= 100) {
    errors.inches = 'Enter a reasonable inches value.';
  }

  if (Object.keys(errors).length > 0) return { errors, result: null };

  const f = feet ?? 0;
  const i = inches ?? 0;
  const conv = calculateUSHeightConversion(f, i);
  if (!Number.isFinite(conv.centimeters)) {
    return { errors: { feet: 'Unable to convert.' }, result: null };
  }
  return {
    errors: {},
    result: {
      feet: f,
      inches: i,
      totalInches: conv.totalInches,
      centimeters: conv.centimeters,
      meters: conv.meters,
      display: `${conv.centimeters.toFixed(2)} cm (${conv.meters.toFixed(3)} m)`,
    },
  };
}

export function evaluateConverterMetric(input: ConverterMetricInput): {
  errors: ConverterMetricErrors;
  result: ConverterMetricResult | null;
} {
  const errors: ConverterMetricErrors = {};
  const cm = parseNumber(input.centimeters);
  if (cm == null || cm < 0) {
    errors.centimeters = 'Enter a valid non-negative height in cm.';
    return { errors, result: null };
  }
  const conv = calculateMetricHeightConversion(cm);
  return {
    errors: {},
    result: {
      centimeters: cm,
      totalInches: conv.totalInches,
      feet: conv.feet,
      inches: conv.inches,
      display: `${conv.feet} ft ${conv.inches.toFixed(1)} in (${conv.totalInches.toFixed(2)} in)`,
    },
  };
}

function applySystemToHeightFields(
  cm: number | null,
  next: UnitSystem,
  currentSingleUnit: LengthUnit,
): {
  height: string;
  heightUnit: LengthUnit;
  feet: string;
  inches: string;
} {
  if (cm == null) {
    return {
      height: '',
      heightUnit: next === 'metric' ? 'cm' : currentSingleUnit === 'ft' ? 'in' : currentSingleUnit,
      feet: '',
      inches: '',
    };
  }
  if (next === 'us') {
    const c = cmToCompoundTexts(cm);
    return {
      height: '',
      heightUnit: 'in',
      feet: c.feet,
      inches: c.inches,
    };
  }
  const unit: LengthUnit = next === 'metric' ? 'cm' : 'cm';
  return {
    height: String(Number(convertCmToUnit(cm, unit).toFixed(2))),
    heightUnit: unit,
    feet: '',
    inches: '',
  };
}

export function switchChildUnitSystem(
  input: ChildHeightInput,
  next: UnitSystem,
): ChildHeightInput {
  if (input.unitSystem === next) return input;

  const childCm =
    input.unitSystem === 'us'
      ? compoundToCm(input.childFeet, input.childInches)
      : (() => {
          const n = parseNumber(input.childHeight);
          return n == null ? null : convertHeightToCm(n, input.childHeightUnit);
        })();
  const motherCm =
    input.unitSystem === 'us'
      ? compoundToCm(input.motherFeet, input.motherInches)
      : (() => {
          const n = parseNumber(input.motherHeight);
          return n == null ? null : convertHeightToCm(n, input.motherHeightUnit);
        })();
  const fatherCm =
    input.unitSystem === 'us'
      ? compoundToCm(input.fatherFeet, input.fatherInches)
      : (() => {
          const n = parseNumber(input.fatherHeight);
          return n == null ? null : convertHeightToCm(n, input.fatherHeightUnit);
        })();

  const child = applySystemToHeightFields(childCm, next, input.childHeightUnit);
  const mother = applySystemToHeightFields(
    motherCm,
    next,
    input.motherHeightUnit,
  );
  const father = applySystemToHeightFields(
    fatherCm,
    next,
    input.fatherHeightUnit,
  );

  let childWeight = input.childWeight;
  let childWeightUnit: WeightUnit = input.childWeightUnit;
  const w = parseNumber(input.childWeight);
  if (w != null && w >= 0) {
    const kg = weightToKg(w, input.childWeightUnit);
    childWeightUnit = next === 'us' ? 'lb' : 'kg';
    childWeight = String(Number(kgToWeight(kg, childWeightUnit).toFixed(2)));
  } else {
    childWeightUnit = next === 'us' ? 'lb' : 'kg';
  }

  return {
    ...input,
    unitSystem: next,
    childHeight: child.height,
    childHeightUnit: child.heightUnit,
    childFeet: child.feet,
    childInches: child.inches,
    motherHeight: mother.height,
    motherHeightUnit: mother.heightUnit,
    motherFeet: mother.feet,
    motherInches: mother.inches,
    fatherHeight: father.height,
    fatherHeightUnit: father.heightUnit,
    fatherFeet: father.feet,
    fatherInches: father.inches,
    childWeight,
    childWeightUnit,
  };
}

export function switchParentUnitSystem(
  input: ParentHeightInput,
  next: UnitSystem,
): ParentHeightInput {
  if (input.unitSystem === next) return input;
  const motherCm =
    input.unitSystem === 'us'
      ? compoundToCm(input.motherFeet, input.motherInches)
      : (() => {
          const n = parseNumber(input.motherHeight);
          return n == null ? null : convertHeightToCm(n, input.motherHeightUnit);
        })();
  const fatherCm =
    input.unitSystem === 'us'
      ? compoundToCm(input.fatherFeet, input.fatherInches)
      : (() => {
          const n = parseNumber(input.fatherHeight);
          return n == null ? null : convertHeightToCm(n, input.fatherHeightUnit);
        })();
  const mother = applySystemToHeightFields(
    motherCm,
    next,
    input.motherHeightUnit,
  );
  const father = applySystemToHeightFields(
    fatherCm,
    next,
    input.fatherHeightUnit,
  );
  return {
    ...input,
    unitSystem: next,
    motherHeight: mother.height,
    motherHeightUnit: mother.heightUnit,
    motherFeet: mother.feet,
    motherInches: mother.inches,
    fatherHeight: father.height,
    fatherHeightUnit: father.heightUnit,
    fatherFeet: father.feet,
    fatherInches: father.inches,
  };
}
