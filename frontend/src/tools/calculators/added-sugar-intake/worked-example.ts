/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Screenshot fixture daily added sugar total',
  inputs: {
    sex: 'female' as const,
    drinkId: 'coca_cola_original',
    drinkQtyText: '1',
    dairyId: 'vanilla_ice_cream_half_cup',
    dairyQtyText: '2',
    cerealId: 'corn_flakes',
    cerealQtyText: '0',
    obviousBakedId: 'frosted_doughnut',
    obviousBakedQtyText: '0',
    candyId: 'large_marshmallow',
    candyQtyText: '5',
    teaCoffeeTspText: '2',
    otherObviousGramsText: '0',
    hiddenSnackId: 'potato_chips_cup',
    hiddenSnackQtyText: '0',
    hiddenBreadId: 'oat_bran_bread',
    hiddenBreadQtyText: '1',
    dressingId: 'thousand_island',
    dressingQtyText: '1',
    otherHiddenGramsText: '0',
  },
  outputs: {
    totalGrams: 75,
    approximateTeaspoons: 18.8,
    guidelineGrams: 25,
    overGuideline: true,
  },
  prose:
    'This day’s foods total about 75 g of added sugar (≈ 18.8 tsp), which is over the 25 g female daily guideline.',
} as const;
