/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Three 15-minute smoke breaks at $10/hour',
  inputs: {
    breakMinutes: 15,
    breaksPerDay: 3,
    wagePeriod: 'hourly' as const,
    wage: 10,
    hoursPerDay: 8,
    daysPerWeek: 5,
    holidayDays: 10,
    packPrice: 8,
    cigarettesPerPack: 20,
    currency: 'PKR' as const,
  },
  outputs: {
    dailySmokingMinutes: 45,
    weeklySmokingMinutes: 225,
    monthlySmokingMinutes: 937.5,
    yearlySmokingMinutes: 11250,
    dailyLaborCost: 7.5,
    weeklyLaborCost: 37.5,
    monthlyLaborCost: 156.25,
    yearlyLaborCost: 1875,
    weeklyCigaretteCost: 6,
    yearlyCigaretteCost: 300,
    lifeExpectancyDays: 5.958333333333333,
    workdaysPerYear: 250,
    hourlyWage: 10,
    dailySmokingDisplay: '45 min',
    yearlyLaborDisplay: '1,875.00',
    lifeExpectancyDisplay: '5.958',
  },
  prose:
    'Three 15-minute smoke breaks per day at a $10 hourly wage cost 45 minutes and 7.50 in labor daily, 1,875.00 yearly over 250 workdays, with an illustrative life-expectancy impact of 5.958 days.',
} as const;
