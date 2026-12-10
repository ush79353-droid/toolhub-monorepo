'use client';

import { lazy, type LazyExoticComponent } from 'react';
import type { ToolComponent } from '../types';
import { isRegisteredComponentKey, type RegisteredComponentKey } from './keys';

function lazyTool(
  load: () => Promise<{ default: ToolComponent }>,
): LazyExoticComponent<ToolComponent> {
  return lazy(load);
}

/**
 * One static import path per calculator so the bundler emits a separate chunk.
 * The chunk loads when that tool is rendered.
 */
// Partial (not required Record) so tsc does not prove ~2k keys on every check.
const calculators: Partial<
  Record<RegisteredComponentKey, LazyExoticComponent<ToolComponent>>
> = {
  A1cHemoglobinCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/a1c-hemoglobin/A1cHemoglobinCalculator'
    ).then((mod) => ({
      default: mod.A1cHemoglobinCalculator,
    })),
  ),
  AcTonnageCalculator: lazyTool(() =>
    import('@/tools/calculators/ac-tonnage/AcTonnageCalculator').then((mod) => ({
      default: mod.AcTonnageCalculator,
    })),
  ),
  AcftCalculator: lazyTool(() =>
    import('@/tools/calculators/acft/AcftCalculator').then((mod) => ({
      default: mod.AcftCalculator,
    })),
  ),
  ActScoreCalculator: lazyTool(() =>
    import('@/tools/calculators/act-score/ActScoreCalculator').then((mod) => ({
      default: mod.ActScoreCalculator,
    })),
  ),
  AftCalculator: lazyTool(() =>
    import('@/tools/calculators/aft/AftCalculator').then((mod) => ({
      default: mod.AftCalculator,
    })),
  ),
  AhiCalculator: lazyTool(() =>
    import('@/tools/calculators/ahi-apnea-hypopnea/AhiCalculator').then(
      (mod) => ({
        default: mod.AhiCalculator,
      }),
    ),
  ),
  AirChangesPerHourCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/air-changes-per-hour/AirChangesPerHourCalculator'
    ).then((mod) => ({
      default: mod.AirChangesPerHourCalculator,
    })),
  ),
  AirConditionerRoomSizeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/air-conditioner-room-size/AcRoomSizeCalculator'
    ).then((mod) => ({
      default: mod.AirConditionerRoomSizeCalculator,
    })),
  ),
  AirForcePtCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/air-force-pt/AirForcePtCalculator'
    ).then((mod) => ({
      default: mod.AirForcePtCalculator,
    })),
  ),
  AldreteScoreCalculator: lazyTool(() =>
    import('@/tools/calculators/aldrete-score/AldreteScoreCalculator').then(
      (mod) => ({
        default: mod.AldreteScoreCalculator,
      }),
    ),
  ),
  AluminumWeightCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/aluminum-weight/AluminumWeightCalculator'
    ).then((mod) => ({
      default: mod.AluminumWeightCalculator,
    })),
  ),
  AlzheimersLifeExpectancyCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/alzheimers-life-expectancy/AlzheimersLifeExpectancyCalculator'
    ).then((mod) => ({
      default: mod.AlzheimersLifeExpectancyCalculator,
    })),
  ),
  AfterTaxCostOfDebtCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/after-tax-cost-of-debt/AfterTaxCostOfDebtCalculator'
    ).then((mod) => ({
      default: mod.AfterTaxCostOfDebtCalculator,
    })),
  ),
  AnnuityCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/annuity/AnnuityCalculator'
    ).then((mod) => ({
      default: mod.AnnuityCalculator,
    })),
  ),
  AnnuityPayoutCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/annuity-payout/AnnuityPayoutCalculator'
    ).then((mod) => ({
      default: mod.AnnuityPayoutCalculator,
    })),
  ),
  AnorexicBmiCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/anorexic-bmi/AnorexicBmiCalculator'
    ).then((mod) => ({
      default: mod.AnorexicBmiCalculator,
    })),
  ),
  AorticValveAreaCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/aortic-valve-area/AorticValveAreaCalculator'
    ).then((mod) => ({
      default: mod.AorticValveAreaCalculator,
    })),
  ),
  ApacheIiCalculator: lazyTool(() =>
    import('@/tools/calculators/apache-ii/ApacheIiCalculator').then((mod) => ({
      default: mod.ApacheIiCalculator,
    })),
  ),
  ApBioScoreCalculator: lazyTool(() =>
    import('@/tools/calculators/ap-bio-score/ApBioScoreCalculator').then(
      (mod) => ({
        default: mod.ApBioScoreCalculator,
      }),
    ),
  ),
  ApChemScoreCalculator: lazyTool(() =>
    import('@/tools/calculators/ap-chem-score/ApChemScoreCalculator').then(
      (mod) => ({
        default: mod.ApChemScoreCalculator,
      }),
    ),
  ),
  ApLangScoreCalculator: lazyTool(() =>
    import('@/tools/calculators/ap-lang-score/ApLangScoreCalculator').then(
      (mod) => ({
        default: mod.ApLangScoreCalculator,
      }),
    ),
  ),
  ApWorldCalculator: lazyTool(() =>
    import('@/tools/calculators/ap-world/ApWorldCalculator').then((mod) => ({
      default: mod.ApWorldCalculator,
    })),
  ),
  ApgarScoreCalculator: lazyTool(() =>
    import('@/tools/calculators/apgar-score/ApgarScoreCalculator').then(
      (mod) => ({
        default: mod.ApgarScoreCalculator,
      }),
    ),
  ),
  ApftCalculator: lazyTool(() =>
    import('@/tools/calculators/apft/ApftCalculator').then((mod) => ({
      default: mod.ApftCalculator,
    })),
  ),
  ApriCalculator: lazyTool(() =>
    import('@/tools/calculators/apri/ApriCalculator').then((mod) => ({
      default: mod.ApriCalculator,
    })),
  ),
  ArchCalculator: lazyTool(() =>
    import('@/tools/calculators/arch/ArchCalculator').then((mod) => ({
      default: mod.ArchCalculator,
    })),
  ),
  ArmyBodyFatCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/army-body-fat/ArmyBodyFatCalculator'
    ).then((mod) => ({
      default: mod.ArmyBodyFatCalculator,
    })),
  ),
  ArterialAgeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/arterial-age/ArterialAgeCalculator'
    ).then((mod) => ({
      default: mod.ArterialAgeCalculator,
    })),
  ),
  AstAltRatioCalculator: lazyTool(() =>
    import('@/tools/calculators/ast-alt-ratio/AstAltRatioCalculator').then(
      (mod) => ({
        default: mod.AstAltRatioCalculator,
      }),
    ),
  ),
  AuditCCalculator: lazyTool(() =>
    import('@/tools/calculators/audit-c/AuditCCalculator').then((mod) => ({
      default: mod.AuditCCalculator,
    })),
  ),
  AuditScoreCalculator: lazyTool(() =>
    import('@/tools/calculators/audit-score/AuditScoreCalculator').then((mod) => ({
      default: mod.AuditScoreCalculator,
    })),
  ),
  AutoLeaseCalculator: lazyTool(() =>
    import('@/tools/calculators/auto-lease/AutoLeaseCalculator').then((mod) => ({
      default: mod.AutoLeaseCalculator,
    })),
  ),
  AutoLoanCalculator: lazyTool(() =>
    import('@/tools/calculators/auto-loan/AutoLoanCalculator').then((mod) => ({
      default: mod.AutoLoanCalculator,
    })),
  ),
  BasdaiScoreCalculator: lazyTool(() =>
    import('@/tools/calculators/basdai-score/BasdaiScoreCalculator').then(
      (mod) => ({
        default: mod.BasdaiScoreCalculator,
      }),
    ),
  ),
  BendingStressCalculator: lazyTool(() =>
    import('@/tools/calculators/bending-stress/BendingStressCalculator').then(
      (mod) => ({
        default: mod.BendingStressCalculator,
      }),
    ),
  ),
  BeightonScoreCalculator: lazyTool(() =>
    import('@/tools/calculators/beighton-score/BeightonScoreCalculator').then(
      (mod) => ({
        default: mod.BeightonScoreCalculator,
      }),
    ),
  ),
  BarthelIndexCalculator: lazyTool(() =>
    import('@/tools/calculators/barthel/BarthelIndexCalculator').then((mod) => ({
      default: mod.BarthelIndexCalculator,
    })),
  ),
  BedCalculator: lazyTool(() =>
    import('@/tools/calculators/bed/BedCalculator').then((mod) => ({
      default: mod.BedCalculator,
    })),
  ),
  BimsCalculator: lazyTool(() =>
    import('@/tools/calculators/bims/BimsCalculator').then((mod) => ({
      default: mod.BimsCalculator,
    })),
  ),
  BradenScoreCalculator: lazyTool(() =>
    import('@/tools/calculators/braden/BradenScoreCalculator').then((mod) => ({
      default: mod.BradenScoreCalculator,
    })),
  ),
  BergBalanceTestCalculator: lazyTool(() =>
    import('@/tools/calculators/berg-balance/BergBalanceTestCalculator').then(
      (mod) => ({
        default: mod.BergBalanceTestCalculator,
      }),
    ),
  ),
  BloodSugarConverter: lazyTool(() =>
    import(
      '@/tools/calculators/blood-sugar-converter/BloodSugarConverter'
    ).then((mod) => ({
      default: mod.BloodSugarConverter,
    })),
  ),
  CdaiCalculator: lazyTool(() =>
    import('@/tools/calculators/cdai/CdaiCalculator').then((mod) => ({
      default: mod.CdaiCalculator,
    })),
  ),
  CentorMcIsaacCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/centor-mcisaac/CentorMcIsaacCalculator'
    ).then((mod) => ({
      default: mod.CentorMcIsaacCalculator,
    })),
  ),
  CharlsonComorbidityIndexCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/charlson/CharlsonComorbidityIndexCalculator'
    ).then((mod) => ({
      default: mod.CharlsonComorbidityIndexCalculator,
    })),
  ),
  ChildPughCalculator: lazyTool(() =>
    import('@/tools/calculators/child-pugh/ChildPughCalculator').then((mod) => ({
      default: mod.ChildPughCalculator,
    })),
  ),
  CholesterolRatioCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/cholesterol-ratio/CholesterolRatioCalculator'
    ).then((mod) => ({
      default: mod.CholesterolRatioCalculator,
    })),
  ),
  CholesterolUnitsConverter: lazyTool(() =>
    import(
      '@/tools/calculators/cholesterol-units/CholesterolUnitsConverter'
    ).then((mod) => ({
      default: mod.CholesterolUnitsConverter,
    })),
  ),
  CircadianRhythmCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/circadian-rhythm/CircadianRhythmCalculator'
    ).then((mod) => ({
      default: mod.CircadianRhythmCalculator,
    })),
  ),
  ClassroomSpacingCoronavirusCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/classroom-spacing-coronavirus/ClassroomSpacingCalculator'
    ).then((mod) => ({
      default: mod.ClassroomSpacingCoronavirusCalculator,
    })),
  ),
  CollegeGpaCalculator: lazyTool(() =>
    import('@/tools/calculators/college-gpa/CollegeGpaCalculator').then(
      (mod) => ({
        default: mod.CollegeGpaCalculator,
      }),
    ),
  ),
  DasiCalculator: lazyTool(() =>
    import('@/tools/calculators/dasi/DasiCalculator').then((mod) => ({
      default: mod.DasiCalculator,
    })),
  ),
  DiabetesRiskCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/diabetes-risk/DiabetesRiskCalculator'
    ).then((mod) => ({
      default: mod.DiabetesRiskCalculator,
    })),
  ),
  DogWalkingBenefitsCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/dog-walking/DogWalkingBenefitsCalculator'
    ).then((mod) => ({
      default: mod.DogWalkingBenefitsCalculator,
    })),
  ),
  EasiScoreCalculator: lazyTool(() =>
    import('@/tools/calculators/easi-score/EasiScoreCalculator').then(
      (mod) => ({
        default: mod.EasiScoreCalculator,
      }),
    ),
  ),
  EpdsCalculator: lazyTool(() =>
    import('@/tools/calculators/epds/EpdsCalculator').then((mod) => ({
      default: mod.EpdsCalculator,
    })),
  ),
  EpworthSleepinessScaleCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/epworth-sleepiness/EpworthSleepinessScaleCalculator'
    ).then((mod) => ({
      default: mod.EpworthSleepinessScaleCalculator,
    })),
  ),
  EstimatedAverageGlucoseCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/estimated-average-glucose/EstimatedAverageGlucoseCalculator'
    ).then((mod) => ({
      default: mod.EstimatedAverageGlucoseCalculator,
    })),
  ),
  FatigueSeverityScaleCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/fatigue-severity/FatigueSeverityScaleCalculator'
    ).then((mod) => ({
      default: mod.FatigueSeverityScaleCalculator,
    })),
  ),
  FinalGradeCalculator: lazyTool(() =>
    import('@/tools/calculators/final-grade/FinalGradeCalculator').then(
      (mod) => ({
        default: mod.FinalGradeCalculator,
      }),
    ),
  ),
  SemesterGradeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/semester-grade/SemesterGradeCalculator'
    ).then((mod) => ({
      default: mod.SemesterGradeCalculator,
    })),
  ),
  TestGradeCalculator: lazyTool(() =>
    import('@/tools/calculators/test-grade/TestGradeCalculator').then((mod) => ({
      default: mod.TestGradeCalculator,
    })),
  ),
  VolunteerEngagementProfileCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/volunteer-engagement/VolunteerEngagementCalculator'
    ).then((mod) => ({
      default: mod.VolunteerEngagementProfileCalculator,
    })),
  ),
  HammingDistanceCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/hamming-distance/HammingDistanceCalculator'
    ).then((mod) => ({
      default: mod.HammingDistanceCalculator,
    })),
  ),
  MorseCodeTranslator: lazyTool(() =>
    import(
      '@/tools/calculators/morse-code/MorseCodeTranslator'
    ).then((mod) => ({
      default: mod.MorseCodeTranslator,
    })),
  ),
  BtuCalculator: lazyTool(() =>
    import('@/tools/calculators/btu/BtuCalculator').then((mod) => ({
      default: mod.BtuCalculator,
    })),
  ),
  HeatIndexCalculator: lazyTool(() =>
    import('@/tools/calculators/heat-index/HeatIndexCalculator').then(
      (mod) => ({
        default: mod.HeatIndexCalculator,
      }),
    ),
  ),
  DewPointCalculator: lazyTool(() =>
    import('@/tools/calculators/dew-point/DewPointCalculator').then((mod) => ({
      default: mod.DewPointCalculator,
    })),
  ),
  ResistorCalculator: lazyTool(() =>
    import('@/tools/calculators/resistor/ResistorCalculator').then((mod) => ({
      default: mod.ResistorCalculator,
    })),
  ),
  OhmsLawCalculator: lazyTool(() =>
    import('@/tools/calculators/ohms-law/OhmsLawCalculator').then((mod) => ({
      default: mod.OhmsLawCalculator,
    })),
  ),
  ElectricityCalculator: lazyTool(() =>
    import('@/tools/calculators/electricity/ElectricityCalculator').then(
      (mod) => ({
        default: mod.ElectricityCalculator,
      }),
    ),
  ),
  TileCalculator: lazyTool(() =>
    import('@/tools/calculators/tile/TileCalculator').then((mod) => ({
      default: mod.TileCalculator,
    })),
  ),
  StairCalculator: lazyTool(() =>
    import('@/tools/calculators/stair/StairCalculator').then((mod) => ({
      default: mod.StairCalculator,
    })),
  ),
  MolecularWeightCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/molecular-weight/MolecularWeightCalculator'
    ).then((mod) => ({
      default: mod.MolecularWeightCalculator,
    })),
  ),
  MolarityCalculator: lazyTool(() =>
    import('@/tools/calculators/molarity/MolarityCalculator').then((mod) => ({
      default: mod.MolarityCalculator,
    })),
  ),
  MassCalculator: lazyTool(() =>
    import('@/tools/calculators/mass/MassCalculator').then((mod) => ({
      default: mod.MassCalculator,
    })),
  ),
  DensityCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/density-calculator/DensityCalculator'
    ).then((mod) => ({
      default: mod.DensityCalculator,
    })),
  ),
  DiceRoller: lazyTool(() =>
    import('@/tools/calculators/dice-roller/DiceRoller').then((mod) => ({
      default: mod.DiceRoller,
    })),
  ),
  GpaCalculator: lazyTool(() =>
    import('@/tools/calculators/gpa/GpaCalculator').then((mod) => ({
      default: mod.GpaCalculator,
    })),
  ),
  GpaCalculatorPakistan: lazyTool(() =>
    import(
      '@/tools/calculators/gpa-pakistan/GpaPakistanCalculator'
    ).then((mod) => ({
      default: mod.GpaPakistanCalculator,
    })),
  ),
  GolfHandicapCalculator: lazyTool(() =>
    import('@/tools/calculators/golf-handicap/GolfHandicapCalculator').then(
      (mod) => ({
        default: mod.GolfHandicapCalculator,
      }),
    ),
  ),
  GradeCalculator: lazyTool(() =>
    import('@/tools/calculators/grade/GradeCalculator').then((mod) => ({
      default: mod.GradeCalculator,
    })),
  ),
  GradeCurveCalculator: lazyTool(() =>
    import('@/tools/calculators/grade-curve/GradeCurveCalculator').then(
      (mod) => ({
        default: mod.GradeCurveCalculator,
      }),
    ),
  ),
  GraduationYearCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/graduation-year/GraduationYearCalculator'
    ).then((mod) => ({
      default: mod.GraduationYearCalculator,
    })),
  ),
  GwaCalculator: lazyTool(() =>
    import('@/tools/calculators/gwa/GwaCalculator').then((mod) => ({
      default: mod.GwaCalculator,
    })),
  ),
  HighSchoolGpaCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/high-school-gpa/HighSchoolGpaCalculator'
    ).then((mod) => ({
      default: mod.HighSchoolGpaCalculator,
    })),
  ),
  IeltsScoreCalculator: lazyTool(() =>
    import('@/tools/calculators/ielts-score/IeltsScoreCalculator').then(
      (mod) => ({
        default: mod.IeltsScoreCalculator,
      }),
    ),
  ),
  ImpactFactorCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/impact-factor/ImpactFactorCalculator'
    ).then((mod) => ({
      default: mod.ImpactFactorCalculator,
    })),
  ),
  MiddleSchoolGpaCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/middle-school-gpa/MiddleSchoolGpaCalculator'
    ).then((mod) => ({
      default: mod.MiddleSchoolGpaCalculator,
    })),
  ),
  PteScoreCalculator: lazyTool(() =>
    import('@/tools/calculators/pte-score/PteScoreCalculator').then((mod) => ({
      default: mod.PteScoreCalculator,
    })),
  ),
  FreeTestosteroneCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/free-testosterone/FreeTestosteroneCalculator'
    ).then((mod) => ({
      default: mod.FreeTestosteroneCalculator,
    })),
  ),
  GlycemicIndexCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/glycemic-index/GlycemicIndexCalculator'
    ).then((mod) => ({
      default: mod.GlycemicIndexCalculator,
    })),
  ),
  GlycemicLoadCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/glycemic-load/GlycemicLoadCalculator'
    ).then((mod) => ({
      default: mod.GlycemicLoadCalculator,
    })),
  ),
  HomaIrCalculator: lazyTool(() =>
    import('@/tools/calculators/homa-ir/HomaIrCalculator').then((mod) => ({
      default: mod.HomaIrCalculator,
    })),
  ),
  PediatricEpworthSleepinessScaleCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/pediatric-epworth/PediatricEpworthSleepinessScaleCalculator'
    ).then((mod) => ({
      default: mod.PediatricEpworthSleepinessScaleCalculator,
    })),
  ),
  Phq2Calculator: lazyTool(() =>
    import('@/tools/calculators/phq-2/Phq2Calculator').then((mod) => ({
      default: mod.Phq2Calculator,
    })),
  ),
  QuickiCalculator: lazyTool(() =>
    import('@/tools/calculators/quicki/QuickiCalculator').then((mod) => ({
      default: mod.QuickiCalculator,
    })),
  ),
  RemSleepCalculator: lazyTool(() =>
    import('@/tools/calculators/rem-sleep/RemSleepCalculator').then((mod) => ({
      default: mod.RemSleepCalculator,
    })),
  ),
  SleepCalculator: lazyTool(() =>
    import('@/tools/calculators/sleep/SleepCalculator').then((mod) => ({
      default: mod.SleepCalculator,
    })),
  ),
  SleepCycleCalculator: lazyTool(() =>
    import('@/tools/calculators/sleep-cycle/SleepCycleCalculator').then(
      (mod) => ({
        default: mod.SleepCycleCalculator,
      }),
    ),
  ),
  SleepDebtCalculator: lazyTool(() =>
    import('@/tools/calculators/sleep-debt/SleepDebtCalculator').then((mod) => ({
      default: mod.SleepDebtCalculator,
    })),
  ),
  SleepTimeCalculator: lazyTool(() =>
    import('@/tools/calculators/sleep-time/SleepTimeCalculator').then((mod) => ({
      default: mod.SleepTimeCalculator,
    })),
  ),
  StopBangCalculator: lazyTool(() =>
    import('@/tools/calculators/stop-bang/StopBangCalculator').then((mod) => ({
      default: mod.StopBangCalculator,
    })),
  ),
  WakeUpCalculator: lazyTool(() =>
    import('@/tools/calculators/wake-up/WakeUpCalculator').then((mod) => ({
      default: mod.WakeUpCalculator,
    })),
  ),
  WarsawMethodCalculator: lazyTool(() =>
    import('@/tools/calculators/warsaw-method/WarsawMethodCalculator').then(
      (mod) => ({
        default: mod.WarsawMethodCalculator,
      }),
    ),
  ),
  CageCalculator: lazyTool(() =>
    import('@/tools/calculators/cage/CageCalculator').then((mod) => ({
      default: mod.CageCalculator,
    })),
  ),
  CaliforniaOvertimeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/california-overtime/CaliforniaOvertimeCalculator'
    ).then((mod) => ({
      default: mod.CaliforniaOvertimeCalculator,
    })),
  ),
  CalorieDeficitCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/calorie-deficit/CalorieDeficitCalculator'
    ).then((mod) => ({
      default: mod.CalorieDeficitCalculator,
    })),
  ),
  CarbCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/carb-calculator/CarbCalculator'
    ).then((mod) => ({
      default: mod.CarbCalculator,
    })),
  ),
  CarbohydrateCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/carbohydrate-calculator/CarbohydrateCalculator'
    ).then((mod) => ({
      default: mod.CarbohydrateCalculator,
    })),
  ),
  CarboplatinCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/carboplatin/CarboplatinCalculator'
    ).then((mod) => ({
      default: mod.CarboplatinCalculator,
    })),
  ),
  CefdinirDoseCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/cefdinir-dose/CefdinirDoseCalculator'
    ).then((mod) => ({
      default: mod.CefdinirDoseCalculator,
    })),
  ),
  ChancesOfHavingTwinsCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/chances-of-having-twins/ChancesOfHavingTwinsCalculator'
    ).then((mod) => ({
      default: mod.ChancesOfHavingTwinsCalculator,
    })),
  ),
  CorrectedCalciumCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/corrected-calcium/CorrectedCalciumCalculator'
    ).then((mod) => ({
      default: mod.CorrectedCalciumCalculator,
    })),
  ),
  CoronavirusSwissCheeseCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/coronavirus-swiss-cheese/CoronavirusSwissCheeseCalculator'
    ).then((mod) => ({
      default: mod.CoronavirusSwissCheeseCalculator,
    })),
  ),
  CorrectedMagnesiumCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/corrected-magnesium/CorrectedMagnesiumCalculator'
    ).then((mod) => ({
      default: mod.CorrectedMagnesiumCalculator,
    })),
  ),
  CorrectedReticulocyteCountCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/corrected-reticulocyte-count/CorrectedReticulocyteCountCalculator'
    ).then((mod) => ({
      default: mod.CorrectedReticulocyteCountCalculator,
    })),
  ),
  Covid19MortalityRiskCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/covid19-mortality-risk/Covid19MortalityRiskCalculator'
    ).then((mod) => ({
      default: mod.Covid19MortalityRiskCalculator,
    })),
  ),
  Covid19VaccineProductionCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/covid19-vaccine-production/Covid19VaccineProductionCalculator'
    ).then((mod) => ({
      default: mod.Covid19VaccineProductionCalculator,
    })),
  ),
  CreatinineClearanceCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/creatinine-clearance/CreatinineClearanceCalculator'
    ).then((mod) => ({
      default: mod.CreatinineClearanceCalculator,
    })),
  ),
  DaptCalculator: lazyTool(() =>
    import('@/tools/calculators/dapt/DaptCalculator').then((mod) => ({
      default: mod.DaptCalculator,
    })),
  ),
  DebtAvalancheCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/debt-avalanche/DebtAvalancheCalculator'
    ).then((mod) => ({
      default: mod.DebtAvalancheCalculator,
    })),
  ),
  DebtCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/debt/DebtCalculator'
    ).then((mod) => ({
      default: mod.DebtCalculator,
    })),
  ),
  DebtServiceCoverageRatioCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/debt-service-coverage-ratio/DebtServiceCoverageRatioCalculator'
    ).then((mod) => ({
      default: mod.DebtServiceCoverageRatioCalculator,
    })),
  ),
  DebtSnowballCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/debt-snowball/DebtSnowballCalculator'
    ).then((mod) => ({
      default: mod.DebtSnowballCalculator,
    })),
  ),
  DenverHivRiskScoreCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/denver-hiv-risk-score/DenverHivRiskScoreCalculator'
    ).then((mod) => ({
      default: mod.DenverHivRiskScoreCalculator,
    })),
  ),
  DuditCalculator: lazyTool(() =>
    import('@/tools/calculators/dudit/DuditCalculator').then((mod) => ({
      default: mod.DuditCalculator,
    })),
  ),
  EtgCalculator: lazyTool(() =>
    import('@/tools/calculators/etg/EtgCalculator').then((mod) => ({
      default: mod.EtgCalculator,
    })),
  ),
  EventRiskCoronavirusCalculator: lazyTool(() =>
    import('@/tools/calculators/event-risk-coronavirus/EventRiskCoronavirusCalculator').then(
      (mod) => ({
        default: mod.EventRiskCoronavirusCalculator,
      }),
    ),
  ),
  ExclusivePumpingCalculator: lazyTool(() =>
    import('@/tools/calculators/exclusive-pumping/ExclusivePumpingCalculator').then(
      (mod) => ({
        default: mod.ExclusivePumpingCalculator,
      }),
    ),
  ),
  FagerstromCalculator: lazyTool(() =>
    import('@/tools/calculators/fagerstrom/FagerstromCalculator').then(
      (mod) => ({
        default: mod.FagerstromCalculator,
      }),
    ),
  ),
  Fib4Calculator: lazyTool(() =>
    import('@/tools/calculators/fib-4/Fib4Calculator').then((mod) => ({
      default: mod.Fib4Calculator,
    })),
  ),
  FinneganCalculator: lazyTool(() =>
    import('@/tools/calculators/finnegan/FinneganCalculator').then((mod) => ({
      default: mod.FinneganCalculator,
    })),
  ),
  FrailtyIndexCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/frailty-index/FrailtyIndexCalculator'
    ).then((mod) => ({
      default: mod.FrailtyIndexCalculator,
    })),
  ),
  Gad7Calculator: lazyTool(() =>
    import('@/tools/calculators/gad-7/Gad7Calculator').then((mod) => ({
      default: mod.Gad7Calculator,
    })),
  ),
  GcsCalculator: lazyTool(() =>
    import('@/tools/calculators/gcs/GcsCalculator').then((mod) => ({
      default: mod.GcsCalculator,
    })),
  ),
  GirCalculator: lazyTool(() =>
    import('@/tools/calculators/gir/GirCalculator').then((mod) => ({
      default: mod.GirCalculator,
    })),
  ),
  GoutDiagnosisCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/gout-diagnosis/GoutDiagnosisCalculator'
    ).then((mod) => ({
      default: mod.GoutDiagnosisCalculator,
    })),
  ),
  HandSanitizerCoronavirusCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/hand-sanitizer-coronavirus/HandSanitizerCoronavirusCalculator'
    ).then((mod) => ({
      default: mod.HandSanitizerCoronavirusCalculator,
    })),
  ),
  HappinessCalculator: lazyTool(() =>
    import('@/tools/calculators/happiness/HappinessCalculator').then((mod) => ({
      default: mod.HappinessCalculator,
    })),
  ),
  HarmonicSeriesCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/harmonic-series/HarmonicSeriesCalculator'
    ).then((mod) => ({
      default: mod.HarmonicSeriesCalculator,
    })),
  ),
  HeadCircumferencePercentileCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/head-circumference-percentile/HeadCircumferencePercentileCalculator'
    ).then((mod) => ({
      default: mod.HeadCircumferencePercentileCalculator,
    })),
  ),
  HeightCalculator: lazyTool(() =>
    import('@/tools/calculators/height/HeightCalculator').then((mod) => ({
      default: mod.HeightCalculator,
    })),
  ),
  HeightPercentileCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/height-percentile/HeightPercentileCalculator'
    ).then((mod) => ({
      default: mod.HeightPercentileCalculator,
    })),
  ),
  HotCarCalculator: lazyTool(() =>
    import('@/tools/calculators/hot-car/HotCarCalculator').then((mod) => ({
      default: mod.HotCarCalculator,
    })),
  ),
  HsiCalculator: lazyTool(() =>
    import('@/tools/calculators/hsi/HsiCalculator').then((mod) => ({
      default: mod.HsiCalculator,
    })),
  ),
  IqPercentileCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/iq-percentile/IqPercentileCalculator'
    ).then((mod) => ({
      default: mod.IqPercentileCalculator,
    })),
  ),
  IchScoreCalculator: lazyTool(() =>
    import('@/tools/calculators/ich-score/IchScoreCalculator').then((mod) => ({
      default: mod.IchScoreCalculator,
    })),
  ),
  IncidenceRateCalculator: lazyTool(() =>
    import('@/tools/calculators/incidence-rate/IncidenceRateCalculator').then(
      (mod) => ({
        default: mod.IncidenceRateCalculator,
      }),
    ),
  ),
  SirModelCalculator: lazyTool(() =>
    import('@/tools/calculators/sir-model/SirCalculator').then((mod) => ({
      default: mod.SirCalculator,
    })),
  ),
  IssCalculator: lazyTool(() =>
    import('@/tools/calculators/injury-severity-score/IssCalculator').then(
      (mod) => ({
        default: mod.IssCalculator,
      }),
    ),
  ),
  LrinecCalculator: lazyTool(() =>
    import('@/tools/calculators/lrinec/LrinecCalculator').then((mod) => ({
      default: mod.LrinecCalculator,
    })),
  ),
  MaddreyDiscriminantFunctionCalculator: lazyTool(() =>
    import('@/tools/calculators/maddrey/MaddreyCalculator').then((mod) => ({
      default: mod.MaddreyDiscriminantFunctionCalculator,
    })),
  ),
  MaintenanceFluidsCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/maintenance-fluids/MaintenanceFluidsCalculator'
    ).then((mod) => ({
      default: mod.MaintenanceFluidsCalculator,
    })),
  ),
  MaskVsNoMaskCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/mask-vs-no-mask/MaskVsNoMaskCalculator'
    ).then((mod) => ({
      default: mod.MaskVsNoMaskCalculator,
    })),
  ),
  MaxVaccineImmunityCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/max-vaccine-immunity/MaxVaccineImmunityCalculator'
    ).then((mod) => ({
      default: mod.MaxVaccineImmunityCalculator,
    })),
  ),
  MedicalRadiationCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/medical-radiation/MedicalRadiationCalculator'
    ).then((mod) => ({
      default: mod.MedicalRadiationCalculator,
    })),
  ),
  MeldCalculator: lazyTool(() =>
    import('@/tools/calculators/meld/MeldCalculator').then((mod) => ({
      default: mod.MeldCalculator,
    })),
  ),
  MetabolicSyndromeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/metabolic-syndrome/MetabolicSyndromeCalculator'
    ).then((mod) => ({
      default: mod.MetabolicSyndromeCalculator,
    })),
  ),
  MewsScoreCalculator: lazyTool(() =>
    import('@/tools/calculators/mews-score/MewsScoreCalculator').then(
      (mod) => ({
        default: mod.MewsScoreCalculator,
      }),
    ),
  ),
  MorseFallScaleCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/morse-fall-scale/MorseFallScaleCalculator'
    ).then((mod) => ({
      default: mod.MorseFallScaleCalculator,
    })),
  ),
  MortalityRateCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/mortality-rate/MortalityRateCalculator'
    ).then((mod) => ({
      default: mod.MortalityRateCalculator,
    })),
  ),
  NafldFibrosisScoreCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/nafld-fibrosis/NafldFibrosisCalculator'
    ).then((mod) => ({
      default: mod.NafldFibrosisScoreCalculator,
    })),
  ),
  NavyPrtCalculator: lazyTool(() =>
    import('@/tools/calculators/navy-prt/NavyPrtCalculator').then((mod) => ({
      default: mod.NavyPrtCalculator,
    })),
  ),
  NoteFrequencyCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/note-frequency/NoteFrequencyCalculator'
    ).then((mod) => ({
      default: mod.NoteFrequencyCalculator,
    })),
  ),
  NedocsCalculator: lazyTool(() =>
    import('@/tools/calculators/nedocs/NedocsCalculator').then((mod) => ({
      default: mod.NedocsCalculator,
    })),
  ),
  NewbornHyperbilirubinemiaCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/newborn-hyperbilirubinemia/NewbornHyperbilirubinemiaCalculator'
    ).then((mod) => ({
      default: mod.NewbornHyperbilirubinemiaCalculator,
    })),
  ),
  NihStrokeScaleCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/nih-stroke-scale/NihStrokeScaleCalculator'
    ).then((mod) => ({
      default: mod.NihStrokeScaleCalculator,
    })),
  ),
  NinetyMinuteSleepCycleCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/ninety-minute-sleep-cycle/NinetyMinuteSleepCycleCalculator'
    ).then((mod) => ({
      default: mod.NinetyMinuteSleepCycleCalculator,
    })),
  ),
  NntCalculator: lazyTool(() =>
    import('@/tools/calculators/nnt/NntCalculator').then((mod) => ({
      default: mod.NntCalculator,
    })),
  ),
  NoisePollutionCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/noise-pollution/NoisePollutionCalculator'
    ).then((mod) => ({
      default: mod.NoisePollutionCalculator,
    })),
  ),
  PackYearCalculator: lazyTool(() =>
    import('@/tools/calculators/pack-year/PackYearCalculator').then((mod) => ({
      default: mod.PackYearCalculator,
    })),
  ),
  PecarnCalculator: lazyTool(() =>
    import('@/tools/calculators/pecarn/PecarnCalculator').then((mod) => ({
      default: mod.PecarnCalculator,
    })),
  ),
  PediatricBloodPressureCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/pediatric-blood-pressure/PediatricBloodPressureCalculator'
    ).then((mod) => ({
      default: mod.PediatricBloodPressureCalculator,
    })),
  ),
  PediatricBloodTransfusionVolumeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/pediatric-blood-transfusion-volume/PediatricBloodTransfusionVolumeCalculator'
    ).then((mod) => ({
      default: mod.PediatricBloodTransfusionVolumeCalculator,
    })),
  ),
  PediatricBloodVolumeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/pediatric-blood-volume/PediatricBloodVolumeCalculator'
    ).then((mod) => ({
      default: mod.PediatricBloodVolumeCalculator,
    })),
  ),
  PediatricDoseCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/pediatric-dose/PediatricDoseCalculator'
    ).then((mod) => ({
      default: mod.PediatricDoseCalculator,
    })),
  ),
  PediatricEpinephrineCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/pediatric-epinephrine/PediatricEpinephrineCalculator'
    ).then((mod) => ({
      default: mod.PediatricEpinephrineCalculator,
    })),
  ),
  PediatricGfrCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/pediatric-gfr/PediatricGfrCalculator'
    ).then((mod) => ({
      default: mod.PediatricGfrCalculator,
    })),
  ),
  QsofaScoreCalculator: lazyTool(() =>
    import('@/tools/calculators/qsofa-score/QsofaScoreCalculator').then(
      (mod) => ({
        default: mod.QsofaScoreCalculator,
      }),
    ),
  ),
  ReopeningCoronavirusCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/reopening-coronavirus/ReopeningCoronavirusCalculator'
    ).then((mod) => ({
      default: mod.ReopeningCoronavirusCalculator,
    })),
  ),
  RevisedTraumaScoreCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/revised-trauma-score/RevisedTraumaScoreCalculator'
    ).then((mod) => ({
      default: mod.RevisedTraumaScoreCalculator,
    })),
  ),
  SapsIiCalculator: lazyTool(() =>
    import('@/tools/calculators/saps-ii/SapsIiCalculator').then((mod) => ({
      default: mod.SapsIiCalculator,
    })),
  ),
  ScoradCalculator: lazyTool(() =>
    import('@/tools/calculators/scorad/ScoradCalculator').then((mod) => ({
      default: mod.ScoradCalculator,
    })),
  ),
  Sepsis3Calculator: lazyTool(() =>
    import('@/tools/calculators/sepsis-3/Sepsis3Calculator').then((mod) => ({
      default: mod.Sepsis3Calculator,
    })),
  ),
  ShockIndexCalculator: lazyTool(() =>
    import('@/tools/calculators/shock-index/ShockIndexCalculator').then(
      (mod) => ({
        default: mod.ShockIndexCalculator,
      }),
    ),
  ),
  SmokingRecoveryCalculator: lazyTool(() =>
    import('@/tools/calculators/smoking-recovery/SmokingRecoveryCalculator').then(
      (mod) => ({
        default: mod.SmokingRecoveryCalculator,
      }),
    ),
  ),
  SobrietyCalculator: lazyTool(() =>
    import('@/tools/calculators/sobriety/SobrietyCalculator').then((mod) => ({
      default: mod.SobrietyCalculator,
    })),
  ),
  SocialDistancingCoronavirusCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/social-distancing-coronavirus/SocialDistancingCoronavirusCalculator'
    ).then((mod) => ({
      default: mod.SocialDistancingCoronavirusCalculator,
    })),
  ),
  SofaScoreCalculator: lazyTool(() =>
    import('@/tools/calculators/sofa-score/SofaScoreCalculator').then(
      (mod) => ({
        default: mod.SofaScoreCalculator,
      }),
    ),
  ),
  StandardDrinkCalculator: lazyTool(() =>
    import('@/tools/calculators/standard-drink/StandardDrinkCalculator').then(
      (mod) => ({
        default: mod.StandardDrinkCalculator,
      }),
    ),
  ),
  VaccineEfficacyCalculator: lazyTool(() =>
    import('@/tools/calculators/vaccine-efficacy/VaccineEfficacyCalculator').then(
      (mod) => ({
        default: mod.VaccineEfficacyCalculator,
      }),
    ),
  ),
  VaccineQueueAustraliaCalculator: lazyTool(() =>
    import('@/tools/calculators/vaccine-queue-australia/VaccineQueueAustraliaCalculator').then(
      (mod) => ({ default: mod.VaccineQueueAustraliaCalculator }),
    ),
  ),
  VaccineQueueCanadaCalculator: lazyTool(() =>
    import('@/tools/calculators/vaccine-queue-canada/VaccineQueueCanadaCalculator').then(
      (mod) => ({ default: mod.VaccineQueueCanadaCalculator }),
    ),
  ),
  VaccineQueueEnglandCalculator: lazyTool(() =>
    import('@/tools/calculators/vaccine-queue-england/VaccineQueueEnglandCalculator').then(
      (mod) => ({ default: mod.VaccineQueueEnglandCalculator }),
    ),
  ),
  VaccineQueueIrelandCalculator: lazyTool(() =>
    import('@/tools/calculators/vaccine-queue-ireland/VaccineQueueIrelandCalculator').then(
      (mod) => ({ default: mod.VaccineQueueIrelandCalculator }),
    ),
  ),
  VaccineQueueMalaysiaCalculator: lazyTool(() =>
    import('@/tools/calculators/vaccine-queue-malaysia/VaccineQueueMalaysiaCalculator').then(
      (mod) => ({ default: mod.VaccineQueueMalaysiaCalculator }),
    ),
  ),
  VaccineQueueNorthernIrelandCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/vaccine-queue-northern-ireland/VaccineQueueNorthernIrelandCalculator'
    ).then((mod) => ({
      default: mod.VaccineQueueNorthernIrelandCalculator,
    })),
  ),
  VaccineQueueScotlandCalculator: lazyTool(() =>
    import('@/tools/calculators/vaccine-queue-scotland/VaccineQueueScotlandCalculator').then(
      (mod) => ({ default: mod.VaccineQueueScotlandCalculator }),
    ),
  ),
  VaccineQueueSouthAfricaCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/vaccine-queue-south-africa/VaccineQueueSouthAfricaCalculator'
    ).then((mod) => ({
      default: mod.VaccineQueueSouthAfricaCalculator,
    })),
  ),
  VaccineQueueNetherlandsCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/vaccine-queue-netherlands/VaccineQueueNetherlandsCalculator'
    ).then((mod) => ({
      default: mod.VaccineQueueNetherlandsCalculator,
    })),
  ),
  VaccineQueuePhilippinesCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/vaccine-queue-philippines/VaccineQueuePhilippinesCalculator'
    ).then((mod) => ({
      default: mod.VaccineQueuePhilippinesCalculator,
    })),
  ),
  VaccineQueueUkCalculator: lazyTool(() =>
    import('@/tools/calculators/vaccine-queue-uk/VaccineQueueUkCalculator').then(
      (mod) => ({ default: mod.VaccineQueueUkCalculator }),
    ),
  ),
  VaccineQueueWalesCalculator: lazyTool(() =>
    import('@/tools/calculators/vaccine-queue-wales/VaccineQueueWalesCalculator').then(
      (mod) => ({ default: mod.VaccineQueueWalesCalculator }),
    ),
  ),
  DebtToAssetRatioCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/debt-to-asset-ratio/DebtToAssetRatioCalculator'
    ).then((mod) => ({
      default: mod.DebtToAssetRatioCalculator,
    })),
  ),
  DebtToCapitalRatioCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/debt-to-capital-ratio/DebtToCapitalRatioCalculator'
    ).then((mod) => ({
      default: mod.DebtToCapitalRatioCalculator,
    })),
  ),
  DebtToEquityCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/debt-to-equity/DebtToEquityCalculator'
    ).then((mod) => ({
      default: mod.DebtToEquityCalculator,
    })),
  ),
  DefensiveIntervalRatioCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/defensive-interval-ratio/DefensiveIntervalRatioCalculator'
    ).then((mod) => ({
      default: mod.DefensiveIntervalRatioCalculator,
    })),
  ),
  DeferredAnnuityCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/deferred-annuity/DeferredAnnuityCalculator'
    ).then((mod) => ({
      default: mod.DeferredAnnuityCalculator,
    })),
  ),
  DepreciationCalculator: lazyTool(() =>
    import('@/tools/calculators/depreciation/DepreciationCalculator').then(
      (mod) => ({
        default: mod.DepreciationCalculator,
      }),
    ),
  ),
  DicSyndromeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/dic-syndrome/DicSyndromeCalculator'
    ).then((mod) => ({
      default: mod.DicSyndromeCalculator,
    })),
  ),
  DietRiskScoreCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/diet-risk-score/DietRiskScoreCalculator'
    ).then((mod) => ({
      default: mod.DietRiskScoreCalculator,
    })),
  ),
  DiffuseLargeBCellLymphomaPrognosisCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/diffuse-large-b-cell-lymphoma-prognosis/DiffuseLargeBCellLymphomaPrognosisCalculator'
    ).then((mod) => ({
      default: mod.DiffuseLargeBCellLymphomaPrognosisCalculator,
    })),
  ),
  DoublingTimeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/doubling-time/DoublingTimeCalculator'
    ).then((mod) => ({
      default: mod.DoublingTimeCalculator,
    })),
  ),
  DrawLengthCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/draw-length/DrawLengthCalculator'
    ).then((mod) => ({
      default: mod.DrawLengthCalculator,
    })),
  ),
  DripRateCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/drip-rate/DripRateCalculator'
    ).then((mod) => ({
      default: mod.DripRateCalculator,
    })),
  ),
  DropsPerMinuteCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/drops-per-minute/DropsPerMinuteCalculator'
    ).then((mod) => ({
      default: mod.DropsPerMinuteCalculator,
    })),
  ),
  DrugHalfLifeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/drug-half-life/DrugHalfLifeCalculator'
    ).then((mod) => ({
      default: mod.DrugHalfLifeCalculator,
    })),
  ),
  DriCalculator: lazyTool(() =>
    import('@/tools/calculators/dri/DriCalculator').then((mod) => ({
      default: mod.DriCalculator,
    })),
  ),
  EbitdaMarginCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/ebitda-margin/EbitdaMarginCalculator'
    ).then((mod) => ({
      default: mod.EbitdaMarginCalculator,
    })),
  ),
  EerCalculator: lazyTool(() =>
    import('@/tools/calculators/eer/EerCalculator').then((mod) => ({
      default: mod.EerCalculator,
    })),
  ),
  FatIntakeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/fat-intake/FatIntakeCalculator'
    ).then((mod) => ({
      default: mod.FatIntakeCalculator,
    })),
  ),
  FenaCalculator: lazyTool(() =>
    import('@/tools/calculators/fena/FenaCalculator').then((mod) => ({
      default: mod.FenaCalculator,
    })),
  ),
  FeureaCalculator: lazyTool(() =>
    import('@/tools/calculators/feurea/FeureaCalculator').then((mod) => ({
      default: mod.FeureaCalculator,
    })),
  ),
  FfmiCalculator: lazyTool(() =>
    import('@/tools/calculators/ffmi/FfmiCalculator').then((mod) => ({
      default: mod.FfmiCalculator,
    })),
  ),
  FiberCalculator: lazyTool(() =>
    import('@/tools/calculators/fiber/FiberCalculator').then((mod) => ({
      default: mod.FiberCalculator,
    })),
  ),
  FishOilCalculator: lazyTool(() =>
    import('@/tools/calculators/fish-oil/FishOilCalculator').then((mod) => ({
      default: mod.FishOilCalculator,
    })),
  ),
  FishOilDosageForCatsCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/fish-oil-dosage-for-cats/FishOilDosageForCatsCalculator'
    ).then((mod) => ({
      default: mod.FishOilDosageForCatsCalculator,
    })),
  ),
  FloridaOvertimeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/florida-overtime/FloridaOvertimeCalculator'
    ).then((mod) => ({
      default: mod.FloridaOvertimeCalculator,
    })),
  ),
  FreeWaterDeficitCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/free-water-deficit/FreeWaterDeficitCalculator'
    ).then((mod) => ({
      default: mod.FreeWaterDeficitCalculator,
    })),
  ),
  FreshFrozenPlasmaDoseCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/fresh-frozen-plasma-dose/FreshFrozenPlasmaDoseCalculator'
    ).then((mod) => ({
      default: mod.FreshFrozenPlasmaDoseCalculator,
    })),
  ),
  FutureValueOfAnnuityCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/future-value-of-annuity/FutureValueOfAnnuityCalculator'
    ).then((mod) => ({
      default: mod.FutureValueOfAnnuityCalculator,
    })),
  ),
  GastricSleeveWeightLossCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/gastric-sleeve-weight-loss/GastricSleeveWeightLossCalculator'
    ).then((mod) => ({
      default: mod.GastricSleeveWeightLossCalculator,
    })),
  ),
  GeriatricBmiCalculator: lazyTool(() =>
    import('@/tools/calculators/geriatric-bmi/GeriatricBmiCalculator').then((mod) => ({
      default: mod.GeriatricBmiCalculator,
    })),
  ),
  GestationalAgeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/gestational-age/GestationalAgeCalculator'
    ).then((mod) => ({
      default: mod.GestationalAgeCalculator,
    })),
  ),
  GfrEstimatedCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/gfr-estimated/GfrEstimatedCalculator'
    ).then((mod) => ({
      default: mod.GfrEstimatedCalculator,
    })),
  ),
  GeorgiaOvertimeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/georgia-overtime/GeorgiaOvertimeCalculator'
    ).then((mod) => ({
      default: mod.GeorgiaOvertimeCalculator,
    })),
  ),
  GrossMarginCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/gross-margin/GrossMarginCalculator'
    ).then((mod) => ({
      default: mod.GrossMarginCalculator,
    })),
  ),
  GrossRentMultiplierCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/gross-rent-multiplier/GrossRentMultiplierCalculator'
    ).then((mod) => ({
      default: mod.GrossRentMultiplierCalculator,
    })),
  ),
  GorlinFormulaCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/gorlin-formula/GorlinFormulaCalculator'
    ).then((mod) => ({
      default: mod.GorlinFormulaCalculator,
    })),
  ),
  GraceCalculator: lazyTool(() =>
    import('@/tools/calculators/grace/GraceCalculator').then((mod) => ({
      default: mod.GraceCalculator,
    })),
  ),
  GratuityCalculator: lazyTool(() =>
    import('@/tools/calculators/gratuity/GratuityCalculator').then((mod) => ({
      default: mod.GratuityCalculator,
    })),
  ),
  GrowingAnnuityCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/growing-annuity/GrowingAnnuityCalculator'
    ).then((mod) => ({
      default: mod.GrowingAnnuityCalculator,
    })),
  ),
  GuptaRiskCalculator: lazyTool(() =>
    import('@/tools/calculators/gupta-risk/GuptaRiskCalculator').then((mod) => ({
      default: mod.GuptaRiskCalculator,
    })),
  ),
  HematocritHemoglobinRatioCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/hematocrit-hemoglobin-ratio/HematocritHemoglobinRatioCalculator'
    ).then((mod) => ({
      default: mod.HematocritHemoglobinRatioCalculator,
    })),
  ),
  HarrisBenedictCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/harris-benedict/HarrisBenedictCalculator'
    ).then((mod) => ({
      default: mod.HarrisBenedictCalculator,
    })),
  ),
  HealthyWeightCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/healthy-weight/HealthyWeightCalculator'
    ).then((mod) => ({
      default: mod.HealthyWeightCalculator,
    })),
  ),
  HydroxychloroquineDoseCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/hydroxychloroquine-dose/HydroxychloroquineDoseCalculator'
    ).then((mod) => ({
      default: mod.HydroxychloroquineDoseCalculator,
    })),
  ),
  IllinoisOvertimeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/illinois-overtime/IllinoisOvertimeCalculator'
    ).then((mod) => ({
      default: mod.IllinoisOvertimeCalculator,
    })),
  ),
  ImmediateAnnuityCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/immediate-annuity/ImmediateAnnuityCalculator'
    ).then((mod) => ({
      default: mod.ImmediateAnnuityCalculator,
    })),
  ),
  IifymCalculator: lazyTool(() =>
    import('@/tools/calculators/iifym/IifymCalculator').then((mod) => ({
      default: mod.IifymCalculator,
    })),
  ),
  InfantTylenolDosageCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/infant-tylenol-dosage/InfantTylenolDosageCalculator'
    ).then((mod) => ({
      default: mod.InfantTylenolDosageCalculator,
    })),
  ),
  InrCalculator: lazyTool(() =>
    import('@/tools/calculators/inr/InrCalculator').then((mod) => ({
      default: mod.InrCalculator,
    })),
  ),
  InsulationCalculator: lazyTool(() =>
    import('@/tools/calculators/insulation/InsulationCalculator').then(
      (mod) => ({
        default: mod.InsulationCalculator,
      }),
    ),
  ),
  InsulinDosageCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/insulin-dosage/InsulinDosageCalculator'
    ).then((mod) => ({
      default: mod.InsulinDosageCalculator,
    })),
  ),
  InterestRateParityCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/interest-rate-parity/InterestRateParityCalculator'
    ).then((mod) => ({
      default: mod.InterestRateParityCalculator,
    })),
  ),
  IronDeficiencyCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/iron-deficiency/IronDeficiencyCalculator'
    ).then((mod) => ({
      default: mod.IronDeficiencyCalculator,
    })),
  ),
  IsotretinoinDoseCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/isotretinoin-dose/IsotretinoinDoseCalculator'
    ).then((mod) => ({
      default: mod.IsotretinoinDoseCalculator,
    })),
  ),
  IvigDoseCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/ivig-dose/IvigDoseCalculator'
    ).then((mod) => ({
      default: mod.IvigDoseCalculator,
    })),
  ),
  KFactorCalculator: lazyTool(() =>
    import('@/tools/calculators/k-factor/KFactorCalculator').then((mod) => ({
      default: mod.KFactorCalculator,
    })),
  ),
  KarvonenFormulaCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/karvonen-formula/KarvonenFormulaCalculator'
    ).then((mod) => ({
      default: mod.KarvonenFormulaCalculator,
    })),
  ),
  KatchMcardleCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/katch-mcardle/KatchMcardleCalculator'
    ).then((mod) => ({
      default: mod.KatchMcardleCalculator,
    })),
  ),
  KtvDaugirdasCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/ktv-daugirdas/KtvDaugirdasCalculator'
    ).then((mod) => ({
      default: mod.KtvDaugirdasCalculator,
    })),
  ),
  KidneyStonePcnlCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/kidney-stone-pcnl/KidneyStonePcnlCalculator'
    ).then((mod) => ({
      default: mod.KidneyStonePcnlCalculator,
    })),
  ),
  KetoCalculator: lazyTool(() =>
    import('@/tools/calculators/keto/KetoCalculator').then((mod) => ({
      default: mod.KetoCalculator,
    })),
  ),
  KidneyFailureRiskCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/kidney-failure-risk/KidneyFailureRiskCalculator'
    ).then((mod) => ({
      default: mod.KidneyFailureRiskCalculator,
    })),
  ),
  LidocaineDoseCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/lidocaine-dose/LidocaineDoseCalculator'
    ).then((mod) => ({
      default: mod.LidocaineDoseCalculator,
    })),
  ),
  LilleScoreCalculator: lazyTool(() =>
    import('@/tools/calculators/lille/LilleCalculator').then((mod) => ({
      default: mod.LilleScoreCalculator,
    })),
  ),
  LoanCalculator: lazyTool(() =>
    import('@/tools/calculators/loan/LoanCalculator').then((mod) => ({
      default: mod.LoanCalculator,
    })),
  ),
  LoanInterestCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/loan-interest/LoanInterestCalculator'
    ).then((mod) => ({
      default: mod.LoanInterestCalculator,
    })),
  ),
  LocalAnestheticCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/local-anesthetic/LocalAnestheticCalculator'
    ).then((mod) => ({
      default: mod.LocalAnestheticCalculator,
    })),
  ),
  LotteryAnnuityCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/lottery-annuity/LotteryAnnuityCalculator'
    ).then((mod) => ({
      default: mod.LotteryAnnuityCalculator,
    })),
  ),
  LotteryTaxCalculator: lazyTool(() =>
    import('@/tools/calculators/lottery-tax/LotteryTaxCalculator').then((mod) => ({
      default: mod.LotteryTaxCalculator,
    })),
  ),
  LoveCalculator: lazyTool(() =>
    import('@/tools/calculators/love/LoveCalculator').then((mod) => ({
      default: mod.LoveCalculator,
    })),
  ),
  LvCalculator: lazyTool(() =>
    import('@/tools/calculators/lv/LvCalculator').then((mod) => ({
      default: mod.LvCalculator,
    })),
  ),
  MacroCalculator: lazyTool(() =>
    import('@/tools/calculators/macro/MacroCalculator').then((mod) => ({
      default: mod.MacroCalculator,
    })),
  ),
  McgToIuConverter: lazyTool(() =>
    import('@/tools/calculators/mcg-to-iu/McgToIuConverter').then((mod) => ({
      default: mod.McgToIuConverter,
    })),
  ),
  Medicine3TimesADayCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/medicine-3-times-a-day/Medicine3TimesADayCalculator'
    ).then((mod) => ({
      default: mod.Medicine3TimesADayCalculator,
    })),
  ),
  MentzerIndexCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/mentzer-index/MentzerIndexCalculator'
    ).then((mod) => ({
      default: mod.MentzerIndexCalculator,
    })),
  ),
  MicronutrientCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/micronutrient/MicronutrientCalculator'
    ).then((mod) => ({
      default: mod.MicronutrientCalculator,
    })),
  ),
  MipiCalculator: lazyTool(() =>
    import('@/tools/calculators/mipi/MipiCalculator').then((mod) => ({
      default: mod.MipiCalculator,
    })),
  ),
  MmeCalculator: lazyTool(() =>
    import('@/tools/calculators/mme/MmeCalculator').then((mod) => ({
      default: mod.MmeCalculator,
    })),
  ),
  MmollToMgdlCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/mmoll-to-mgdl/MmollToMgdlCalculator'
    ).then((mod) => ({
      default: mod.MmollToMgdlCalculator,
    })),
  ),
  NetCarbsCalculator: lazyTool(() =>
    import('@/tools/calculators/net-carbs/NetCarbsCalculator').then((mod) => ({
      default: mod.NetCarbsCalculator,
    })),
  ),
  OpioidConversionCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/opioid-conversion/OpioidConversionCalculator'
    ).then((mod) => ({
      default: mod.OpioidConversionCalculator,
    })),
  ),
  OxygenationIndexCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/oxygenation-index/OxygenationIndexCalculator'
    ).then((mod) => ({
      default: mod.OxygenationIndexCalculator,
    })),
  ),
  ParklandFormulaCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/parkland-formula/ParklandFormulaCalculator'
    ).then((mod) => ({
      default: mod.ParklandFormulaCalculator,
    })),
  ),
  PeptideCalculator: lazyTool(() =>
    import('@/tools/calculators/peptide/PeptideCalculator').then((mod) => ({
      default: mod.PeptideCalculator,
    })),
  ),
  PrescriptionRefillCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/prescription-refill/PrescriptionRefillCalculator'
    ).then((mod) => ({
      default: mod.PrescriptionRefillCalculator,
    })),
  ),
  ProstateVolumeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/prostate-volume/ProstateVolumeCalculator'
    ).then((mod) => ({
      default: mod.ProstateVolumeCalculator,
    })),
  ),
  PsaDensityCalculator: lazyTool(() =>
    import('@/tools/calculators/psa-density/PsaDensityCalculator').then(
      (mod) => ({
        default: mod.PsaDensityCalculator,
      }),
    ),
  ),
  PsaDoublingTimeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/psa-doubling-time/PsaDoublingTimeCalculator'
    ).then((mod) => ({
      default: mod.PsaDoublingTimeCalculator,
    })),
  ),
  ProteinCalculator: lazyTool(() =>
    import('@/tools/calculators/protein/ProteinCalculator').then((mod) => ({
      default: mod.ProteinCalculator,
    })),
  ),
  ProteinCreatinineRatioCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/protein-creatinine-ratio/ProteinCreatinineRatioCalculator'
    ).then((mod) => ({
      default: mod.ProteinCreatinineRatioCalculator,
    })),
  ),
  QuarantineActivityCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/quarantine-activity/QuarantineActivityCalculator'
    ).then((mod) => ({
      default: mod.QuarantineActivityCalculator,
    })),
  ),
  QuizFfmiCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/quiz-ffmi/QuizFfmiCalculator'
    ).then((mod) => ({
      default: mod.QuizFfmiCalculator,
    })),
  ),
  QuizHarrisBenedictCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/quiz-harris-benedict/QuizHarrisBenedictCalculator'
    ).then((mod) => ({
      default: mod.QuizHarrisBenedictCalculator,
    })),
  ),
  QuizProteinCreatinineRatioCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/quiz-protein-creatinine-ratio/QuizProteinCreatinineRatioCalculator'
    ).then((mod) => ({
      default: mod.QuizProteinCreatinineRatioCalculator,
    })),
  ),
  RmrCalculator: lazyTool(() =>
    import('@/tools/calculators/rmr/RmrCalculator').then((mod) => ({
      default: mod.RmrCalculator,
    })),
  ),
  SodiumChangeHypertriglyceridemiaCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/sodium-change-hypertriglyceridemia/SodiumChangeHypertriglyceridemiaCalculator'
    ).then((mod) => ({
      default: mod.SodiumChangeHypertriglyceridemiaCalculator,
    })),
  ),
  SodiumCorrectionCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/sodium-correction/SodiumCorrectionCalculator'
    ).then((mod) => ({
      default: mod.SodiumCorrectionCalculator,
    })),
  ),
  SodiumDeficitCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/sodium-deficit/SodiumDeficitCalculator'
    ).then((mod) => ({
      default: mod.SodiumDeficitCalculator,
    })),
  ),
  SodiumCorrectionRateCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/sodium-correction-rate/SodiumCorrectionRateCalculator'
    ).then((mod) => ({
      default: mod.SodiumCorrectionRateCalculator,
    })),
  ),
  SodiumInSaltCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/sodium-in-salt/SodiumInSaltCalculator'
    ).then((mod) => ({
      default: mod.SodiumInSaltCalculator,
    })),
  ),
  SteroidConversionCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/steroid-conversion/SteroidConversionCalculator'
    ).then((mod) => ({
      default: mod.SteroidConversionCalculator,
    })),
  ),
  StillbirthRiskCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/stillbirth-risk/Calculator'
    ).then((mod) => ({
      default: mod.StillbirthRiskCalculator,
    })),
  ),
  StrokeVolumeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/stroke-volume/StrokeVolumeCalculator'
    ).then((mod) => ({
      default: mod.StrokeVolumeCalculator,
    })),
  ),
  TdeeCalculator: lazyTool(() =>
    import('@/tools/calculators/tdee/TdeeCalculator').then((mod) => ({
      default: mod.TdeeCalculator,
    })),
  ),
  TimiStemiCalculator: lazyTool(() =>
    import('@/tools/calculators/timi-stemi/TimiStemiCalculator').then((mod) => ({
      default: mod.TimiStemiCalculator,
    })),
  ),
  TimiUanstemiCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/timi-uanstemi/TimiUanstemiCalculator'
    ).then((mod) => ({
      default: mod.TimiUanstemiCalculator,
    })),
  ),
  TpaStrokeCalculator: lazyTool(() =>
    import('@/tools/calculators/tpa-stroke/TpaStrokeCalculator').then((mod) => ({
      default: mod.TpaStrokeCalculator,
    })),
  ),
  TylenolOverdoseCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/tylenol-overdose/TylenolOverdoseCalculator'
    ).then((mod) => ({
      default: mod.TylenolOverdoseCalculator,
    })),
  ),
  VitaminACalculator: lazyTool(() =>
    import('@/tools/calculators/vitamin-a/VitaminACalculator').then((mod) => ({
      default: mod.VitaminACalculator,
    })),
  ),
  VitaminCalculator: lazyTool(() =>
    import('@/tools/calculators/vitamin/VitaminCalculator').then((mod) => ({
      default: mod.VitaminCalculator,
    })),
  ),
  VitaminDCalculator: lazyTool(() =>
    import('@/tools/calculators/vitamin-d/VitaminDCalculator').then((mod) => ({
      default: mod.VitaminDCalculator,
    })),
  ),
  WeightWatcherPointsCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/weight-watcher-points/WeightWatcherPointsCalculator'
    ).then((mod) => ({
      default: mod.WeightWatcherPointsCalculator,
    })),
  ),
  WeightWatchersPointsCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/weight-watchers-points/WeightWatchersPointsCalculator'
    ).then((mod) => ({
      default: mod.WeightWatchersPointsCalculator,
    })),
  ),
  WarfarinDosingCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/warfarin-dosing/WarfarinDosingCalculator'
    ).then((mod) => ({
      default: mod.WarfarinDosingCalculator,
    })),
  ),
  WellsPeCalculator: lazyTool(() =>
    import('@/tools/calculators/wells-pe/WellsPeCalculator').then((mod) => ({
      default: mod.WellsPeCalculator,
    })),
  ),
  MarginAndMarkupCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/margin-and-markup/MarginAndMarkupCalculator'
    ).then((mod) => ({
      default: mod.MarginAndMarkupCalculator,
    })),
  ),
  MarginAndSalesTaxCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/margin-and-sales-tax/MarginAndSalesTaxCalculator'
    ).then((mod) => ({
      default: mod.MarginAndSalesTaxCalculator,
    })),
  ),
  MarginAndVatCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/margin-and-vat/MarginAndVatCalculator'
    ).then((mod) => ({
      default: mod.MarginAndVatCalculator,
    })),
  ),
  MarginCallCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/margin-call/MarginCallCalculator'
    ).then((mod) => ({
      default: mod.MarginCallCalculator,
    })),
  ),
  MarginOfSafetyCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/margin-of-safety/MarginOfSafetyCalculator'
    ).then((mod) => ({
      default: mod.MarginOfSafetyCalculator,
    })),
  ),
  MarginWithDiscountCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/margin-with-discount/MarginWithDiscountCalculator'
    ).then((mod) => ({
      default: mod.MarginWithDiscountCalculator,
    })),
  ),
  MaintainPregnancyWeightCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/maintain-pregnancy-weight/MaintainPregnancyWeightCalculator'
    ).then((mod) => ({
      default: mod.MaintainPregnancyWeightCalculator,
    })),
  ),
  McaCalculator: lazyTool(() =>
    import('@/tools/calculators/mca/McaCalculator').then((mod) => ({
      default: mod.McaCalculator,
    })),
  ),
  MeanAirwayPressureCalculator: lazyTool(() =>
    import('@/tools/calculators/mean-airway-pressure/MeanAirwayPressureCalculator').then((mod) => ({
      default: mod.MeanAirwayPressureCalculator,
    })),
  ),
  MelatoninDosageCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/melatonin-dosage/MelatoninDosageCalculator'
    ).then((mod) => ({
      default: mod.MelatoninDosageCalculator,
    })),
  ),
  MealCalorieCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/meal-calorie/MealCalorieCalculator'
    ).then((mod) => ({
      default: mod.MealCalorieCalculator,
    })),
  ),
  MaintenanceCalorieCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/maintenance-calorie/MaintenanceCalorieCalculator'
    ).then((mod) => ({
      default: mod.MaintenanceCalorieCalculator,
    })),
  ),
  MapCalculator: lazyTool(() =>
    import('@/tools/calculators/map-mean-arterial-pressure/MapCalculator').then(
      (mod) => ({
        default: mod.MapCalculator,
      }),
    ),
  ),
  MeanSacDiameterCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/mean-sac-diameter/MeanSacDiameterCalculator'
    ).then((mod) => ({
      default: mod.MeanSacDiameterCalculator,
    })),
  ),
  MarkdownCalculator: lazyTool(() =>
    import('@/tools/calculators/markdown/MarkdownCalculator').then((mod) => ({
      default: mod.MarkdownCalculator,
    })),
  ),
  MarkupCalculator: lazyTool(() =>
    import('@/tools/calculators/markup/MarkupCalculator').then((mod) => ({
      default: mod.MarkupCalculator,
    })),
  ),
  ModifiedAdjustedGrossIncomeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/modified-adjusted-gross-income/ModifiedAdjustedGrossIncomeCalculator'
    ).then((mod) => ({
      default: mod.ModifiedAdjustedGrossIncomeCalculator,
    })),
  ),
  MarriageTaxCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/marriage-tax/MarriageTaxCalculator'
    ).then((mod) => ({
      default: mod.MarriageTaxCalculator,
    })),
  ),
  MileageCalculator: lazyTool(() =>
    import('@/tools/calculators/mileage/MileageCalculator').then((mod) => ({
      default: mod.MileageCalculator,
    })),
  ),
  MileageReimbursementCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/mileage-reimbursement/MileageReimbursementCalculator'
    ).then((mod) => ({
      default: mod.MileageReimbursementCalculator,
    })),
  ),
  NetDebtCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/net-debt/NetDebtCalculator'
    ).then((mod) => ({
      default: mod.NetDebtCalculator,
    })),
  ),
  NetEffectiveRentCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/net-effective-rent/NetEffectiveRentCalculator'
    ).then((mod) => ({
      default: mod.NetEffectiveRentCalculator,
    })),
  ),
  IncomeTaxCalculator: lazyTool(() =>
    import('@/tools/calculators/income-tax/IncomeTaxCalculator').then((mod) => ({
      default: mod.IncomeTaxCalculator,
    })),
  ),
  TakeHomePayUkCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/take-home-pay-uk/TakeHomePayUkCalculator'
    ).then((mod) => ({
      default: mod.TakeHomePayUkCalculator,
    })),
  ),
  TaxBracketCalculator: lazyTool(() =>
    import('@/tools/calculators/tax-bracket/TaxBracketCalculator').then((mod) => ({
      default: mod.TaxBracketCalculator,
    })),
  ),
  AdjustedGrossIncomeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/adjusted-gross-income/AdjustedGrossIncomeCalculator'
    ).then((mod) => ({
      default: mod.AdjustedGrossIncomeCalculator,
    })),
  ),
  IncomeTaxCalculatorPakistan: lazyTool(() =>
    import(
      '@/tools/calculators/pakistan-income-tax/PakistanIncomeTaxCalculator'
    ).then((mod) => ({
      default: mod.PakistanIncomeTaxCalculator,
    })),
  ),
  IncomeTaxCalculatorPhilippines: lazyTool(() =>
    import(
      '@/tools/calculators/philippines-income-tax/PhilippinesIncomeTaxCalculator'
    ).then((mod) => ({
      default: mod.PhilippinesIncomeTaxCalculator,
    })),
  ),
  AlabamaTaxCalculator: lazyTool(() =>
    import('@/tools/calculators/alabama-tax/AlabamaTaxCalculator').then(
      (mod) => ({
        default: mod.AlabamaTaxCalculator,
      }),
    ),
  ),
  CaliforniaTaxCalculator: lazyTool(() =>
    import('@/tools/calculators/california-tax/CaliforniaTaxCalculator').then(
      (mod) => ({
        default: mod.CaliforniaTaxCalculator,
      }),
    ),
  ),
  IllinoisTaxCalculator: lazyTool(() =>
    import('@/tools/calculators/illinois-tax/IllinoisTaxCalculator').then(
      (mod) => ({
        default: mod.IllinoisTaxCalculator,
      }),
    ),
  ),
  StateTaxCalculator: lazyTool(() =>
    import('@/tools/calculators/state-tax/StateTaxCalculator').then((mod) => ({
      default: mod.StateTaxCalculator,
    })),
  ),
  TexasTaxCalculator: lazyTool(() =>
    import('@/tools/calculators/texas-tax/TexasTaxCalculator').then(
      (mod) => ({
        default: mod.TexasTaxCalculator,
      }),
    ),
  ),
  CaliforniaSalesTaxCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/california-sales-tax/CaliforniaSalesTaxCalculator'
    ).then((mod) => ({
      default: mod.CaliforniaSalesTaxCalculator,
    })),
  ),
  CanadaGstQstCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/canada-gst-qst/CanadaGstQstCalculator'
    ).then((mod) => ({
      default: mod.CanadaGstQstCalculator,
    })),
  ),
  FloridaSalesTaxCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/florida-sales-tax/FloridaSalesTaxCalculator'
    ).then((mod) => ({
      default: mod.FloridaSalesTaxCalculator,
    })),
  ),
  NewJerseySalesTaxCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/new-jersey-sales-tax/NewJerseySalesTaxCalculator'
    ).then((mod) => ({
      default: mod.NewJerseySalesTaxCalculator,
    })),
  ),
  OhioSalesTaxCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/ohio-sales-tax/OhioSalesTaxCalculator'
    ).then((mod) => ({
      default: mod.OhioSalesTaxCalculator,
    })),
  ),
  SalesTaxCalculator: lazyTool(() =>
    import('@/tools/calculators/sales-tax/SalesTaxCalculator').then((mod) => ({
      default: mod.SalesTaxCalculator,
    })),
  ),
  GrossToNetCalculator: lazyTool(() =>
    import('@/tools/calculators/gross-to-net/GrossToNetCalculator').then(
      (mod) => ({
        default: mod.GrossToNetCalculator,
      }),
    ),
  ),
  NetToGrossCalculator: lazyTool(() =>
    import('@/tools/calculators/net-to-gross/NetToGrossCalculator').then(
      (mod) => ({
        default: mod.NetToGrossCalculator,
      }),
    ),
  ),
  GstCalculator: lazyTool(() =>
    import('@/tools/calculators/gst/GstCalculator').then((mod) => ({
      default: mod.GstCalculator,
    })),
  ),
  NewYorkTaxCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/new-york-tax/NewYorkTaxCalculator'
    ).then((mod) => ({
      default: mod.NewYorkTaxCalculator,
    })),
  ),
  NewYorkOvertimeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/new-york-overtime/NewYorkOvertimeCalculator'
    ).then((mod) => ({
      default: mod.NewYorkOvertimeCalculator,
    })),
  ),
  OperatingMarginCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/operating-margin/OperatingMarginCalculator'
    ).then((mod) => ({
      default: mod.OperatingMarginCalculator,
    })),
  ),
  NetProfitMarginCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/net-profit-margin/NetProfitMarginCalculator'
    ).then((mod) => ({
      default: mod.NetProfitMarginCalculator,
    })),
  ),
  ReturnOnSalesCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/return-on-sales/ReturnOnSalesCalculator'
    ).then((mod) => ({
      default: mod.ReturnOnSalesCalculator,
    })),
  ),
  OvertimeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/overtime/OvertimeCalculator'
    ).then((mod) => ({
      default: mod.OvertimeCalculator,
    })),
  ),

  OvertimePaycheckCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/overtime-paycheck/OvertimePaycheckCalculator'
    ).then((mod) => ({
      default: mod.OvertimePaycheckCalculator,
    })),
  ),
  PresentValueOfAnnuityCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/present-value-of-annuity/PresentValueOfAnnuityCalculator'
    ).then((mod) => ({
      default: mod.PresentValueOfAnnuityCalculator,
    })),
  ),
  RentIncreaseCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/rent-increase/RentIncreaseCalculator'
    ).then((mod) => ({
      default: mod.RentIncreaseCalculator,
    })),
  ),
  RentOrBuyCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/rent-or-buy/RentOrBuyCalculator'
    ).then((mod) => ({
      default: mod.RentOrBuyCalculator,
    })),
  ),
  RmdCalculator: lazyTool(() =>
    import('@/tools/calculators/rmd/RmdCalculator').then((mod) => ({
      default: mod.RmdCalculator,
    })),
  ),
  RrefCalculator: lazyTool(() =>
    import('@/tools/calculators/rref/RrefCalculator').then((mod) => ({
      default: mod.RrefCalculator,
    })),
  ),
  RsbiCalculator: lazyTool(() =>
    import('@/tools/calculators/rsbi/RsbiCalculator').then((mod) => ({
      default: mod.RsbiCalculator,
    })),
  ),
  ArmMortgageCalculator: lazyTool(() =>
    import('@/tools/calculators/arm-mortgage/ArmMortgageCalculator').then((mod) => ({
      default: mod.ArmMortgageCalculator,
    })),
  ),
  HundredDayCalculator: lazyTool(() =>
    import('@/tools/calculators/hundred-day/HundredDayCalculator').then((mod) => ({
      default: mod.HundredDayCalculator,
    })),
  ),
  SalaryWithOvertimeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/salary-with-overtime/SalaryWithOvertimeCalculator'
    ).then((mod) => ({
      default: mod.SalaryWithOvertimeCalculator,
    })),
  ),
  TaxEquivalentYieldCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/tax-equivalent-yield/TaxEquivalentYieldCalculator'
    ).then((mod) => ({
      default: mod.TaxEquivalentYieldCalculator,
    })),
  ),
  TaylorRuleCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/taylor-rule/TaylorRuleCalculator'
    ).then((mod) => ({
      default: mod.TaylorRuleCalculator,
    })),
  ),
  TrumpTariffCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/trump-tariff/TrumpTariffCalculator'
    ).then((mod) => ({
      default: mod.TrumpTariffCalculator,
    })),
  ),
  VelocityOfMoneyCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/velocity-of-money/VelocityOfMoneyCalculator'
    ).then((mod) => ({
      default: mod.VelocityOfMoneyCalculator,
    })),
  ),
  TdsInterestCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/tds-interest/TdsInterestCalculator'
    ).then((mod) => ({
      default: mod.TdsInterestCalculator,
    })),
  ),
  TexasOvertimeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/texas-overtime/TexasOvertimeCalculator'
    ).then((mod) => ({
      default: mod.TexasOvertimeCalculator,
    })),
  ),
  TimesInterestEarnedCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/times-interest-earned/TimesInterestEarnedCalculator'
    ).then((mod) => ({
      default: mod.TimesInterestEarnedCalculator,
    })),
  ),
  TwelveVoltWireCalculator: lazyTool(() =>
    import('@/tools/calculators/twelve-volt-wire/TwelveVoltWireCalculator').then((mod) => ({
      default: mod.TwelveVoltWireCalculator,
    })),
  ),
  VariableAnnuityCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/variable-annuity/VariableAnnuityCalculator'
    ).then((mod) => ({
      default: mod.VariableAnnuityCalculator,
    })),
  ),
  ZeroToSixtyCalculator: lazyTool(() =>
    import('@/tools/calculators/zero-to-sixty/ZeroToSixtyCalculator').then((mod) => ({
      default: mod.ZeroToSixtyCalculator,
    })),
  ),
  TwelveHourShiftPayCalculator: lazyTool(() =>
    import('@/tools/calculators/twelve-hour-shift-pay/TwelveHourShiftPayCalculator').then((mod) => ({
      default: mod.TwelveHourShiftPayCalculator,
    })),
  ),
  ThreeXRentCalculator: lazyTool(() =>
    import('@/tools/calculators/three-x-rent/ThreeXRentCalculator').then((mod) => ({
      default: mod.ThreeXRentCalculator,
    })),
  ),
  ThreeDPrinterBuyVsOutsourceCalculator: lazyTool(() =>
    import('@/tools/calculators/three-d-printer-buy-vs-outsource/ThreeDPrinterBuyVsOutsourceCalculator').then((mod) => ({
      default: mod.ThreeDPrinterBuyVsOutsourceCalculator,
    })),
  ),
  ARDaysCalculator: lazyTool(() =>
    import('@/tools/calculators/ar-days/ARDaysCalculator').then((mod) => ({
      default: mod.ARDaysCalculator,
    })),
  ),
  ArvCalculator: lazyTool(() =>
    import('@/tools/calculators/arv/ArvCalculator').then((mod) => ({
      default: mod.ArvCalculator,
    })),
  ),
  FourZeroThreeBCalculator: lazyTool(() =>
    import('@/tools/calculators/four-zero-three-b/FourZeroThreeBCalculator').then((mod) => ({
      default: mod.FourZeroThreeBCalculator,
    })),
  ),
  ADRCalculator: lazyTool(() =>
    import('@/tools/calculators/adr/ADRCalculator').then((mod) => ({
      default: mod.ADRCalculator,
    })),
  ),
  AFFOCalculator: lazyTool(() =>
    import('@/tools/calculators/affo/AFFOCalculator').then((mod) => ({
      default: mod.AFFOCalculator,
    })),
  ),
  FiveTwentyNineCalculator: lazyTool(() =>
    import('@/tools/calculators/five-twenty-nine/FiveTwentyNineCalculator').then((mod) => ({
      default: mod.FiveTwentyNineCalculator,
    })),
  ),
  SeventyTwentyTenCalculator: lazyTool(() =>
    import('@/tools/calculators/seventy-twenty-ten-rule/SeventyTwentyTenCalculator').then((mod) => ({
      default: mod.SeventyTwentyTenCalculator,
    })),
  ),
  FourZeroOneKCalculator: lazyTool(() =>
    import('@/tools/calculators/four-zero-one-k/FourZeroOneKCalculator').then((mod) => ({
      default: mod.FourZeroOneKCalculator,
    })),
  ),
  AmoxicillinPediatricDosageCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/amoxicillin-pediatric-dosage/AmoxicillinPediatricDosageCalculator'
    ).then((mod) => ({
      default: mod.AmoxicillinPediatricDosageCalculator,
    })),
  ),
  AmortizationCalculator: lazyTool(() =>
    import('@/tools/calculators/amortization/AmortizationCalculator').then((mod) => ({
      default: mod.AmortizationCalculator,
    })),
  ),
  AmtCalculator: lazyTool(() =>
    import('@/tools/calculators/amt/AmtCalculator').then((mod) => ({
      default: mod.AmtCalculator,
    })),
  ),
  AncAbsoluteNeutrophilCountCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/anc-absolute-neutrophil-count/AncAbsoluteNeutrophilCountCalculator'
    ).then((mod) => ({
      default: mod.AncAbsoluteNeutrophilCountCalculator,
    })),
  ),
  AncWithoutBandsCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/anc-without-bands/AncWithoutBandsCalculator'
    ).then((mod) => ({
      default: mod.AncWithoutBandsCalculator,
    })),
  ),
  AnionGapCalculator: lazyTool(() =>
    import('@/tools/calculators/anion-gap/AnionGapCalculator').then((mod) => ({
      default: mod.AnionGapCalculator,
    })),
  ),
  ArterialBloodPhCalculator: lazyTool(() =>
    import('@/tools/calculators/arterial-blood-ph/ArterialBloodPhCalculator').then((mod) => ({
      default: mod.ArterialBloodPhCalculator,
    })),
  ),
  VenousBloodPhCalculator: lazyTool(() =>
    import('@/tools/calculators/venous-blood-ph/VenousBloodPhCalculator').then((mod) => ({
      default: mod.VenousBloodPhCalculator,
    })),
  ),
  BedriddenPatientHeightCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/bedridden-patient-height/BedriddenPatientHeightCalculator'
    ).then((mod) => ({
      default: mod.BedriddenPatientHeightCalculator,
    })),
  ),
  PlasmaVolumeCalculator: lazyTool(() =>
    import('@/tools/calculators/plasma-volume/PlasmaVolumeCalculator').then((mod) => ({
      default: mod.PlasmaVolumeCalculator,
    })),
  ),
  BicarbonateDeficitCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/bicarbonate-deficit/BicarbonateDeficitCalculator'
    ).then((mod) => ({
      default: mod.BicarbonateDeficitCalculator,
    })),
  ),
  AcidBaseCalculator: lazyTool(() =>
    import('@/tools/calculators/acid-base/AcidBaseCalculator').then((mod) => ({
      default: mod.AcidBaseCalculator,
    })),
  ),
  AltmanZScoreCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/altman-z-score/AltmanZScoreCalculator'
    ).then((mod) => ({
      default: mod.AltmanZScoreCalculator,
    })),
  ),
  AcreageCalculator: lazyTool(() =>
    import('@/tools/calculators/acreage/AcreageCalculator').then((mod) => ({
      default: mod.AcreageCalculator,
    })),
  ),
  AcresPerHourCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/acres-per-hour/AcresPerHourCalculator'
    ).then((mod) => ({
      default: mod.AcresPerHourCalculator,
    })),
  ),
  AlleleFrequencyCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/allele-frequency/AlleleFrequencyCalculator'
    ).then((mod) => ({
      default: mod.AlleleFrequencyCalculator,
    })),
  ),
  AnimalMortalityRateCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/animal-mortality-rate/AnimalMortalityRateCalculator'
    ).then((mod) => ({
      default: mod.AnimalMortalityRateCalculator,
    })),
  ),
  AnnealingTemperatureCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/annealing-temperature/AnnealingTemperatureCalculator'
    ).then((mod) => ({
      default: mod.AnnealingTemperatureCalculator,
    })),
  ),
  BacteriaGrowthCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/bacteria-growth/BacteriaGrowthCalculator'
    ).then((mod) => ({
      default: mod.BacteriaGrowthCalculator,
    })),
  ),
  BasalAreaCalculator: lazyTool(() =>
    import('@/tools/calculators/basal-area/BasalAreaCalculator').then((mod) => ({
      default: mod.BasalAreaCalculator,
    })),
  ),
  BenadrylDosageCatsCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/benadryl-dosage-cats/BenadrylDosageCatsCalculator'
    ).then((mod) => ({
      default: mod.BenadrylDosageCatsCalculator,
    })),
  ),
  BenadrylDosageDogsCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/benadryl-dosage-dogs/BenadrylDosageDogsCalculator'
    ).then((mod) => ({
      default: mod.BenadrylDosageDogsCalculator,
    })),
  ),
  BirdAgeCalculator: lazyTool(() =>
    import('@/tools/calculators/bird-age/BirdAgeCalculator').then((mod) => ({
      default: mod.BirdAgeCalculator,
    })),
  ),
  BulbSpacingCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/bulb-spacing/BulbSpacingCalculator'
    ).then((mod) => ({
      default: mod.BulbSpacingCalculator,
    })),
  ),
  CatAgeCalculator: lazyTool(() =>
    import('@/tools/calculators/cat-age/CatAgeCalculator').then((mod) => ({
      default: mod.CatAgeCalculator,
    })),
  ),
  CatBmiCalculator: lazyTool(() =>
    import('@/tools/calculators/cat-bmi/CatBmiCalculator').then((mod) => ({
      default: mod.CatBmiCalculator,
    })),
  ),
  CatCalorieCalculator: lazyTool(() =>
    import('@/tools/calculators/cat-calorie/CatCalorieCalculator').then(
      (mod) => ({
        default: mod.CatCalorieCalculator,
      }),
    ),
  ),
  CatChocolateToxicityCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/cat-chocolate-toxicity/CatChocolateToxicityCalculator'
    ).then((mod) => ({
      default: mod.CatChocolateToxicityCalculator,
    })),
  ),
  CatPregnancyCalculator: lazyTool(() =>
    import('@/tools/calculators/cat-pregnancy/CatPregnancyCalculator').then(
      (mod) => ({
        default: mod.CatPregnancyCalculator,
      }),
    ),
  ),
  CatQualityOfLifeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/cat-quality-of-life/CatQualityOfLifeCalculator'
    ).then((mod) => ({
      default: mod.CatQualityOfLifeCalculator,
    })),
  ),
  CatculatorCalculator: lazyTool(() =>
    import('@/tools/calculators/catculator/CatculatorCalculator').then(
      (mod) => ({
        default: mod.CatculatorCalculator,
      }),
    ),
  ),
  CattlePerAcreCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/cattle-per-acre/CattlePerAcreCalculator'
    ).then((mod) => ({
      default: mod.CattlePerAcreCalculator,
    })),
  ),
  CellDilutionCalculator: lazyTool(() =>
    import('@/tools/calculators/cell-dilution/CellDilutionCalculator').then(
      (mod) => ({
        default: mod.CellDilutionCalculator,
      }),
    ),
  ),
  CellDoublingTimeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/cell-doubling-time/CellDoublingTimeCalculator'
    ).then((mod) => ({
      default: mod.CellDoublingTimeCalculator,
    })),
  ),
  CephalexinForCatsCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/cephalexin-for-cats/CephalexinForCatsCalculator'
    ).then((mod) => ({
      default: mod.CephalexinForCatsCalculator,
    })),
  ),
  CephalexinForDogsCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/cephalexin-for-dogs/CephalexinForDogsCalculator'
    ).then((mod) => ({
      default: mod.CephalexinForDogsCalculator,
    })),
  ),
  Co2GrowRoomCalculator: lazyTool(() =>
    import('@/tools/calculators/co2-grow-room/Co2GrowRoomCalculator').then(
      (mod) => ({
        default: mod.Co2GrowRoomCalculator,
      }),
    ),
  ),
  CompostCalculator: lazyTool(() =>
    import('@/tools/calculators/compost/CompostCalculator').then((mod) => ({
      default: mod.CompostCalculator,
    })),
  ),
  CornYieldCalculator: lazyTool(() =>
    import('@/tools/calculators/corn-yield/CornYieldCalculator').then((mod) => ({
      default: mod.CornYieldCalculator,
    })),
  ),
  CostOfOwningADogCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/cost-of-owning-a-dog/CostOfOwningADogCalculator'
    ).then((mod) => ({
      default: mod.CostOfOwningADogCalculator,
    })),
  ),
  CricketChirpThermometerCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/cricket-chirp-thermometer/CricketChirpThermometerCalculator'
    ).then((mod) => ({
      default: mod.CricketChirpThermometerCalculator,
    })),
  ),
  DailyLightIntegralCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/daily-light-integral/DailyLightIntegralCalculator'
    ).then((mod) => ({
      default: mod.DailyLightIntegralCalculator,
    })),
  ),
  DihybridCrossCalculator: lazyTool(() =>
    import('@/tools/calculators/dihybrid-cross/DihybridCrossCalculator').then(
      (mod) => ({
        default: mod.DihybridCrossCalculator,
      }),
    ),
  ),
  DnaConcentrationCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/dna-concentration/DnaConcentrationCalculator'
    ).then((mod) => ({
      default: mod.DnaConcentrationCalculator,
    })),
  ),
  DnaCopyNumberCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/dna-copy-number/DnaCopyNumberCalculator'
    ).then((mod) => ({
      default: mod.DnaCopyNumberCalculator,
    })),
  ),
  DnaToMrnaCalculator: lazyTool(() =>
    import('@/tools/calculators/dna-to-mrna/DnaToMrnaCalculator').then(
      (mod) => ({
        default: mod.DnaToMrnaCalculator,
      }),
    ),
  ),
  DogAgeCalculator: lazyTool(() =>
    import('@/tools/calculators/dog-age/DogAgeCalculator').then((mod) => ({
      default: mod.DogAgeCalculator,
    })),
  ),
  DogBmiCalculator: lazyTool(() =>
    import('@/tools/calculators/dog-bmi/DogBmiCalculator').then((mod) => ({
      default: mod.DogBmiCalculator,
    })),
  ),
  DogCalorieCalculator: lazyTool(() =>
    import('@/tools/calculators/dog-calorie/DogCalorieCalculator').then(
      (mod) => ({
        default: mod.DogCalorieCalculator,
      }),
    ),
  ),
  DogChocolateToxicityCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/dog-chocolate-toxicity/DogChocolateToxicityCalculator'
    ).then((mod) => ({
      default: mod.DogChocolateToxicityCalculator,
    })),
  ),
  DogCrateSizeCalculator: lazyTool(() =>
    import('@/tools/calculators/dog-crate-size/DogCrateSizeCalculator').then(
      (mod) => ({
        default: mod.DogCrateSizeCalculator,
      }),
    ),
  ),
  DogFoodCalculator: lazyTool(() =>
    import('@/tools/calculators/dog-food/DogFoodCalculator').then((mod) => ({
      default: mod.DogFoodCalculator,
    })),
  ),
  DogHarnessSizeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/dog-harness-size/DogHarnessSizeCalculator'
    ).then((mod) => ({
      default: mod.DogHarnessSizeCalculator,
    })),
  ),
  DogHeatCycleCalculator: lazyTool(() =>
    import('@/tools/calculators/dog-heat-cycle/DogHeatCycleCalculator').then(
      (mod) => ({
        default: mod.DogHeatCycleCalculator,
      }),
    ),
  ),
  DogLifeExpectancyCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/dog-life-expectancy/DogLifeExpectancyCalculator'
    ).then((mod) => ({
      default: mod.DogLifeExpectancyCalculator,
    })),
  ),
  DogMetacamCalculator: lazyTool(() =>
    import('@/tools/calculators/dog-metacam/DogMetacamCalculator').then(
      (mod) => ({
        default: mod.DogMetacamCalculator,
      }),
    ),
  ),
  DogOnionToxicityCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/dog-onion-toxicity/DogOnionToxicityCalculator'
    ).then((mod) => ({
      default: mod.DogOnionToxicityCalculator,
    })),
  ),
  DogPregnancyCalculator: lazyTool(() =>
    import('@/tools/calculators/dog-pregnancy/DogPregnancyCalculator').then(
      (mod) => ({
        default: mod.DogPregnancyCalculator,
      }),
    ),
  ),
  DogQualityOfLifeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/dog-quality-of-life/DogQualityOfLifeCalculator'
    ).then((mod) => ({
      default: mod.DogQualityOfLifeCalculator,
    })),
  ),
  DogRaisinToxicityCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/dog-raisin-toxicity/DogRaisinToxicityCalculator'
    ).then((mod) => ({
      default: mod.DogRaisinToxicityCalculator,
    })),
  ),
  DogSizeCalculator: lazyTool(() =>
    import('@/tools/calculators/dog-size/DogSizeCalculator').then((mod) => ({
      default: mod.DogSizeCalculator,
    })),
  ),
  DogSizeQuizCalculator: lazyTool(() =>
    import('@/tools/calculators/dog-size-quiz/DogSizeQuizCalculator').then(
      (mod) => ({
        default: mod.DogSizeQuizCalculator,
      }),
    ),
  ),
  DogWaterIntakeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/dog-water-intake/DogWaterIntakeCalculator'
    ).then((mod) => ({
      default: mod.DogWaterIntakeCalculator,
    })),
  ),
  DryMatterCalculator: lazyTool(() =>
    import('@/tools/calculators/dry-matter/DryMatterCalculator').then(
      (mod) => ({
        default: mod.DryMatterCalculator,
      }),
    ),
  ),
  FcrCalculator: lazyTool(() =>
    import('@/tools/calculators/fcr/FcrCalculator').then((mod) => ({
      default: mod.FcrCalculator,
    })),
  ),
  FertilizerCalculator: lazyTool(() =>
    import('@/tools/calculators/fertilizer/FertilizerCalculator').then(
      (mod) => ({
        default: mod.FertilizerCalculator,
      }),
    ),
  ),
  GduCalculator: lazyTool(() =>
    import('@/tools/calculators/gdu/GduCalculator').then((mod) => ({
      default: mod.GduCalculator,
    })),
  ),
  GrainBinCalculator: lazyTool(() =>
    import('@/tools/calculators/grain-bin/GrainBinCalculator').then((mod) => ({
      default: mod.GrainBinCalculator,
    })),
  ),
  GrainConversionCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/grain-conversion/GrainConversionCalculator'
    ).then((mod) => ({
      default: mod.GrainConversionCalculator,
    })),
  ),
  GuineaPigAgeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/guinea-pig-age/GuineaPigAgeCalculator'
    ).then((mod) => ({
      default: mod.GuineaPigAgeCalculator,
    })),
  ),
  GuineaPigPregnancyCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/guinea-pig-pregnancy/GuineaPigPregnancyCalculator'
    ).then((mod) => ({
      default: mod.GuineaPigPregnancyCalculator,
    })),
  ),
  HamsterAgeCalculator: lazyTool(() =>
    import('@/tools/calculators/hamster-age/HamsterAgeCalculator').then(
      (mod) => ({
        default: mod.HamsterAgeCalculator,
      }),
    ),
  ),
  HardyWeinbergEquilibriumCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/hardy-weinberg-equilibrium/HardyWeinbergEquilibriumCalculator'
    ).then((mod) => ({
      default: mod.HardyWeinbergEquilibriumCalculator,
    })),
  ),
  HorseGestationCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/horse-gestation/HorseGestationCalculator'
    ).then((mod) => ({
      default: mod.HorseGestationCalculator,
    })),
  ),
  HorseWeightCalculator: lazyTool(() =>
    import('@/tools/calculators/horse-weight/HorseWeightCalculator').then(
      (mod) => ({
        default: mod.HorseWeightCalculator,
      }),
    ),
  ),
  HowBigWillMyCatGetCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/how-big-will-my-cat-get/HowBigWillMyCatGetCalculator'
    ).then((mod) => ({
      default: mod.HowBigWillMyCatGetCalculator,
    })),
  ),
  LigationCalculator: lazyTool(() =>
    import('@/tools/calculators/ligation/LigationCalculator').then((mod) => ({
      default: mod.LigationCalculator,
    })),
  ),
  LivestockFenceCostCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/livestock-fence-cost/LivestockFenceCostCalculator'
    ).then((mod) => ({
      default: mod.LivestockFenceCostCalculator,
    })),
  ),
  LlamaCalculator: lazyTool(() =>
    import('@/tools/calculators/llama/LlamaCalculator').then((mod) => ({
      default: mod.LlamaCalculator,
    })),
  ),
  LogReductionCalculator: lazyTool(() =>
    import('@/tools/calculators/log-reduction/LogReductionCalculator').then(
      (mod) => ({
        default: mod.LogReductionCalculator,
      }),
    ),
  ),
  CatMetacamCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/metacam-dosage-cat/CatMetacamCalculator'
    ).then((mod) => ({
      default: mod.CatMetacamCalculator,
    })),
  ),
  MlvssCalculator: lazyTool(() =>
    import('@/tools/calculators/mlvss/MlvssCalculator').then((mod) => ({
      default: mod.MlvssCalculator,
    })),
  ),
  LawnMowingCostCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/lawn-mowing-cost/LawnMowingCostCalculator'
    ).then((mod) => ({
      default: mod.LawnMowingCostCalculator,
    })),
  ),
  MutationFrequencyCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/mutation-frequency/MutationFrequencyCalculator'
    ).then((mod) => ({
      default: mod.MutationFrequencyCalculator,
    })),
  ),
  MutationRateCalculator: lazyTool(() =>
    import('@/tools/calculators/mutation-rate/MutationRateCalculator').then(
      (mod) => ({
        default: mod.MutationRateCalculator,
      }),
    ),
  ),
  Omega3ForDogsCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/omega-3-for-dogs/Omega3ForDogsCalculator'
    ).then((mod) => ({
      default: mod.Omega3ForDogsCalculator,
    })),
  ),
  PetSitterRatesCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/pet-sitter-rates/PetSitterRatesCalculator'
    ).then((mod) => ({
      default: mod.PetSitterRatesCalculator,
    })),
  ),
  PineStrawCalculator: lazyTool(() =>
    import('@/tools/calculators/pine-straw/PineStrawCalculator').then((mod) => ({
      default: mod.PineStrawCalculator,
    })),
  ),
  PlantPopulationCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/plant-population/PlantPopulationCalculator'
    ).then((mod) => ({
      default: mod.PlantPopulationCalculator,
    })),
  ),
  PlantSpacingCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/plant-spacing/PlantSpacingCalculator'
    ).then((mod) => ({
      default: mod.PlantSpacingCalculator,
    })),
  ),
  PottingSoilCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/potting-soil/PottingSoilCalculator'
    ).then((mod) => ({
      default: mod.PottingSoilCalculator,
    })),
  ),
  ProteinConcentrationCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/protein-concentration/ProteinConcentrationCalculator'
    ).then((mod) => ({
      default: mod.ProteinConcentrationCalculator,
    })),
  ),
  ProteinMolecularWeightCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/protein-molecular-weight/ProteinMolecularWeightCalculator'
    ).then((mod) => ({
      default: mod.ProteinMolecularWeightCalculator,
    })),
  ),
  PunnettSquareCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/punnett-square/PunnettSquareCalculator'
    ).then((mod) => ({
      default: mod.PunnettSquareCalculator,
    })),
  ),
  QpcrEfficiencyCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/qpcr-efficiency/QpcrEfficiencyCalculator'
    ).then((mod) => ({
      default: mod.QpcrEfficiencyCalculator,
    })),
  ),
  RabbitCageSizeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/rabbit-cage-size/RabbitCageSizeCalculator'
    ).then((mod) => ({
      default: mod.RabbitCageSizeCalculator,
    })),
  ),
  RabbitGestationCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/rabbit-gestation/RabbitGestationCalculator'
    ).then((mod) => ({
      default: mod.RabbitGestationCalculator,
    })),
  ),
  RaisedBedSoilCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/raised-bed-soil/RaisedBedSoilCalculator'
    ).then((mod) => ({
      default: mod.RaisedBedSoilCalculator,
    })),
  ),
  RatCageCalculator: lazyTool(() =>
    import('@/tools/calculators/rat-cage/RatCageCalculator').then((mod) => ({
      default: mod.RatCageCalculator,
    })),
  ),
  RawDogFoodCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/raw-dog-food/RawDogFoodCalculator'
    ).then((mod) => ({
      default: mod.RawDogFoodCalculator,
    })),
  ),
  SheepGestationCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/sheep-gestation/SheepGestationCalculator'
    ).then((mod) => ({
      default: mod.SheepGestationCalculator,
    })),
  ),
  SodCalculator: lazyTool(() =>
    import('@/tools/calculators/sod/SodCalculator').then((mod) => ({
      default: mod.SodCalculator,
    })),
  ),
  SoilCalculator: lazyTool(() =>
    import('@/tools/calculators/soil/SoilCalculator').then((mod) => ({
      default: mod.SoilCalculator,
    })),
  ),
  SwineGestationCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/swine-gestation/SwineGestationCalculator'
    ).then((mod) => ({
      default: mod.SwineGestationCalculator,
    })),
  ),
  FeetToInchesCalculator: lazyTool(() =>
    import('@/tools/calculators/feet-to-inches/FeetToInchesCalculator').then((mod) => ({
      default: mod.FeetToInchesCalculator,
    })),
  ),
  AcresToSquareMilesCalculator: lazyTool(() =>
    import('@/tools/calculators/acres-to-square-miles/AcresToSquareMilesCalculator').then((mod) => ({
      default: mod.AcresToSquareMilesCalculator,
    })),
  ),
  HeightInInchesCalculator: lazyTool(() =>
    import('@/tools/calculators/height-in-inches/HeightInInchesCalculator').then((mod) => ({
      default: mod.HeightInInchesCalculator,
    })),
  ),
  AcreToAreConversionCalculator: lazyTool(() =>
    import('@/tools/calculators/acre-to-are/AcreToAreCalculator').then((mod) => ({
      default: mod.AcreToAreConversionCalculator,
    })),
  ),
  InchesToFractionCalculator: lazyTool(() =>
    import('@/tools/calculators/inches-to-fraction/InchesToFractionCalculator').then((mod) => ({
      default: mod.InchesToFractionCalculator,
    })),
  ),
  AreaConverter: lazyTool(() =>
    import('@/tools/calculators/area-converter/AreaConverterCalculator').then((mod) => ({
      default: mod.AreaConverter,
    })),
  ),
  LengthConverter: lazyTool(() =>
    import('@/tools/calculators/length-converter/LengthConverterCalculator').then((mod) => ({
      default: mod.LengthConverter,
    })),
  ),
  AresToCentConverter: lazyTool(() =>
    import('@/tools/calculators/ares-to-cent/AresToCentCalculator').then((mod) => ({
      default: mod.AresToCentConverter,
    })),
  ),
  LightYearConversion: lazyTool(() =>
    import('@/tools/calculators/light-year-conversion/LightYearConversionCalculator').then(
      (mod) => ({
        default: mod.LightYearConversion,
      })
    )
  ),
  AresToHectaresConverter: lazyTool(() =>
    import('@/tools/calculators/ares-to-hectares/AresToHectaresCalculator').then((mod) => ({
      default: mod.AresToHectaresConverter,
    })),
  ),
  MeshToMicronConverter: lazyTool(() =>
    import('@/tools/calculators/mesh-to-micron/MeshToMicronCalculator').then((mod) => ({
      default: mod.MeshToMicronConverter,
    })),
  ),
  AstronomicalUnitCalculator: lazyTool(() =>
    import('@/tools/calculators/astronomical-unit/AstronomicalUnitCalculator').then((mod) => ({
      default: mod.AstronomicalUnitCalculator,
    })),
  ),
  PixelsToInchesConverter: lazyTool(() =>
    import('@/tools/calculators/pixels-to-inches/PixelsToInchesConverter').then((mod) => ({
      default: mod.PixelsToInchesConverter,
    })),
  ),
  DecimeterToMeterConverter: lazyTool(() =>
    import('@/tools/calculators/decimeter-to-meter/DecimeterToMeterConverter').then((mod) => ({
      default: mod.DecimeterToMeterConverter,
    })),
  ),
  DeferredPaymentLoanCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/deferred-payment-loan/DeferredPaymentLoanCalculator'
    ).then((mod) => ({
      default: mod.DeferredPaymentLoanCalculator,
    })),
  ),
  SquareKilometersToAcresConverter: lazyTool(() =>
    import(
      '@/tools/calculators/square-kilometers-to-acres/SquareKilometersToAcresConverter'
    ).then((mod) => ({
      default: mod.SquareKilometersToAcresConverter,
    })),
  ),
  FeetAndInchesCalculator: lazyTool(() =>
    import('@/tools/calculators/feet-and-inches/FeetAndInchesCalculator').then((mod) => ({
      default: mod.FeetAndInchesCalculator,
    })),
  ),
  YardsToAcresCalculator: lazyTool(() =>
    import('@/tools/calculators/yards-to-acres/YardsToAcresCalculator').then((mod) => ({
      default: mod.YardsToAcresCalculator,
    })),
  ),
  CcfToGallonsConversion: lazyTool(() =>
    import('@/tools/calculators/ccf-to-gallons/CcfToGallonsConversion').then((mod) => ({
      default: mod.CcfToGallonsConversion,
    })),
  ),
  LitersToCentilitersConverter: lazyTool(() =>
    import('@/tools/calculators/liters-to-centiliters/LitersToCentilitersConverter').then(
      (mod) => ({
        default: mod.LitersToCentilitersConverter,
      })
    ),
  ),
  CubicFeetCalculator: lazyTool(() =>
    import('@/tools/calculators/cubic-feet/CubicFeetCalculator').then((mod) => ({
      default: mod.CubicFeetCalculator,
    })),
  ),
  McgToMgConverter: lazyTool(() =>
    import('@/tools/calculators/mcg-to-mg/McgToMgConverter').then((mod) => ({
      default: mod.McgToMgConverter,
    })),
  ),
  CubicMeterCalculator: lazyTool(() =>
    import('@/tools/calculators/cubic-meter/CubicMeterCalculator').then((mod) => ({
      default: mod.CubicMeterCalculator,
    })),
  ),
  MgToMlCalculator: lazyTool(() =>
    import('@/tools/calculators/mg-to-ml/MgToMlCalculator').then((mod) => ({
      default: mod.MgToMlCalculator,
    })),
  ),
  CubicYardsToTonsCalculator: lazyTool(() =>
    import('@/tools/calculators/cubic-yards-to-tons/CubicYardsToTonsCalculator').then(
      (mod) => ({
        default: mod.CubicYardsToTonsCalculator,
      })
    ),
  ),
  MlToCupsConverter: lazyTool(() =>
    import('@/tools/calculators/ml-to-cups/MlToCupsConverter').then((mod) => ({
      default: mod.MlToCupsConverter,
    })),
  ),
  MlToCcConverter: lazyTool(() =>
    import('@/tools/calculators/ml-to-cc/MlToCcConverter').then((mod) => ({
      default: mod.MlToCcConverter,
    })),
  ),
  MlToKgConverter: lazyTool(() =>
    import('@/tools/calculators/ml-to-kg/MlToKgConverter').then((mod) => ({
      default: mod.MlToKgConverter,
    })),
  ),
  MlToLbsConversion: lazyTool(() =>
    import('@/tools/calculators/ml-to-lbs/MlToLbsConverter').then((mod) => ({
      default: mod.MlToLbsConversion,
    })),
  ),
  MlToOzConverter: lazyTool(() =>
    import('@/tools/calculators/ml-to-oz/MlToOzConverter').then((mod) => ({
      default: mod.MlToOzConverter,
    })),
  ),
  MlToTbspConverter: lazyTool(() =>
    import('@/tools/calculators/ml-to-tbsp/MlToTbspConverter').then((mod) => ({
      default: mod.MlToTbspConverter,
    })),
  ),
  MlToTspConverter: lazyTool(() =>
    import('@/tools/calculators/ml-to-tsp/MlToTspConverter').then((mod) => ({
      default: mod.MlToTspConverter,
    })),
  ),
  MlToUlConversion: lazyTool(() =>
    import('@/tools/calculators/ml-to-ul/MlToUlConverter').then((mod) => ({
      default: mod.MlToUlConversion,
    })),
  ),
  DecagramToGramConverter: lazyTool(() =>
    import('@/tools/calculators/decagram-to-gram/DecagramToGramConverter').then(
      (mod) => ({
        default: mod.DecagramToGramConverter,
      })
    ),
  ),
  PintToPoundCalculator: lazyTool(() =>
    import('@/tools/calculators/pint-to-pound/PintToPoundCalculator').then((mod) => ({
      default: mod.PintToPoundCalculator,
    })),
  ),
  PintsToCupsConverter: lazyTool(() =>
    import('@/tools/calculators/pints-to-cups/PintsToCupsConverter').then((mod) => ({
      default: mod.PintsToCupsConverter,
    })),
  ),
  PintsToGallonsConverter: lazyTool(() =>
    import('@/tools/calculators/pints-to-gallons/PintsToGallonsConverter').then((mod) => ({
      default: mod.PintsToGallonsConverter,
    })),
  ),
  QuartsToGallonsConverter: lazyTool(() =>
    import('@/tools/calculators/quarts-to-gallons/QuartsToGallonsConverter').then((mod) => ({
      default: mod.QuartsToGallonsConverter,
    })),
  ),
  DropsToMlConverter: lazyTool(() =>
    import('@/tools/calculators/drops-to-ml/DropsToMlConverter').then((mod) => ({
      default: mod.DropsToMlConverter,
    })),
  ),
  PoundsAndOuncesCalculator: lazyTool(() =>
    import('@/tools/calculators/pounds-and-ounces/PoundsAndOuncesCalculator').then(
      (mod) => ({
        default: mod.PoundsAndOuncesCalculator,
      })
    ),
  ),
  PoundsToGramsConverter: lazyTool(() =>
    import('@/tools/calculators/pounds-to-grams/PoundsToGramsConverter').then((mod) => ({
      default: mod.PoundsToGramsConverter,
    })),
  ),
  PoundsToLbsConverter: lazyTool(() =>
    import('@/tools/calculators/pounds-to-lbs/PoundsToLbsConverter').then((mod) => ({
      default: mod.PoundsToLbsConverter,
    })),
  ),
  PoundsToOuncesConverter: lazyTool(() =>
    import('@/tools/calculators/pounds-to-ounces/PoundsToOuncesConverter').then((mod) => ({
      default: mod.PoundsToOuncesConverter,
    })),
  ),
  PoundsToStoneConverter: lazyTool(() =>
    import('@/tools/calculators/pounds-to-stone/PoundsToStoneConverter').then((mod) => ({
      default: mod.PoundsToStoneConverter,
    })),
  ),
  OunceToKgConverter: lazyTool(() =>
    import('@/tools/calculators/ounce-to-kg/OunceToKgConverter').then((mod) => ({
      default: mod.OunceToKgConverter,
    })),
  ),
  OuncesToGramsConverter: lazyTool(() =>
    import('@/tools/calculators/ounces-to-grams/OuncesToGramsConverter').then((mod) => ({
      default: mod.OuncesToGramsConverter,
    })),
  ),
  OuncesToMillilitersConverter: lazyTool(() =>
    import('@/tools/calculators/ounces-to-milliliters/OuncesToMillilitersConverter').then(
      (mod) => ({
        default: mod.OuncesToMillilitersConverter,
      }),
    ),
  ),
  OuncesToPoundsConverter: lazyTool(() =>
    import('@/tools/calculators/ounces-to-pounds/OuncesToPoundsConverter').then((mod) => ({
      default: mod.OuncesToPoundsConverter,
    })),
  ),
  OzToCcConverter: lazyTool(() =>
    import('@/tools/calculators/oz-to-cc/OzToCcConverter').then((mod) => ({
      default: mod.OzToCcConverter,
    })),
  ),
  OzToCupsConverter: lazyTool(() =>
    import('@/tools/calculators/oz-to-cups/OzToCupsConverter').then((mod) => ({
      default: mod.OzToCupsConverter,
    })),
  ),
  GallonCalculator: lazyTool(() =>
    import('@/tools/calculators/gallon/GallonCalculator').then((mod) => ({
      default: mod.GallonCalculator,
    })),
  ),
  PricePerLiterToGallonConverter: lazyTool(() =>
    import('@/tools/calculators/price-per-liter-to-gallon/PricePerLiterToGallonConverter').then(
      (mod) => ({
        default: mod.PricePerLiterToGallonConverter,
      }),
    ),
  ),
  QuartsToPoundsConverter: lazyTool(() =>
    import('@/tools/calculators/quarts-to-pounds/QuartsToPoundsCalculator').then((mod) => ({
      default: mod.QuartsToPoundsConverter,
    })),
  ),
  GallonsToPoundsConverter: lazyTool(() =>
    import('@/tools/calculators/gallons-to-pounds/GallonsToPoundsCalculator').then((mod) => ({
      default: mod.GallonsToPoundsConverter,
    })),
  ),
  VoltageDropCalculator: lazyTool(() =>
    import('@/tools/calculators/voltage-drop/VoltageDropCalculator').then((mod) => ({
      default: mod.VoltageDropCalculator,
    })),
  ),
  VolumeConversion: lazyTool(() =>
    import('@/tools/calculators/volume-conversion/VolumeConversionCalculator').then((mod) => ({
      default: mod.VolumeConversion,
    })),
  ),
  GramsToOuncesCalculator: lazyTool(() =>
    import('@/tools/calculators/grams-to-ounces/GramsToOuncesCalculator').then((mod) => ({
      default: mod.GramsToOuncesCalculator,
    })),
  ),
  WeightCalculator: lazyTool(() =>
    import('@/tools/calculators/weight-calculator/WeightCalculator').then((mod) => ({
      default: mod.WeightCalculator,
    })),
  ),
  WeightConverter: lazyTool(() =>
    import('@/tools/calculators/weight-converter/WeightConverterCalculator').then((mod) => ({
      default: mod.WeightConverter,
    })),
  ),
  WeightGainCalculator: lazyTool(() =>
    import('@/tools/calculators/weight-gain/WeightGainCalculator').then((mod) => ({
      default: mod.WeightGainCalculator,
    })),
  ),
  WeightPercentileCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/weight-percentile/WeightPercentileCalculator'
    ).then((mod) => ({
      default: mod.WeightPercentileCalculator,
    })),
  ),
  KgToGallonsConverter: lazyTool(() =>
    import('@/tools/calculators/kg-to-gallons/KgToGallonsCalculator').then((mod) => ({
      default: mod.KgToGallonsConverter,
    })),
  ),
  ForceConverter: lazyTool(() =>
    import('@/tools/calculators/force-converter/ForceConverterCalculator').then((mod) => ({
      default: mod.ForceConverter,
    })),
  ),
  NmToInLbsConverter: lazyTool(() =>
    import('@/tools/calculators/nm-to-in-lbs/NmToInLbsCalculator').then((mod) => ({
      default: mod.NmToInLbsConverter,
    })),
  ),
  InchLbsToNmConverter: lazyTool(() =>
    import('@/tools/calculators/inch-lbs-to-nm/InchLbsToNmCalculator').then((mod) => ({
      default: mod.InchLbsToNmConverter,
    })),
  ),
  PaToPsiConversion: lazyTool(() =>
    import('@/tools/calculators/pa-to-psi/PaToPsiConversion').then((mod) => ({
      default: mod.PaToPsiConversion,
    })),
  ),
  PascalConversion: lazyTool(() =>
    import('@/tools/calculators/pascal-conversion/PascalConversion').then((mod) => ({
      default: mod.PascalConversion,
    })),
  ),
  PsiConverter: lazyTool(() =>
    import('@/tools/calculators/psi-converter/PsiConverter').then((mod) => ({
      default: mod.PsiConverter,
    })),
  ),
  PsiPortCalculator: lazyTool(() =>
    import('@/tools/calculators/pneumonia-psi/PsiPortCalculator').then((mod) => ({
      default: mod.PsiPortCalculator,
    })),
  ),
  PsiToAtmConversion: lazyTool(() =>
    import('@/tools/calculators/psi-to-atm/PsiToAtmConversion').then((mod) => ({
      default: mod.PsiToAtmConversion,
    })),
  ),
  PsiToInchesOfWaterConversion: lazyTool(() =>
    import('@/tools/calculators/psi-to-inches-of-water/PsiToInchesOfWaterConversion').then(
      (mod) => ({
        default: mod.PsiToInchesOfWaterConversion,
      }),
    ),
  ),
  PressureUnitConversion: lazyTool(() =>
    import('@/tools/calculators/pressure-unit-conversion/PressureUnitConversion').then((mod) => ({
      default: mod.PressureUnitConversion,
    })),
  ),
  PressureConversion: lazyTool(() =>
    import('@/tools/calculators/pressure-conversion/PressureConverterCalculator').then(
      (mod) => ({
        default: mod.PressureConversion,
      })
    )
  ),
  InchPoundsToFootPoundsConverter: lazyTool(() =>
    import(
      '@/tools/calculators/inch-pounds-to-foot-pounds/InchPoundsToFootPoundsCalculator'
    ).then((mod) => ({
      default: mod.InchPoundsToFootPoundsConverter,
    })),
  ),
  PsiToGpmCalculator: lazyTool(() =>
    import('@/tools/calculators/psi-to-gpm/PsiToGpmCalculator').then((mod) => ({
      default: mod.PsiToGpmCalculator,
    })),
  ),
  LbsToNewtonsConverter: lazyTool(() =>
    import('@/tools/calculators/lbs-to-newtons/LbsToNewtonsCalculator').then((mod) => ({
      default: mod.LbsToNewtonsConverter,
    })),
  ),
  TorqueToHpCalculator: lazyTool(() =>
    import('@/tools/calculators/torque-to-hp/TorqueToHpCalculator').then((mod) => ({
      default: mod.TorqueToHpCalculator,
    })),
  ),
  NewtonMeterCalculator: lazyTool(() =>
    import('@/tools/calculators/newton-meter/NewtonMeterCalculator').then((mod) => ({
      default: mod.NewtonMeterCalculator,
    })),
  ),
  TorrToAtmConverter: lazyTool(() =>
    import('@/tools/calculators/torr-to-atm/TorrToAtmCalculator').then((mod) => ({
      default: mod.TorrToAtmConverter,
    })),
  ),
  MmhgToAtmConversion: lazyTool(() =>
    import('@/tools/calculators/mmhg-to-atm/MmhgToAtmConversion').then((mod) => ({
      default: mod.MmhgToAtmConversion,
    })),
  ),
  MmToAtmConverter: lazyTool(() =>
    import('@/tools/calculators/mm-to-atm/MmToAtmConverter').then((mod) => ({
      default: mod.MmToAtmConverter,
    })),
  ),
  NmToFtLbsConverter: lazyTool(() =>
    import('@/tools/calculators/nm-to-ft-lbs/NmToFtLbsCalculator').then((mod) => ({
      default: mod.NmToFtLbsConverter,
    })),
  ),
  CoordinatesConverter: lazyTool(() =>
    import('@/tools/calculators/coordinates/CoordinatesCalculator').then((mod) => ({
      default: mod.CoordinatesConverter,
    })),
  ),
  LatLongToUtmConverter: lazyTool(() =>
    import('@/tools/calculators/lat-long-to-utm/LatLongToUtmCalculator').then((mod) => ({
      default: mod.LatLongToUtmConverter,
    })),
  ),
  DegreesMinutesSecondsCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/degrees-minutes-seconds/DegreesMinutesSecondsCalculator'
    ).then((mod) => ({
      default: mod.DegreesMinutesSecondsCalculator,
    })),
  ),
  ScaleCalculator: lazyTool(() =>
    import('@/tools/calculators/scale/ScaleCalculator').then((mod) => ({
      default: mod.ScaleCalculator,
    })),
  ),
  BillionToTrillionConverter: lazyTool(() =>
    import(
      '@/tools/calculators/billion-to-trillion/BillionToTrillionCalculator'
    ).then((mod) => ({
      default: mod.BillionToTrillionConverter,
    })),
  ),
  MillionToLakhConverter: lazyTool(() =>
    import('@/tools/calculators/million-to-lakh/MillionToLakhCalculator').then((mod) => ({
      default: mod.MillionToLakhConverter,
    })),
  ),
  CentsToEurosCalculator: lazyTool(() =>
    import('@/tools/calculators/cents-to-euros/CentsToEurosCalculator').then((mod) => ({
      default: mod.CentsToEurosCalculator,
    })),
  ),
  MillionToThousandConverter: lazyTool(() =>
    import(
      '@/tools/calculators/million-to-thousand/MillionToThousandCalculator'
    ).then((mod) => ({
      default: mod.MillionToThousandConverter,
    })),
  ),
  CroreToLakhConverter: lazyTool(() =>
    import('@/tools/calculators/crore-to-lakh/CroreToLakhCalculator').then((mod) => ({
      default: mod.CroreToLakhConverter,
    })),
  ),
  NumberToBillionConverter: lazyTool(() =>
    import('@/tools/calculators/number-to-billion/NumberToBillionCalculator').then(
      (mod) => ({
        default: mod.NumberToBillionConverter,
      })
    ),
  ),
  CroreToMillionConverter: lazyTool(() =>
    import('@/tools/calculators/crore-to-million/CroreToMillionCalculator').then((mod) => ({
      default: mod.CroreToMillionConverter,
    })),
  ),
  NumberToMillionConverter: lazyTool(() =>
    import('@/tools/calculators/number-to-million/NumberToMillionCalculator').then((mod) => ({
      default: mod.NumberToMillionConverter,
    })),
  ),
  MillionToBillionConverter: lazyTool(() =>
    import('@/tools/calculators/million-to-billion/MillionToBillionCalculator').then((mod) => ({
      default: mod.MillionToBillionConverter,
    })),
  ),
  BinaryConverter: lazyTool(() =>
    import('@/tools/calculators/binary/BinaryCalculator').then((mod) => ({
      default: mod.BinaryConverter,
    })),
  ),
  GematriaCalculator: lazyTool(() =>
    import('@/tools/calculators/gematria/GematriaCalculator').then((mod) => ({
      default: mod.GematriaCalculator,
    })),
  ),
  BinaryToHexConverter: lazyTool(() =>
    import('@/tools/calculators/binary-to-hex/BinaryToHexCalculator').then((mod) => ({
      default: mod.BinaryToHexConverter,
    })),
  ),
  GreekGematriaCalculator: lazyTool(() =>
    import('@/tools/calculators/greek-gematria/GreekGematriaCalculator').then((mod) => ({
      default: mod.GreekGematriaCalculator,
    })),
  ),
  BinaryToOctalConverter: lazyTool(() =>
    import('@/tools/calculators/binary-to-octal/BinaryToOctalCalculator').then((mod) => ({
      default: mod.BinaryToOctalConverter,
    })),
  ),
  HexadecimalConverter: lazyTool(() =>
    import('@/tools/calculators/hexadecimal/HexadecimalCalculator').then((mod) => ({
      default: mod.HexadecimalConverter,
    })),
  ),
  DecimalTimeConverter: lazyTool(() =>
    import('@/tools/calculators/decimal-time/DecimalTimeConverter').then((mod) => ({
      default: mod.DecimalTimeConverter,
    })),
  ),
  DecimalToHexConverter: lazyTool(() =>
    import('@/tools/calculators/decimal-to-hexadecimal/DecimalToHexCalculator').then((mod) => ({
      default: mod.DecimalToHexConverter,
    })),
  ),
  RomanNumeralsConverter: lazyTool(() =>
    import('@/tools/calculators/roman-numerals/RomanNumeralsCalculator').then((mod) => ({
      default: mod.RomanNumeralsConverter,
    })),
  ),
  DecimalToOctalConverter: lazyTool(() =>
    import('@/tools/calculators/decimal-to-octal/DecimalToOctalCalculator').then((mod) => ({
      default: mod.DecimalToOctalConverter,
    })),
  ),
  DecimalToPercentConverter: lazyTool(() =>
    import('@/tools/calculators/decimal-to-percent/DecimalToPercentConverter').then((mod) => ({
      default: mod.DecimalToPercentConverter,
    })),
  ),
  ByteConversionCalculator: lazyTool(() =>
    import('@/tools/calculators/byte-conversion/ByteConversionCalculator').then((mod) => ({
      default: mod.ByteConversionCalculator,
    })),
  ),
  MbpsToGbpsConverter: lazyTool(() =>
    import('@/tools/calculators/mbps-to-gbps/MbpsToGbpsCalculator').then((mod) => ({
      default: mod.MbpsToGbpsConverter,
    })),
  ),
  CapacitanceConverter: lazyTool(() =>
    import('@/tools/calculators/capacitance/CapacitanceCalculator').then((mod) => ({
      default: mod.CapacitanceConverter,
    })),
  ),
  MbToGbConverter: lazyTool(() =>
    import('@/tools/calculators/mb-to-gb/MbToGbCalculator').then((mod) => ({
      default: mod.MbToGbConverter,
    })),
  ),
  ColorConverter: lazyTool(() =>
    import('@/tools/calculators/color/ColorConverter').then((mod) => ({
      default: mod.ColorConverter,
    })),
  ),
  RgbToHexConverter: lazyTool(() =>
    import('@/tools/calculators/rgb-to-hex/RgbToHexConverter').then((mod) => ({
      default: mod.RgbToHexConverter,
    })),
  ),
  HexToRgbConverter: lazyTool(() =>
    import('@/tools/calculators/hex-to-rgb/HexToRgbConverter').then((mod) => ({
      default: mod.HexToRgbConverter,
    })),
  ),
  UnicodeTextConverter: lazyTool(() =>
    import('@/tools/calculators/unicode-text/UnicodeTextConverter').then((mod) => ({
      default: mod.UnicodeTextConverter,
    })),
  ),
  KbToMbConverter: lazyTool(() =>
    import('@/tools/calculators/kb-to-mb/KbToMbConverter').then((mod) => ({
      default: mod.KbToMbConverter,
    })),
  ),
  UnixTimeConverter: lazyTool(() =>
    import('@/tools/calculators/unix-time/UnixTimeConverter').then((mod) => ({
      default: mod.UnixTimeConverter,
    })),
  ),
  MbpsCalculator: lazyTool(() =>
    import('@/tools/calculators/mbps/MbpsCalculator').then((mod) => ({
      default: mod.MbpsCalculator,
    })),
  ),
  MilitaryTimeConverter: lazyTool(() =>
    import('@/tools/calculators/military-time/MilitaryTimeConverter').then((mod) => ({
      default: mod.MilitaryTimeConverter,
    })),
  ),
  TimeZoneCalculator: lazyTool(() =>
    import('@/tools/calculators/time-zone/TimeZoneCalculator').then((mod) => ({
      default: mod.TimeZoneCalculator,
    })),
  ),
  TimeZonesConverter: lazyTool(() =>
    import('@/tools/calculators/time-zones/TimeZonesConverter').then((mod) => ({
      default: mod.TimeZonesConverter,
    })),
  ),
  MinutesToHoursConverter: lazyTool(() =>
    import('@/tools/calculators/minutes-to-hours/MinutesToHoursConverter').then((mod) => ({
      default: mod.MinutesToHoursConverter,
    })),
  ),
  YearsToDecadesCalculator: lazyTool(() =>
    import('@/tools/calculators/years-to-decades/YearsToDecadesCalculator').then((mod) => ({
      default: mod.YearsToDecadesCalculator,
    })),
  ),
  TimeUnitConverter: lazyTool(() =>
    import('@/tools/calculators/time-unit/TimeUnitConverter').then((mod) => ({
      default: mod.TimeUnitConverter,
    })),
  ),
  ZuluTimeConverter: lazyTool(() =>
    import('@/tools/calculators/zulu-time/ZuluTimeConverter').then((mod) => ({
      default: mod.ZuluTimeConverter,
    })),
  ),
  AngleConversionCalculator: lazyTool(() =>
    import('@/tools/calculators/angle-conversion/AngleConversionCalculator').then((mod) => ({
      default: mod.AngleConversionCalculator,
    })),
  ),
  MsToKmhConverter: lazyTool(() =>
    import('@/tools/calculators/ms-to-kmh/MsToKmhConverter').then((mod) => ({
      default: mod.MsToKmhConverter,
    })),
  ),
  CcfToThermsCalculator: lazyTool(() =>
    import('@/tools/calculators/ccf-to-therms/CcfToThermsCalculator').then((mod) => ({
      default: mod.CcfToThermsCalculator,
    })),
  ),
  NaturalGasConverter: lazyTool(() =>
    import('@/tools/calculators/natural-gas/NaturalGasConverter').then((mod) => ({
      default: mod.NaturalGasConverter,
    })),
  ),
  NaturalRateOfUnemploymentCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/natural-rate-of-unemployment/NaturalUnemploymentCalculator'
    ).then((mod) => ({
      default: mod.NaturalUnemploymentCalculator,
    })),
  ),
  UnemploymentCalculator: lazyTool(() =>
    import('@/tools/calculators/unemployment/UnemploymentCalculator').then((mod) => ({
      default: mod.UnemploymentCalculator,
    })),
  ),
  UrineAnionGapCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/urine-anion-gap/UrineAnionGapCalculator'
    ).then((mod) => ({
      default: mod.UrineAnionGapCalculator,
    })),
  ),
  UrineHomePregnancyTestCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/urine-home-pregnancy-test/UrineHomePregnancyTestCalculator'
    ).then((mod) => ({
      default: mod.UrineHomePregnancyTestCalculator,
    })),
  ),
  UrineOutputCalculator: lazyTool(() =>
    import('@/tools/calculators/urine-output/UrineOutputCalculator').then(
      (mod) => ({
        default: mod.UrineOutputCalculator,
      }),
    ),
  ),
  UrrCalculator: lazyTool(() =>
    import('@/tools/calculators/urr/UrrCalculator').then((mod) => ({
      default: mod.UrrCalculator,
    })),
  ),
  CentsToDollarsCalculator: lazyTool(() =>
    import('@/tools/calculators/cents-to-dollars/CentsToDollarsCalculator').then((mod) => ({
      default: mod.CentsToDollarsCalculator,
    })),
  ),
  NmToJoulesCalculator: lazyTool(() =>
    import('@/tools/calculators/nm-to-joules/NmToJoulesCalculator').then((mod) => ({
      default: mod.NmToJoulesCalculator,
    })),
  ),
  CgsSystemOfUnitsConverter: lazyTool(() =>
    import('@/tools/calculators/cgs-system/CgsSystemOfUnitsConverter').then((mod) => ({
      default: mod.CgsSystemOfUnitsConverter,
    })),
  ),
  NickelsToDollarsCalculator: lazyTool(() =>
    import('@/tools/calculators/nickels-to-dollars/NickelsToDollarsCalculator').then((mod) => ({
      default: mod.NickelsToDollarsCalculator,
    })),
  ),
  ConversionCalculator: lazyTool(() =>
    import('@/tools/calculators/conversion/ConversionCalculator').then((mod) => ({
      default: mod.ConversionCalculator,
    })),
  ),
  PaperQuantityConverter: lazyTool(() =>
    import('@/tools/calculators/paper-quantity/PaperQuantityConverter').then((mod) => ({
      default: mod.PaperQuantityConverter,
    })),
  ),
  CpsCalculator: lazyTool(() =>
    import('@/tools/calculators/cps/CpsCalculator').then((mod) => ({
      default: mod.CpsCalculator,
    })),
  ),
  PenniesToDollarsCalculator: lazyTool(() =>
    import('@/tools/calculators/pennies-to-dollars/PenniesToDollarsCalculator').then((mod) => ({
      default: mod.PenniesToDollarsCalculator,
    })),
  ),
  DbmToWattsCalculator: lazyTool(() =>
    import('@/tools/calculators/dbm-to-watts/DbmToWattsCalculator').then((mod) => ({
      default: mod.DbmToWattsCalculator,
    })),
  ),
  PowerConverter: lazyTool(() =>
    import('@/tools/calculators/power/PowerConverter').then((mod) => ({
      default: mod.PowerConverter,
    })),
  ),
  DensityConversion: lazyTool(() =>
    import('@/tools/calculators/density/DensityConversion').then((mod) => ({
      default: mod.DensityConversion,
    })),
  ),
  PpmCalculator: lazyTool(() =>
    import('@/tools/calculators/ppm/PpmCalculator').then((mod) => ({
      default: mod.PpmCalculator,
    })),
  ),
  DimensionalAnalysisCalculator: lazyTool(() =>
    import('@/tools/calculators/dimensional-analysis/DimensionalAnalysisCalculator').then(
      (mod) => ({
        default: mod.DimensionalAnalysisCalculator,
      }),
    ),
  ),
  PpmToMglConverter: lazyTool(() =>
    import('@/tools/calculators/ppm-to-mgl/PpmToMglConverter').then((mod) => ({
      default: mod.PpmToMglConverter,
    })),
  ),
  DimesToDollarsCalculator: lazyTool(() =>
    import('@/tools/calculators/dimes-to-dollars/DimesToDollarsCalculator').then((mod) => ({
      default: mod.DimesToDollarsCalculator,
    })),
  ),
  PxToEmConverter: lazyTool(() =>
    import('@/tools/calculators/px-to-em/PxToEmConverter').then((mod) => ({
      default: mod.PxToEmConverter,
    })),
  ),
  EnergyConversionCalculator: lazyTool(() =>
    import('@/tools/calculators/energy/EnergyConversionCalculator').then((mod) => ({
      default: mod.EnergyConversionCalculator,
    })),
  ),
  QuantityConverter: lazyTool(() =>
    import('@/tools/calculators/quantity/QuantityConverter').then((mod) => ({
      default: mod.QuantityConverter,
    })),
  ),
  MpgToL100Converter: lazyTool(() =>
    import('@/tools/calculators/mpg-to-l100/MpgToL100Converter').then((mod) => ({
      default: mod.MpgToL100Converter,
    })),
  ),
  QuartersToDollarsCalculator: lazyTool(() =>
    import('@/tools/calculators/quarters-to-dollars/QuartersToDollarsCalculator').then((mod) => ({
      default: mod.QuartersToDollarsCalculator,
    })),
  ),
  GramsToCaloriesCalculator: lazyTool(() =>
    import('@/tools/calculators/grams-to-calories/GramsToCaloriesCalculator').then((mod) => ({
      default: mod.GramsToCaloriesCalculator,
    })),
  ),
  RadiationConverter: lazyTool(() =>
    import('@/tools/calculators/radiation/RadiationConverter').then((mod) => ({
      default: mod.RadiationConverter,
    })),
  ),
  RadiationDoseCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/radiation-dose/RadiationDoseCalculator'
    ).then((mod) => ({
      default: mod.RadiationDoseCalculator,
    })),
  ),
  HardnessConversionCalculator: lazyTool(() =>
    import('@/tools/calculators/hardness/HardnessConversionCalculator').then((mod) => ({
      default: mod.HardnessConversionCalculator,
    })),
  ),
  RmsToWattsConverter: lazyTool(() =>
    import('@/tools/calculators/rms-to-watts/RmsToWattsConverter').then((mod) => ({
      default: mod.RmsToWattsConverter,
    })),
  ),
  JoulesToVoltsCalculator: lazyTool(() =>
    import('@/tools/calculators/joules-to-volts/JoulesToVoltsCalculator').then((mod) => ({
      default: mod.JoulesToVoltsCalculator,
    })),
  ),
  JunctionBoxSizingCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/junction-box-sizing/JunctionBoxSizingCalculator'
    ).then((mod) => ({
      default: mod.JunctionBoxSizingCalculator,
    })),
  ),
  SpeedConversionCalculator: lazyTool(() =>
    import('@/tools/calculators/speed-conversion/SpeedConversionCalculator').then((mod) => ({
      default: mod.SpeedConversionCalculator,
    })),
  ),
  KnotsToMphConverter: lazyTool(() =>
    import('@/tools/calculators/knots-to-mph/KnotsToMphConverter').then((mod) => ({
      default: mod.KnotsToMphConverter,
    }))
  ),
  UppercaseToLowercaseConverter: lazyTool(() =>
    import('@/tools/calculators/uppercase-to-lowercase/UppercaseToLowercaseConverter').then(
      (mod) => ({
        default: mod.UppercaseToLowercaseConverter,
      }),
    ),
  ),
  LeetSpeakTranslator: lazyTool(() =>
    import('@/tools/calculators/leet-speak/LeetSpeakTranslator').then((mod) => ({
      default: mod.LeetSpeakTranslator,
    })),
  ),
  WeirdUnitsConverter: lazyTool(() =>
    import('@/tools/calculators/weird-units/WeirdUnitsConverter').then((mod) => ({
      default: mod.WeirdUnitsConverter,
    })),
  ),
  LowercaseToUppercaseConverter: lazyTool(() =>
    import('@/tools/calculators/lowercase-to-uppercase/LowercaseToUppercaseConverter').then(
      (mod) => ({
        default: mod.LowercaseToUppercaseConverter,
      }),
    ),
  ),
  AcresToHectaresConverter: lazyTool(() =>
    import('@/tools/calculators/acres-to-hectares/AcresToHectaresConverter').then((mod) => ({
      default: mod.AcresToHectaresConverter,
    })),
  ),
  LbsToPsiConverter: lazyTool(() =>
    import('@/tools/calculators/lbs-to-psi/LbsToPsiConverter').then((mod) => ({
      default: mod.LbsToPsiConverter,
    })),
  ),
  AcresToSquareFeetConverter: lazyTool(() =>
    import('@/tools/calculators/acres-to-square-feet/AcresToSquareFeetConverter').then((mod) => ({
      default: mod.AcresToSquareFeetConverter,
    })),
  ),
  LbsToStoneConverter: lazyTool(() =>
    import('@/tools/calculators/lbs-to-stone/LbsToStoneConverter').then((mod) => ({
      default: mod.LbsToStoneConverter,
    })),
  ),
  AngstromToNmConverter: lazyTool(() =>
    import('@/tools/calculators/angstrom-to-nm/AngstromToNmConverter').then((mod) => ({
      default: mod.AngstromToNmConverter,
    })),
  ),
  LitersToPoundsCalculator: lazyTool(() =>
    import('@/tools/calculators/liters-to-pounds/LitersToPoundsCalculator').then((mod) => ({
      default: mod.LitersToPoundsCalculator,
    })),
  ),
  AtmConversionCalculator: lazyTool(() =>
    import('@/tools/calculators/atm-conversion/AtmConversionCalculator').then((mod) => ({
      default: mod.AtmConversionCalculator,
    })),
  ),
  LiterToCcConverter: lazyTool(() =>
    import('@/tools/calculators/liter-to-cc/LiterToCcConverter').then((mod) => ({
      default: mod.LiterToCcConverter,
    })),
  ),
  AtmToPascalsConverter: lazyTool(() =>
    import('@/tools/calculators/atm-to-pascals/AtmToPascalsConverter').then((mod) => ({
      default: mod.AtmToPascalsConverter,
    })),
  ),
  LotSizeToAcresCalculator: lazyTool(() =>
    import('@/tools/calculators/lot-size-to-acres/LotSizeToAcresCalculator').then((mod) => ({
      default: mod.LotSizeToAcresCalculator,
    })),
  ),
  BarometricPressureConverter: lazyTool(() =>
    import('@/tools/calculators/barometric-pressure/BarometricPressureConverter').then((mod) => ({
      default: mod.BarometricPressureConverter,
    })),
  ),
  LotSizeToSqftCalculator: lazyTool(() =>
    import('@/tools/calculators/lot-size-to-sqft/LotSizeToSqftCalculator').then((mod) => ({
      default: mod.LotSizeToSqftCalculator,
    })),
  ),
  BarToAtmConverter: lazyTool(() =>
    import('@/tools/calculators/bar-to-atm/BarToAtmConverter').then((mod) => ({
      default: mod.BarToAtmConverter,
    })),
  ),
  LToGalConverter: lazyTool(() =>
    import('@/tools/calculators/l-to-gal/LToGalConverter').then((mod) => ({
      default: mod.LToGalConverter,
    })),
  ),
  BarToPsiConverter: lazyTool(() =>
    import('@/tools/calculators/bar-to-psi/BarToPsiConverter').then((mod) => ({
      default: mod.BarToPsiConverter,
    })),
  ),
  McgToMlConverter: lazyTool(() =>
    import('@/tools/calculators/mcg-to-ml/McgToMlConverter').then((mod) => ({
      default: mod.McgToMlConverter,
    })),
  ),
  BarToPsigConverter: lazyTool(() =>
    import('@/tools/calculators/bar-to-psig/BarToPsigConverter').then((mod) => ({
      default: mod.BarToPsigConverter,
    })),
  ),
  MeasurementConverter: lazyTool(() =>
    import('@/tools/calculators/measurement-converter/MeasurementConverter').then((mod) => ({
      default: mod.MeasurementConverter,
    })),
  ),
  CcToGramsConverter: lazyTool(() =>
    import('@/tools/calculators/cc-to-grams/CcToGramsConverter').then((mod) => ({
      default: mod.CcToGramsConverter,
    })),
  ),
  MeterConverter: lazyTool(() =>
    import('@/tools/calculators/meter-converter/MeterConverter').then((mod) => ({
      default: mod.MeterConverter,
    })),
  ),
  CcToLiterConverter: lazyTool(() =>
    import('@/tools/calculators/cc-to-liter/CcToLiterConverter').then((mod) => ({
      default: mod.CcToLiterConverter,
    })),
  ),
  MetersToFeetConverter: lazyTool(() =>
    import('@/tools/calculators/meters-to-feet/MetersToFeetConverter').then((mod) => ({
      default: mod.MetersToFeetConverter,
    })),
  ),
  CcToMlConverter: lazyTool(() =>
    import('@/tools/calculators/cc-to-ml/CcToMlConverter').then((mod) => ({
      default: mod.CcToMlConverter,
    })),
  ),
  MeterToMileConverter: lazyTool(() =>
    import('@/tools/calculators/meter-to-mile/MeterToMileConverter').then((mod) => ({
      default: mod.MeterToMileConverter,
    })),
  ),
  CcToOzConverter: lazyTool(() =>
    import('@/tools/calculators/cc-to-oz/CcToOzConverter').then((mod) => ({
      default: mod.CcToOzConverter,
    })),
  ),
  MetricConverter: lazyTool(() =>
    import('@/tools/calculators/metric-converter/MetricConverter').then((mod) => ({
      default: mod.MetricConverter,
    })),
  ),
  CelsiusConverter: lazyTool(() =>
    import('@/tools/calculators/celsius-converter/CelsiusConverter').then((mod) => ({
      default: mod.CelsiusConverter,
    })),
  ),
  MetricToImperialConverter: lazyTool(() =>
    import('@/tools/calculators/metric-to-imperial/MetricToImperialConverter').then((mod) => ({
      default: mod.MetricToImperialConverter,
    })),
  ),
  CelsiusToFahrenheitConverter: lazyTool(() =>
    import('@/tools/calculators/celsius-to-fahrenheit/CelsiusToFahrenheitConverter').then(
      (mod) => ({
        default: mod.CelsiusToFahrenheitConverter,
      }),
    ),
  ),
  CentigradeToCelsiusConverter: lazyTool(() =>
    import('@/tools/calculators/centigrade-to-celsius/CentigradeToCelsiusConverter').then(
      (mod) => ({
        default: mod.CentigradeToCelsiusConverter,
      }),
    ),
  ),
  MetricToSaeCalculator: lazyTool(() =>
    import('@/tools/calculators/metric-to-sae/MetricToSaeCalculator').then((mod) => ({
      default: mod.MetricToSaeCalculator,
    })),
  ),
  CmHeightConversionCalculator: lazyTool(() =>
    import('@/tools/calculators/cm-height-conversion/CmHeightConversionCalculator').then(
      (mod) => ({
        default: mod.CmHeightConversionCalculator,
      }),
    ),
  ),
  CentimeterCalculator: lazyTool(() =>
    import('@/tools/calculators/centimeter/CentimeterCalculator').then((mod) => ({
      default: mod.CentimeterCalculator,
    })),
  ),
  CentToSquareMeterConverter: lazyTool(() =>
    import('@/tools/calculators/cent-to-square-meter/CentToSquareMeterConverter').then((mod) => ({
      default: mod.CentToSquareMeterConverter,
    })),
  ),
  CmToFtInConverter: lazyTool(() =>
    import('@/tools/calculators/cm-to-ft-in/CmToFtInConverter').then((mod) => ({
      default: mod.CmToFtInConverter,
    })),
  ),
  CmToInConverter: lazyTool(() =>
    import('@/tools/calculators/cm-to-in/CmToInConverter').then((mod) => ({
      default: mod.CmToInConverter,
    })),
  ),
  CmToKmConverter: lazyTool(() =>
    import('@/tools/calculators/cm-to-km/CmToKmConverter').then((mod) => ({
      default: mod.CmToKmConverter,
    })),
  ),
  CmToMConverter: lazyTool(() =>
    import('@/tools/calculators/cm-to-m/CmToMConverter').then((mod) => ({
      default: mod.CmToMConverter,
    })),
  ),
  CmToMmConverter: lazyTool(() =>
    import('@/tools/calculators/cm-to-mm/CmToMmConverter').then((mod) => ({
      default: mod.CmToMmConverter,
    })),
  ),
  CmToMmRingSizeConverter: lazyTool(() =>
    import(
      '@/tools/calculators/cm-to-mm-ring-size/CmToMmRingSizeConverter'
    ).then((mod) => ({
      default: mod.CmToMmRingSizeConverter,
    })),
  ),
  CmToRingSizeConverter: lazyTool(() =>
    import(
      '@/tools/calculators/cm-to-ring-size/CmToRingSizeConverter'
    ).then((mod) => ({
      default: mod.CmToRingSizeConverter,
    })),
  ),
  CubicFeetToCubicMetersConverter: lazyTool(() =>
    import(
      '@/tools/calculators/cubic-feet-to-cubic-meters/CubicFeetToCubicMetersConverter'
    ).then((mod) => ({
      default: mod.CubicFeetToCubicMetersConverter,
    })),
  ),
  CubicFeetToGallonsConverter: lazyTool(() =>
    import('@/tools/calculators/cubic-feet-to-gallons/CubicFeetToGallonsConverter').then(
      (mod) => ({
        default: mod.CubicFeetToGallonsConverter,
      }),
    ),
  ),
  CubicFeetToPoundsCalculator: lazyTool(() =>
    import('@/tools/calculators/cubic-feet-to-pounds/CubicFeetToPoundsCalculator').then(
      (mod) => ({
        default: mod.CubicFeetToPoundsCalculator,
      }),
    ),
  ),
  CubicInchesToGallonsConverter: lazyTool(() =>
    import('@/tools/calculators/cubic-inches-to-gallons/CubicInchesToGallonsConverter').then(
      (mod) => ({
        default: mod.CubicInchesToGallonsConverter,
      }),
    ),
  ),
  CubicMeterToTonConverter: lazyTool(() =>
    import('@/tools/calculators/cubic-meter-to-ton/CubicMeterToTonConverter').then((mod) => ({
      default: mod.CubicMeterToTonConverter,
    })),
  ),
  CupsToGallonsConverter: lazyTool(() =>
    import('@/tools/calculators/cups-to-gallons/CupsToGallonsConverter').then((mod) => ({
      default: mod.CupsToGallonsConverter,
    })),
  ),
  CupsToOzConverter: lazyTool(() =>
    import('@/tools/calculators/cups-to-oz/CupsToOzConverter').then((mod) => ({
      default: mod.CupsToOzConverter,
    })),
  ),
  CupsToPintsConverter: lazyTool(() =>
    import('@/tools/calculators/cups-to-pints/CupsToPintsConverter').then((mod) => ({
      default: mod.CupsToPintsConverter,
    })),
  ),
  CupsToQuartsConverter: lazyTool(() =>
    import('@/tools/calculators/cups-to-quarts/CupsToQuartsConverter').then((mod) => ({
      default: mod.CupsToQuartsConverter,
    })),
  ),
  DayConverter: lazyTool(() =>
    import('@/tools/calculators/day-converter/DayConverter').then((mod) => ({
      default: mod.DayConverter,
    })),
  ),
  DaysToMonthsCalculator: lazyTool(() =>
    import('@/tools/calculators/days-to-months/DaysToMonthsCalculator').then((mod) => ({
      default: mod.DaysToMonthsCalculator,
    })),
  ),
  DaysToWeeksCalculator: lazyTool(() =>
    import('@/tools/calculators/days-to-weeks/DaysToWeeksCalculator').then((mod) => ({
      default: mod.DaysToWeeksCalculator,
    })),
  ),
  DaysToYearsCalculator: lazyTool(() =>
    import('@/tools/calculators/days-to-years/DaysToYearsCalculator').then((mod) => ({
      default: mod.DaysToYearsCalculator,
    })),
  ),
  DeckStainCalculator: lazyTool(() =>
    import('@/tools/calculators/deck-stain/DeckStainCalculator').then((mod) => ({
      default: mod.DeckStainCalculator,
    })),
  ),
  DeckingCalculator: lazyTool(() =>
    import('@/tools/calculators/decking/DeckingCalculator').then((mod) => ({
      default: mod.DeckingCalculator,
    })),
  ),
  DegreesToMinutesConverter: lazyTool(() =>
    import('@/tools/calculators/degrees-to-minutes/DegreesToMinutesConverter').then((mod) => ({
      default: mod.DegreesToMinutesConverter,
    })),
  ),
  DegreesToRadiansConverter: lazyTool(() =>
    import('@/tools/calculators/degrees-to-radians/DegreesToRadiansConverter').then((mod) => ({
      default: mod.DegreesToRadiansConverter,
    })),
  ),
  RadiansToDegreesConverter: lazyTool(() =>
    import('@/tools/calculators/radians-to-degrees/RadiansToDegreesConverter').then((mod) => ({
      default: mod.RadiansToDegreesConverter,
    })),
  ),
  DegreesToSecondsConverter: lazyTool(() =>
    import('@/tools/calculators/degrees-to-seconds/DegreesToSecondsConverter').then((mod) => ({
      default: mod.DegreesToSecondsConverter,
    })),
  ),
  DistanceConverter: lazyTool(() =>
    import('@/tools/calculators/distance-converter/DistanceConverter').then((mod) => ({
      default: mod.DistanceConverter,
    })),
  ),
  DmConverter: lazyTool(() =>
    import('@/tools/calculators/dm-converter/DmConverter').then((mod) => ({
      default: mod.DmConverter,
    })),
  ),
  FahrenheitConverter: lazyTool(() =>
    import('@/tools/calculators/fahrenheit-converter/FahrenheitConverter').then((mod) => ({
      default: mod.FahrenheitConverter,
    })),
  ),
  FahrenheitToCelsiusConverter: lazyTool(() =>
    import('@/tools/calculators/fahrenheit-to-celsius/FahrenheitToCelsiusConverter').then(
      (mod) => ({
        default: mod.FahrenheitToCelsiusConverter,
      }),
    ),
  ),
  FeetConverter: lazyTool(() =>
    import('@/tools/calculators/feet-converter/FeetConverter').then((mod) => ({
      default: mod.FeetConverter,
    })),
  ),
  FeetToMilesConverter: lazyTool(() =>
    import('@/tools/calculators/feet-to-miles/FeetToMilesConverter').then((mod) => ({
      default: mod.FeetToMilesConverter,
    })),
  ),
  FeetToYardsConverter: lazyTool(() =>
    import('@/tools/calculators/feet-to-yards/FeetToYardsConverter').then((mod) => ({
      default: mod.FeetToYardsConverter,
    })),
  ),
  FluidOuncesToPoundsConverter: lazyTool(() =>
    import('@/tools/calculators/fluid-ounces-to-pounds/FluidOuncesToPoundsConverter').then(
      (mod) => ({
        default: mod.FluidOuncesToPoundsConverter,
      }),
    ),
  ),
  FloorJoistCalculator: lazyTool(() =>
    import('@/tools/calculators/floor-joist/FloorJoistCalculator').then(
      (mod) => ({
        default: mod.FloorJoistCalculator,
      }),
    ),
  ),
  FootToCentimeterConverter: lazyTool(() =>
    import('@/tools/calculators/foot-to-centimeter/FootToCentimeterConverter').then((mod) => ({
      default: mod.FootToCentimeterConverter,
    })),
  ),
  FtToMConverter: lazyTool(() =>
    import('@/tools/calculators/ft-to-m/FtToMConverter').then((mod) => ({
      default: mod.FtToMConverter,
    })),
  ),
  GajToSquareYardConverter: lazyTool(() =>
    import('@/tools/calculators/gaj-to-square-yard/GajToSquareYardConverter').then((mod) => ({
      default: mod.GajToSquareYardConverter,
    })),
  ),
  GallonsToCubicFeetConverter: lazyTool(() =>
    import('@/tools/calculators/gallons-to-cubic-feet/GallonsToCubicFeetConverter').then(
      (mod) => ({
        default: mod.GallonsToCubicFeetConverter,
      }),
    ),
  ),
  GallonsToCupsConverter: lazyTool(() =>
    import('@/tools/calculators/gallons-to-cups/GallonsToCupsConverter').then((mod) => ({
      default: mod.GallonsToCupsConverter,
    })),
  ),
  GallonsToGramsConverter: lazyTool(() =>
    import('@/tools/calculators/gallons-to-grams/GallonsToGramsConverter').then((mod) => ({
      default: mod.GallonsToGramsConverter,
    })),
  ),
  GallonsToPintsConverter: lazyTool(() =>
    import('@/tools/calculators/gallons-to-pints/GallonsToPintsConverter').then((mod) => ({
      default: mod.GallonsToPintsConverter,
    })),
  ),
  GallonsToQuartsConverter: lazyTool(() =>
    import('@/tools/calculators/gallons-to-quarts/GallonsToQuartsConverter').then((mod) => ({
      default: mod.GallonsToQuartsConverter,
    })),
  ),
  GallonsToTonsConverter: lazyTool(() =>
    import('@/tools/calculators/gallons-to-tons/GallonsToTonsConverter').then((mod) => ({
      default: mod.GallonsToTonsConverter,
    })),
  ),
  GalToKgConverter: lazyTool(() =>
    import('@/tools/calculators/gal-to-kg/GalToKgConverter').then((mod) => ({
      default: mod.GalToKgConverter,
    })),
  ),
  GramsInMlConverter: lazyTool(() =>
    import('@/tools/calculators/grams-in-ml/GramsInMlConverter').then((mod) => ({
      default: mod.GramsInMlConverter,
    })),
  ),
  GramsToFlOzConverter: lazyTool(() =>
    import('@/tools/calculators/grams-to-fl-oz/GramsToFlOzConverter').then((mod) => ({
      default: mod.GramsToFlOzConverter,
    })),
  ),
  GramToLiterConversion: lazyTool(() =>
    import('@/tools/calculators/gram-to-liter/GramToLiterConversion').then((mod) => ({
      default: mod.GramToLiterConversion,
    })),
  ),
  GrToMlConverter: lazyTool(() =>
    import('@/tools/calculators/gr-to-ml/GrToMlConverter').then((mod) => ({
      default: mod.GrToMlConverter,
    })),
  ),
  GToTspConverter: lazyTool(() =>
    import('@/tools/calculators/g-to-tsp/GToTspConverter').then((mod) => ({
      default: mod.GToTspConverter,
    })),
  ),
  GToLbsConverter: lazyTool(() =>
    import('@/tools/calculators/g-to-lbs/GToLbsConverter').then((mod) => ({
      default: mod.GToLbsConverter,
    })),
  ),
  HectaresToAcresConverter: lazyTool(() =>
    import('@/tools/calculators/hectares-to-acres/HectaresToAcresConverter').then((mod) => ({
      default: mod.HectaresToAcresConverter,
    })),
  ),
  HeightConverter: lazyTool(() =>
    import('@/tools/calculators/height-converter/HeightConverter').then((mod) => ({
      default: mod.HeightConverter,
    })),
  ),
  HourConverter: lazyTool(() =>
    import('@/tools/calculators/hour-converter/HourConverter').then((mod) => ({
      default: mod.HourConverter,
    })),
  ),
  HoursToDaysCalculator: lazyTool(() =>
    import('@/tools/calculators/hours-to-days/HoursToDaysCalculator').then((mod) => ({
      default: mod.HoursToDaysCalculator,
    })),
  ),
  HoursToMinutesConverter: lazyTool(() =>
    import('@/tools/calculators/hours-to-minutes/HoursToMinutesConverter').then((mod) => ({
      default: mod.HoursToMinutesConverter,
    })),
  ),
  HoursToSecondsConverter: lazyTool(() =>
    import('@/tools/calculators/hours-to-seconds/HoursToSecondsConverter').then((mod) => ({
      default: mod.HoursToSecondsConverter,
    })),
  ),
  HoursToWeekConversion: lazyTool(() =>
    import('@/tools/calculators/hours-to-weeks/HoursToWeekConversion').then((mod) => ({
      default: mod.HoursToWeekConversion,
    })),
  ),
  HoursToYearsConverter: lazyTool(() =>
    import('@/tools/calculators/hours-to-years/HoursToYearsConverter').then((mod) => ({
      default: mod.HoursToYearsConverter,
    })),
  ),
  ImperialCalculator: lazyTool(() =>
    import('@/tools/calculators/imperial/ImperialCalculator').then((mod) => ({
      default: mod.ImperialCalculator,
    })),
  ),
  ImperialToMetricConversion: lazyTool(() =>
    import('@/tools/calculators/imperial-to-metric/ImperialToMetricConversion').then((mod) => ({
      default: mod.ImperialToMetricConversion,
    })),
  ),
  InchConverter: lazyTool(() =>
    import('@/tools/calculators/inch-converter/InchConverter').then((mod) => ({
      default: mod.InchConverter,
    })),
  ),
  InchToMeterCalculator: lazyTool(() =>
    import('@/tools/calculators/inch-to-meter/InchToMeterCalculator').then((mod) => ({
      default: mod.InchToMeterCalculator,
    })),
  ),
  InchesToRingSizeConverter: lazyTool(() =>
    import(
      '@/tools/calculators/inches-to-ring-size/InchesToRingSizeConverter'
    ).then((mod) => ({
      default: mod.InchesToRingSizeConverter,
    })),
  ),
  InchesToYardConversion: lazyTool(() =>
    import('@/tools/calculators/inches-to-yards/InchesToYardsConverter').then((mod) => ({
      default: mod.InchesToYardsConverter,
    })),
  ),
  InToCmConverter: lazyTool(() =>
    import('@/tools/calculators/in-to-cm/InToCmConverter').then((mod) => ({
      default: mod.InToCmConverter,
    })),
  ),
  KathaToSquareFeetConverter: lazyTool(() =>
    import('@/tools/calculators/katha-to-sqft/KathaToSquareFeetConverter').then((mod) => ({
      default: mod.KathaToSquareFeetConverter,
    })),
  ),
  KelvinConverter: lazyTool(() =>
    import('@/tools/calculators/kelvin-converter/KelvinConverter').then((mod) => ({
      default: mod.KelvinConverter,
    })),
  ),
  KelvinToCelsiusConverter: lazyTool(() =>
    import('@/tools/calculators/kelvin-to-celsius/KelvinToCelsiusConverter').then((mod) => ({
      default: mod.KelvinToCelsiusConverter,
    })),
  ),
  KelvinToFahrenheitConverter: lazyTool(() =>
    import('@/tools/calculators/kelvin-to-fahrenheit/KelvinToFahrenheitConverter').then((mod) => ({
      default: mod.KelvinToFahrenheitConverter,
    })),
  ),
  KeySignatureCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/key-signature/KeySignatureCalculator'
    ).then((mod) => ({
      default: mod.KeySignatureCalculator,
    })),
  ),
  KgCmToPsiConverter: lazyTool(() =>
    import('@/tools/calculators/kgcm-to-psi/KgCmToPsiConverter').then((mod) => ({
      default: mod.KgCmToPsiConverter,
    })),
  ),
  KgToLbsConverter: lazyTool(() =>
    import('@/tools/calculators/kg-to-lbs/KgToLbsConverter').then((mod) => ({
      default: mod.KgToLbsConverter,
    })),
  ),
  KgToLiterConverter: lazyTool(() =>
    import('@/tools/calculators/kg-to-liter/KgToLiterConverter').then((mod) => ({
      default: mod.KgToLiterConverter,
    })),
  ),
  KgToMlConverter: lazyTool(() =>
    import('@/tools/calculators/kg-to-ml/KgToMlConverter').then((mod) => ({
      default: mod.KgToMlConverter,
    })),
  ),
  KgToOunceConverter: lazyTool(() =>
    import('@/tools/calculators/kg-to-ounce/KgToOunceConverter').then((mod) => ({
      default: mod.KgToOunceConverter,
    })),
  ),
  KgToStonesConverter: lazyTool(() =>
    import('@/tools/calculators/kg-to-stones/KgToStonesConverter').then((mod) => ({
      default: mod.KgToStonesConverter,
    })),
  ),
  KilometerCalculator: lazyTool(() =>
    import('@/tools/calculators/kilometer-calculator/KilometerCalculator').then((mod) => ({
      default: mod.KilometerCalculator,
    })),
  ),
  KilometerToMeterConverter: lazyTool(() =>
    import('@/tools/calculators/kilometer-to-meter/KilometerToMeterConverter').then((mod) => ({
      default: mod.KilometerToMeterConverter,
    })),
  ),
  KilometersToMilesCalculator: lazyTool(() =>
    import('@/tools/calculators/kilometers-to-miles/KilometersToMilesCalculator').then((mod) => ({
      default: mod.KilometersToMilesCalculator,
    })),
  ),
  KmToFeetConversion: lazyTool(() =>
    import('@/tools/calculators/km-to-feet/KmToFeetConversion').then((mod) => ({
      default: mod.KmToFeetConversion,
    })),
  ),
  KpaConverter: lazyTool(() =>
    import('@/tools/calculators/kpa-converter/KpaConverter').then((mod) => ({
      default: mod.KpaConverter,
    })),
  ),
  KpaToAtmConversion: lazyTool(() =>
    import('@/tools/calculators/kpa-to-atm/KpaToAtmConversion').then((mod) => ({
      default: mod.KpaToAtmConversion,
    })),
  ),
  KpaToMmhgConversion: lazyTool(() =>
    import('@/tools/calculators/kpa-to-mmhg/KpaToMmhgConversion').then((mod) => ({
      default: mod.KpaToMmhgConversion,
    })),
  ),
  KpaToPsiConversion: lazyTool(() =>
    import('@/tools/calculators/kpa-to-psi/KpaToPsiConversion').then((mod) => ({
      default: mod.KpaToPsiConversion,
    })),
  ),
  KsiToMpaConverter: lazyTool(() =>
    import('@/tools/calculators/ksi-to-mpa/KsiToMpaConverter').then((mod) => ({
      default: mod.KsiToMpaConverter,
    })),
  ),
  KsiToPsiConversion: lazyTool(() =>
    import('@/tools/calculators/ksi-to-psi/KsiToPsiConversion').then((mod) => ({
      default: mod.KsiToPsiConversion,
    })),
  ),
  LandAreaCalculator: lazyTool(() =>
    import('@/tools/calculators/land-area/LandAreaCalculator').then((mod) => ({
      default: mod.LandAreaCalculator,
    })),
  ),
  LbsToGConverter: lazyTool(() =>
    import('@/tools/calculators/lbs-to-g/LbsToGConverter').then((mod) => ({
      default: mod.LbsToGConverter,
    })),
  ),
  LbsToKgConverter: lazyTool(() =>
    import('@/tools/calculators/lbs-to-kg/LbsToKgConverter').then((mod) => ({
      default: mod.LbsToKgConverter,
    })),
  ),
  LbsToPoundsConverter: lazyTool(() =>
    import('@/tools/calculators/lbs-to-pounds/LbsToPoundsConverter').then((mod) => ({
      default: mod.LbsToPoundsConverter,
    })),
  ),
  MetricToStandardConverter: lazyTool(() =>
    import('@/tools/calculators/metric-to-standard/MetricToStandardConverter').then((mod) => ({
      default: mod.MetricToStandardConverter,
    })),
  ),
  MgToCcConverter: lazyTool(() =>
    import('@/tools/calculators/mg-to-cc/MgToCcConverter').then((mod) => ({
      default: mod.MgToCcConverter,
    })),
  ),
  MgToLbsConverter: lazyTool(() =>
    import('@/tools/calculators/mg-to-lbs/MgToLbsConverter').then((mod) => ({
      default: mod.MgToLbsConverter,
    })),
  ),
  MgToTablespoonConverter: lazyTool(() =>
    import('@/tools/calculators/mg-to-tablespoon/MgToTablespoonConverter').then((mod) => ({
      default: mod.MgToTablespoonConverter,
    })),
  ),
  MgToTeaspoonConverter: lazyTool(() =>
    import('@/tools/calculators/mg-to-teaspoon/MgToTeaspoonConverter').then((mod) => ({
      default: mod.MgToTeaspoonConverter,
    })),
  ),
  MicronToMilConversionCalculator: lazyTool(() =>
    import('@/tools/calculators/micron-to-mil/MicronToMilConversionCalculator').then((mod) => ({
      default: mod.MicronToMilConversionCalculator,
    })),
  ),
  MilConversion: lazyTool(() =>
    import('@/tools/calculators/mil-conversion/MilConversion').then((mod) => ({
      default: mod.MilConversion,
    })),
  ),
  MileConversionCalculator: lazyTool(() =>
    import('@/tools/calculators/mile-conversion/MileConversionCalculator').then((mod) => ({
      default: mod.MileConversionCalculator,
    })),
  ),
  MillimeterCalculator: lazyTool(() =>
    import('@/tools/calculators/millimeter/MillimeterCalculator').then((mod) => ({
      default: mod.MillimeterCalculator,
    })),
  ),
  MmCalculator: lazyTool(() =>
    import('@/tools/calculators/mm-calculator/MmCalculator').then((mod) => ({
      default: mod.MmCalculator,
    })),
  ),
  MmToFootConverter: lazyTool(() =>
    import('@/tools/calculators/mm-to-foot/MmToFootConverter').then((mod) => ({
      default: mod.MmToFootConverter,
    })),
  ),
  MmToInchesConversion: lazyTool(() =>
    import('@/tools/calculators/mm-to-inches/MmToInchesConversion').then((mod) => ({
      default: mod.MmToInchesConversion,
    })),
  ),
  MmToKmConversion: lazyTool(() =>
    import('@/tools/calculators/mm-to-km/MmToKmConversion').then((mod) => ({
      default: mod.MmToKmConversion,
    })),
  ),
  MmToMConversion: lazyTool(() =>
    import('@/tools/calculators/mm-to-m/MmToMConversion').then((mod) => ({
      default: mod.MmToMConversion,
    })),
  ),
  MmToRingSizeConverter: lazyTool(() =>
    import(
      '@/tools/calculators/mm-to-ring-size/MmToRingSizeConverter'
    ).then((mod) => ({
      default: mod.MmToRingSizeConverter,
    })),
  ),
  MillisecondsConverter: lazyTool(() =>
    import('@/tools/calculators/milliseconds/MillisecondsConverter').then((mod) => ({
      default: mod.MillisecondsConverter,
    })),
  ),
  MilToInchConversion: lazyTool(() =>
    import('@/tools/calculators/mil-to-inch/MilToInchConversion').then((mod) => ({
      default: mod.MilToInchConversion,
    })),
  ),
  MilToMmConversion: lazyTool(() =>
    import('@/tools/calculators/mil-to-mm/MilToMmConversion').then((mod) => ({
      default: mod.MilToMmConversion,
    })),
  ),
  MinuteConverter: lazyTool(() =>
    import('@/tools/calculators/minute-converter/MinuteConverter').then((mod) => ({
      default: mod.MinuteConverter,
    })),
  ),
  MinutesToDaysCalculator: lazyTool(() =>
    import('@/tools/calculators/minutes-to-days/MinutesToDaysCalculator').then((mod) => ({
      default: mod.MinutesToDaysCalculator,
    })),
  ),
  MinutesToDecimalCalculator: lazyTool(() =>
    import('@/tools/calculators/minutes-to-decimal/MinutesToDecimalCalculator').then((mod) => ({
      default: mod.MinutesToDecimalCalculator,
    })),
  ),
  MinutesToSecondsConverter: lazyTool(() =>
    import('@/tools/calculators/minutes-to-seconds/MinutesToSecondsConverter').then((mod) => ({
      default: mod.MinutesToSecondsConverter,
    })),
  ),
  MinutesToYearsConversion: lazyTool(() =>
    import('@/tools/calculators/minutes-to-years/MinutesToYearsConversion').then((mod) => ({
      default: mod.MinutesToYearsConversion,
    })),
  ),
  MonthsToYearsCalculator: lazyTool(() =>
    import('@/tools/calculators/months-to-years/MonthsToYearsCalculator').then((mod) => ({
      default: mod.MonthsToYearsCalculator,
    })),
  ),
  MpaConversion: lazyTool(() =>
    import('@/tools/calculators/mpa-conversion/MpaConversion').then((mod) => ({
      default: mod.MpaConversion,
    })),
  ),
  MpaToPsiConversion: lazyTool(() =>
    import('@/tools/calculators/mpa-to-psi/MpaToPsiConversion').then((mod) => ({
      default: mod.MpaToPsiConversion,
    })),
  ),
  MpaToPsigConversion: lazyTool(() =>
    import('@/tools/calculators/mpa-to-psig/MpaToPsigConversion').then((mod) => ({
      default: mod.MpaToPsigConversion,
    })),
  ),
  MsToSecondsConverter: lazyTool(() =>
    import('@/tools/calculators/ms-to-seconds/MsToSecondsConverter').then((mod) => ({
      default: mod.MsToSecondsConverter,
    })),
  ),
  SecondsConverter: lazyTool(() =>
    import('@/tools/calculators/seconds-converter/SecondsConverter').then((mod) => ({
      default: mod.SecondsConverter,
    })),
  ),
  SecondsToDaysConverter: lazyTool(() =>
    import('@/tools/calculators/seconds-to-days/SecondsToDaysConverter').then((mod) => ({
      default: mod.SecondsToDaysConverter,
    })),
  ),
  SecondsToHoursConverter: lazyTool(() =>
    import('@/tools/calculators/seconds-to-hours/SecondsToHoursConverter').then((mod) => ({
      default: mod.SecondsToHoursConverter,
    })),
  ),
  SecondsToMinutesConverter: lazyTool(() =>
    import('@/tools/calculators/seconds-to-minutes/SecondsToMinutesConverter').then((mod) => ({
      default: mod.SecondsToMinutesConverter,
    })),
  ),
  SecondsToYearsConversion: lazyTool(() =>
    import('@/tools/calculators/seconds-to-years/SecondsToYearsConversion').then((mod) => ({
      default: mod.SecondsToYearsConversion,
    })),
  ),
  SquareCmToSquareMmConverter: lazyTool(() =>
    import('@/tools/calculators/square-cm-to-square-mm/SquareCmToSquareMmConverter').then((mod) => ({
      default: mod.SquareCmToSquareMmConverter,
    })),
  ),
  SquareFeetConverter: lazyTool(() =>
    import('@/tools/calculators/square-feet-converter/SquareFeetConverter').then((mod) => ({
      default: mod.SquareFeetConverter,
    })),
  ),
  SquareFeetToAcresCalculator: lazyTool(() =>
    import('@/tools/calculators/square-feet-to-acres/SquareFeetToAcresCalculator').then((mod) => ({
      default: mod.SquareFeetToAcresCalculator,
    })),
  ),
  SquareFootageCalculator: lazyTool(() =>
    import('@/tools/calculators/square-footage/SquareFootageCalculator').then((mod) => ({
      default: mod.SquareFootageCalculator,
    })),
  ),
  SquareInchToSquareFootConverter: lazyTool(() =>
    import('@/tools/calculators/square-inch-to-square-foot/SquareInchToSquareFootConverter').then(
      (mod) => ({
        default: mod.SquareInchToSquareFootConverter,
      }),
    ),
  ),
  SquareMeterConverter: lazyTool(() =>
    import('@/tools/calculators/square-meter-converter/SquareMeterConverter').then((mod) => ({
      default: mod.SquareMeterConverter,
    })),
  ),
  SquareMetersToSquareFeetConverter: lazyTool(() =>
    import(
      '@/tools/calculators/square-meters-to-square-feet/SquareMetersToSquareFeetConverter'
    ).then((mod) => ({
      default: mod.SquareMetersToSquareFeetConverter,
    })),
  ),
  SquareMilesToSquareKmConverter: lazyTool(() =>
    import(
      '@/tools/calculators/square-miles-to-square-km/SquareMilesToSquareKmConverter'
    ).then((mod) => ({
      default: mod.SquareMilesToSquareKmConverter,
    })),
  ),
  SquareYardConverter: lazyTool(() =>
    import('@/tools/calculators/square-yard-converter/SquareYardConverter').then((mod) => ({
      default: mod.SquareYardConverter,
    })),
  ),
  StoneToKgConverter: lazyTool(() =>
    import('@/tools/calculators/stone-to-kg/StoneToKgConverter').then((mod) => ({
      default: mod.StoneToKgConverter,
    })),
  ),
  StoneToLbsConverter: lazyTool(() =>
    import('@/tools/calculators/stone-to-lbs/StoneToLbsConverter').then((mod) => ({
      default: mod.StoneToLbsConverter,
    })),
  ),
  TbspToGramsConverter: lazyTool(() =>
    import('@/tools/calculators/tbsp-to-grams/TbspToGramsConverter').then((mod) => ({
      default: mod.TbspToGramsConverter,
    })),
  ),
  TbspToMlConverter: lazyTool(() =>
    import('@/tools/calculators/tbsp-to-ml/TbspToMlConverter').then((mod) => ({
      default: mod.TbspToMlConverter,
    })),
  ),
  TspToGramsConverter: lazyTool(() =>
    import('@/tools/calculators/tsp-to-grams/TspToGramsConverter').then((mod) => ({
      default: mod.TspToGramsConverter,
    })),
  ),
  TspToMlConverter: lazyTool(() =>
    import('@/tools/calculators/tsp-to-ml/TspToMlConverter').then((mod) => ({
      default: mod.TspToMlConverter,
    })),
  ),
  WeeksToMonthsCalculator: lazyTool(() =>
    import('@/tools/calculators/weeks-to-months/WeeksToMonthsCalculator').then((mod) => ({
      default: mod.WeeksToMonthsCalculator,
    })),
  ),
  WeeksToYearsConverter: lazyTool(() =>
    import('@/tools/calculators/weeks-to-years/WeeksToYearsConverter').then((mod) => ({
      default: mod.WeeksToYearsConverter,
    })),
  ),
  YardConversionCalculator: lazyTool(() =>
    import('@/tools/calculators/yard-conversion/YardConversionCalculator').then((mod) => ({
      default: mod.YardConversionCalculator,
    })),
  ),
  YardToMeterConverter: lazyTool(() =>
    import('@/tools/calculators/yard-to-meter/YardToMeterConverter').then((mod) => ({
      default: mod.YardToMeterConverter,
    })),
  ),
  YardToMileConverter: lazyTool(() =>
    import('@/tools/calculators/yard-to-mile/YardToMileConverter').then((mod) => ({
      default: mod.YardToMileConverter,
    })),
  ),
  NmConverter: lazyTool(() =>
    import('@/tools/calculators/nm-converter/NmConverter').then((mod) => ({
      default: mod.NmConverter,
    })),
  ),
  NmToMConverter: lazyTool(() =>
    import('@/tools/calculators/nm-to-m/NmToMConverter').then((mod) => ({
      default: mod.NmToMConverter,
    })),
  ),
  KnotsToKphConverter: lazyTool(() =>
    import('@/tools/calculators/knots-to-kph/KnotsToKphConverter').then((mod) => ({
      default: mod.KnotsToKphConverter,
    })),
  ),
  TemperatureConversionCalculator: lazyTool(() =>
    import('@/tools/calculators/temperature/TemperatureConversionCalculator').then((mod) => ({
      default: mod.TemperatureConversionCalculator,
    })),
  ),
  AdditionalFundsNeededCalculator: lazyTool(() =>
    import('@/tools/calculators/additional-funds-needed/AdditionalFundsNeededCalculator').then(
      (mod) => ({
        default: mod.AdditionalFundsNeededCalculator,
      }),
    ),
  ),
  AbsencePercentageCalculator: lazyTool(() =>
    import('@/tools/calculators/absence-percentage/AbsencePercentageCalculator').then((mod) => ({
      default: mod.AbsencePercentageCalculator,
    })),
  ),
  AccumulatedDepreciationCalculator: lazyTool(() =>
    import('@/tools/calculators/accumulated-depreciation/AccumulatedDepreciationCalculator').then(
      (mod) => ({
        default: mod.AccumulatedDepreciationCalculator,
      })
    )
  ),
  CarDepreciationCalculator: lazyTool(() =>
    import('@/tools/calculators/car-depreciation/CarDepreciationCalculator').then(
      (mod) => ({
        default: mod.CarDepreciationCalculator,
      }),
    ),
  ),
  AttritionRateCalculator: lazyTool(() =>
    import('@/tools/calculators/attrition-rate/AttritionRateCalculator').then((mod) => ({
      default: mod.AttritionRateCalculator,
    })),
  ),
  BusinessLoanCalculator: lazyTool(() =>
    import('@/tools/calculators/business-loan/BusinessLoanCalculator').then((mod) => ({
      default: mod.BusinessLoanCalculator,
    })),
  ),
  AccountingProfitCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/accounting-profit/AccountingProfitCalculator'
    ).then((mod) => ({
      default: mod.AccountingProfitCalculator,
    })),
  ),
  ProfitCalculator: lazyTool(() =>
    import('@/tools/calculators/profit/ProfitCalculator').then((mod) => ({
      default: mod.ProfitCalculator,
    })),
  ),
  EconomicProfitCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/economic-profit/EconomicProfitCalculator'
    ).then((mod) => ({
      default: mod.EconomicProfitCalculator,
    })),
  ),
  EvToSalesCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/ev-to-sales/EvToSalesCalculator'
    ).then((mod) => ({
      default: mod.EvToSalesCalculator,
    })),
  ),
  PriceToSalesRatioCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/price-to-sales-ratio/PriceToSalesRatioCalculator'
    ).then((mod) => ({
      default: mod.PriceToSalesRatioCalculator,
    })),
  ),
  ProfitabilityIndexCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/profitability-index/ProfitabilityIndexCalculator'
    ).then((mod) => ({
      default: mod.ProfitabilityIndexCalculator,
    })),
  ),
  RevenueCalculator: lazyTool(() =>
    import('@/tools/calculators/revenue/RevenueCalculator').then((mod) => ({
      default: mod.RevenueCalculator,
    })),
  ),
  RevenueGrowthCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/revenue-growth/RevenueGrowthCalculator'
    ).then((mod) => ({
      default: mod.RevenueGrowthCalculator,
    })),
  ),
  RevenuePerEmployeeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/revenue-per-employee/RevenuePerEmployeeCalculator'
    ).then((mod) => ({
      default: mod.RevenuePerEmployeeCalculator,
    })),
  ),
  RoasCalculator: lazyTool(() =>
    import('@/tools/calculators/roas/RoasCalculator').then((mod) => ({
      default: mod.RoasCalculator,
    })),
  ),
  RoceCalculator: lazyTool(() =>
    import('@/tools/calculators/roce/RoceCalculator').then((mod) => ({
      default: mod.RoceCalculator,
    })),
  ),
  RoiCalculator: lazyTool(() =>
    import('@/tools/calculators/roi/RoiCalculator').then((mod) => ({
      default: mod.RoiCalculator,
    })),
  ),

  SaagCalculator: lazyTool(() =>
    import('@/tools/calculators/saag/SaagCalculator').then((mod) => ({
      default: mod.SaagCalculator,
    })),
  ),
  SaasLifetimeValueCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/saas-lifetime-value/SaasLifetimeValueCalculator'
    ).then((mod) => ({
      default: mod.SaasLifetimeValueCalculator,
    })),
  ),
  SafetyStockCalculator: lazyTool(() =>
    import('@/tools/calculators/safety-stock/SafetyStockCalculator').then((mod) => ({
      default: mod.SafetyStockCalculator,
    })),
  ),
  StockCalculator: lazyTool(() =>
    import('@/tools/calculators/stock/StockCalculator').then((mod) => ({
      default: mod.StockCalculator,
    })),
  ),
  StockAverageCalculator: lazyTool(() =>
    import('@/tools/calculators/stock-average/StockAverageCalculator').then(
      (mod) => ({
        default: mod.StockAverageCalculator,
      }),
    ),
  ),
  StockSplitCalculator: lazyTool(() =>
    import('@/tools/calculators/stock-split/StockSplitCalculator').then(
      (mod) => ({
        default: mod.StockSplitCalculator,
      }),
    ),
  ),
  CommercialLeaseCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/commercial-lease/CommercialLeaseCalculator'
    ).then((mod) => ({
      default: mod.CommercialLeaseCalculator,
    })),
  ),
  CommissionCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/commission/CommissionCalculator'
    ).then((mod) => ({
      default: mod.CommissionCalculator,
    })),
  ),
  CommuteCalculator: lazyTool(() =>
    import('@/tools/calculators/commute/CommuteCalculator').then((mod) => ({
      default: mod.CommuteCalculator,
    })),
  ),
  SalesCommissionCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/sales-commission/SalesCommissionCalculator'
    ).then((mod) => ({
      default: mod.SalesCommissionCalculator,
    })),
  ),
  SalesCalculator: lazyTool(() =>
    import('@/tools/calculators/sales/SalesCalculator').then((mod) => ({
      default: mod.SalesCalculator,
    })),
  ),
  TrueCostOfRealEstateCommissionCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/true-cost-real-estate-commission/TrueCostRealEstateCommissionCalculator'
    ).then((mod) => ({
      default: mod.TrueCostOfRealEstateCommissionCalculator,
    })),
  ),
  SellThroughRateCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/sell-through-rate/SellThroughRateCalculator'
    ).then((mod) => ({
      default: mod.SellThroughRateCalculator,
    })),
  ),
  SimpleInterestCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/simple-interest/SimpleInterestCalculator'
    ).then((mod) => ({
      default: mod.SimpleInterestCalculator,
    })),
  ),
  SpermAnalysisCalculator: lazyTool(() =>
    import('@/tools/calculators/sperm-analysis/SpermAnalysisCalculator').then((mod) => ({
      default: mod.SpermAnalysisCalculator,
    })),
  ),
  SpendingMultiplierCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/spending-multiplier/SpendingMultiplierCalculator'
    ).then((mod) => ({
      default: mod.SpendingMultiplierCalculator,
    })),
  ),
  SinkingFundCalculator: lazyTool(() =>
    import('@/tools/calculators/sinking-fund/SinkingFundCalculator').then((mod) => ({
      default: mod.SinkingFundCalculator,
    })),
  ),
  SipCalculator: lazyTool(() =>
    import('@/tools/calculators/sip/SipCalculator').then((mod) => ({
      default: mod.SipCalculator,
    })),
  ),
  SipLumpsumCalculator: lazyTool(() =>
    import('@/tools/calculators/sip-lumpsum/SipLumpsumCalculator').then(
      (mod) => ({
        default: mod.SipLumpsumCalculator,
      }),
    ),
  ),
  SixMinuteWalkTestCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/six-minute-walk-test/SixMinuteWalkTestCalculator'
    ).then((mod) => ({
      default: mod.SixMinuteWalkTestCalculator,
    })),
  ),
  SocialSecurityCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/social-security/SocialSecurityCalculator'
    ).then((mod) => ({
      default: mod.SocialSecurityCalculator,
    })),
  ),
  StampDutyLandTaxUkCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/stamp-duty-land-tax-uk/StampDutyLandTaxUkCalculator'
    ).then((mod) => ({
      default: mod.StampDutyLandTaxUkCalculator,
    })),
  ),
  SmokersCtcCalculator: lazyTool(() =>
    import('@/tools/calculators/smokers-ctc/SmokersCtcCalculator').then((mod) => ({
      default: mod.SmokersCtcCalculator,
    })),
  ),
  SnapScoreCalculator: lazyTool(() =>
    import('@/tools/calculators/snap-score/SnapScoreCalculator').then((mod) => ({
      default: mod.SnapScoreCalculator,
    })),
  ),
  TenureCalculator: lazyTool(() =>
    import('@/tools/calculators/tenure/TenureCalculator').then((mod) => ({
      default: mod.TenureCalculator,
    })),
  ),
  TestosteroneEstradiolRatioCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/testosterone-estradiol-ratio/TestosteroneEstradiolRatioCalculator'
    ).then((mod) => ({
      default: mod.TestosteroneEstradiolRatioCalculator,
    })),
  ),
  TimeValueOfMoneyCalculator: lazyTool(() =>
    import('@/tools/calculators/time-value-of-money/TimeValueOfMoneyCalculator').then((mod) => ({
      default: mod.TimeValueOfMoneyCalculator,
    })),
  ),
  TimeOfDeathCalculator: lazyTool(() =>
    import('@/tools/calculators/time-of-death/TimeOfDeathCalculator').then((mod) => ({
      default: mod.TimeOfDeathCalculator,
    })),
  ),
  TinettiCalculator: lazyTool(() =>
    import('@/tools/calculators/tinetti/TinettiCalculator').then((mod) => ({
      default: mod.TinettiCalculator,
    })),
  ),
  TidalVolumeCalculator: lazyTool(() =>
    import('@/tools/calculators/tidal-volume/TidalVolumeCalculator').then((mod) => ({
      default: mod.TidalVolumeCalculator,
    })),
  ),
  TiradsCalculator: lazyTool(() =>
    import('@/tools/calculators/ti-rads/TiradsCalculator').then((mod) => ({
      default: mod.TiradsCalculator,
    })),
  ),
  TtkgCalculator: lazyTool(() =>
    import('@/tools/calculators/ttkg/TtkgCalculator').then((mod) => ({
      default: mod.TtkgCalculator,
    })),
  ),
  TtmCalculator: lazyTool(() =>
    import('@/tools/calculators/ttm/TtmCalculator').then((mod) => ({
      default: mod.TtmCalculator,
    })),
  ),
  TreynorRatioCalculator: lazyTool(() =>
    import('@/tools/calculators/treynor-ratio/TreynorRatioCalculator').then(
      (mod) => ({
        default: mod.TreynorRatioCalculator,
      }),
    ),
  ),
  TurnoverRateCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/turnover-rate/TurnoverRateCalculator'
    ).then((mod) => ({
      default: mod.TurnoverRateCalculator,
    })),
  ),
  WebsiteAdRevenueCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/website-ad-revenue/WebsiteAdRevenueCalculator'
    ).then((mod) => ({
      default: mod.WebsiteAdRevenueCalculator,
    })),
  ),
  MarginalRevenueCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/marginal-revenue/MarginalRevenueCalculator'
    ).then((mod) => ({
      default: mod.MarginalRevenueCalculator,
    })),
  ),
  WeddingBudgetCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/wedding-budget/WeddingBudgetCalculator'
    ).then((mod) => ({
      default: mod.WeddingBudgetCalculator,
    })),
  ),
  WeekOverWeekCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/week-over-week/WeekOverWeekCalculator'
    ).then((mod) => ({
      default: mod.WeekOverWeekCalculator,
    })),
  ),
  SoftwareContractValueCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/software-contract-value/SoftwareContractValueCalculator'
    ).then((mod) => ({
      default: mod.SoftwareContractValueCalculator,
    })),
  ),
  SortinoRatioCalculator: lazyTool(() =>
    import('@/tools/calculators/sortino-ratio/SortinoRatioCalculator').then((mod) => ({
      default: mod.SortinoRatioCalculator,
    })),
  ),
  YearOverYearGrowthCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/year-over-year-growth/YearOverYearGrowthCalculator'
    ).then((mod) => ({
      default: mod.YearOverYearGrowthCalculator,
    })),
  ),
  YoutubeMoneyCalculator: lazyTool(() =>
    import('@/tools/calculators/youtube-money/YoutubeMoneyCalculator').then((mod) => ({
      default: mod.YoutubeMoneyCalculator,
    })),
  ),
  AnnualSalaryCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/annual-salary/AnnualSalaryCalculator'
    ).then((mod) => ({
      default: mod.AnnualSalaryCalculator,
    })),
  ),
  AnnualIncomeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/annual-income/AnnualIncomeCalculator'
    ).then((mod) => ({
      default: mod.AnnualIncomeCalculator,
    })),
  ),
  AnnualPayCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/annual-pay/AnnualPayCalculator'
    ).then((mod) => ({
      default: mod.AnnualPayCalculator,
    })),
  ),
  AnnualSalaryPerHourCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/annual-salary-per-hour/AnnualSalaryPerHourCalculator'
    ).then((mod) => ({
      default: mod.AnnualSalaryPerHourCalculator,
    })),
  ),
  AnnualToMonthlySalaryCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/annual-to-monthly-salary/AnnualToMonthlySalaryCalculator'
    ).then((mod) => ({
      default: mod.AnnualToMonthlySalaryCalculator,
    })),
  ),
  AnnualizedRateOfReturnCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/annualized-rate-of-return/AnnualizedRateOfReturnCalculator'
    ).then((mod) => ({
      default: mod.AnnualizedRateOfReturnCalculator,
    })),
  ),
  AppreciationCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/appreciation/AppreciationCalculator'
    ).then((mod) => ({
      default: mod.AppreciationCalculator,
    })),
  ),
  AnnualizedReturnCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/annualized-return/AnnualizedReturnCalculator'
    ).then((mod) => ({
      default: mod.AnnualizedReturnCalculator,
    })),
  ),
  AprCalculator: lazyTool(() =>
    import('@/tools/calculators/apr/AprCalculator').then((mod) => ({
      default: mod.AprCalculator,
    })),
  ),
  ApyCalculator: lazyTool(() =>
    import('@/tools/calculators/apy/ApyCalculator').then((mod) => ({
      default: mod.ApyCalculator,
    })),
  ),
  BalanceTransferCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/balance-transfer/BalanceTransferCalculator'
    ).then((mod) => ({
      default: mod.BalanceTransferCalculator,
    })),
  ),
  BalloonPaymentCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/balloon-payment/BalloonPaymentCalculator'
    ).then((mod) => ({
      default: mod.BalloonPaymentCalculator,
    })),
  ),
  BasisPointCalculator: lazyTool(() =>
    import('@/tools/calculators/basis-point/BasisPointCalculator').then((mod) => ({
      default: mod.BasisPointCalculator,
    })),
  ),
  BbtCalculator: lazyTool(() =>
    import('@/tools/calculators/bbt/BbtCalculator').then((mod) => ({
      default: mod.BbtCalculator,
    })),
  ),
  AaGradientCalculator: lazyTool(() =>
    import('@/tools/calculators/aa-gradient/AaGradientCalculator').then((mod) => ({
      default: mod.AaGradientCalculator,
    })),
  ),
  AbiCalculator: lazyTool(() =>
    import('@/tools/calculators/abi/AbiCalculator').then((mod) => ({
      default: mod.AbiCalculator,
    })),
  ),
  AbsiCalculator: lazyTool(() =>
    import('@/tools/calculators/absi/AbsiCalculator').then((mod) => ({
      default: mod.AbsiCalculator,
    })),
  ),
  AbsoluteEosinophilCountCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/absolute-eosinophil-count/AbsoluteEosinophilCountCalculator'
    ).then((mod) => ({
      default: mod.AbsoluteEosinophilCountCalculator,
    })),
  ),
  AbsoluteLymphocyteCountCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/absolute-lymphocyte-count/AbsoluteLymphocyteCountCalculator'
    ).then((mod) => ({
      default: mod.AbsoluteLymphocyteCountCalculator,
    })),
  ),
  AbsoluteReticulocyteCountCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/absolute-reticulocyte-count/AbsoluteReticulocyteCountCalculator'
    ).then((mod) => ({
      default: mod.AbsoluteReticulocyteCountCalculator,
    })),
  ),
  AddedSugarIntakeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/added-sugar-intake/AddedSugarIntakeCalculator'
    ).then((mod) => ({
      default: mod.AddedSugarIntakeCalculator,
    })),
  ),
  AdderallDosageCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/adderall-dosage/AdderallDosageCalculator'
    ).then((mod) => ({
      default: mod.AdderallDosageCalculator,
    })),
  ),
  AdjustedAgeCalculator: lazyTool(() =>
    import('@/tools/calculators/adjusted-age/AdjustedAgeCalculator').then(
      (mod) => ({
        default: mod.AdjustedAgeCalculator,
      }),
    ),
  ),
  AdjustedBodyWeightCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/adjusted-body-weight/AdjustedBodyWeightCalculator'
    ).then((mod) => ({
      default: mod.AdjustedBodyWeightCalculator,
    })),
  ),
  AdrenalWashoutCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/adrenal-washout/AdrenalWashoutCalculator'
    ).then((mod) => ({
      default: mod.AdrenalWashoutCalculator,
    })),
  ),
  AgeAdjustedDDimerCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/age-adjusted-d-dimer/AgeAdjustedDDimerCalculator'
    ).then((mod) => ({
      default: mod.AgeAdjustedDDimerCalculator,
    })),
  ),
  AlbuminCreatinineRatioCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/albumin-creatinine-ratio/AlbuminCreatinineRatioCalculator'
    ).then((mod) => ({
      default: mod.AlbuminCreatinineRatioCalculator,
    })),
  ),
  AlbuminGlobulinRatioCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/albumin-globulin-ratio/AlbuminGlobulinRatioCalculator'
    ).then((mod) => ({
      default: mod.AlbuminGlobulinRatioCalculator,
    })),
  ),
  AlcoholUnitCalculator: lazyTool(() =>
    import('@/tools/calculators/alcohol-unit/AlcoholUnitCalculator').then(
      (mod) => ({
        default: mod.AlcoholUnitCalculator,
      }),
    ),
  ),
  AlvaradoScoreCalculator: lazyTool(() =>
    import('@/tools/calculators/alvarado-score/AlvaradoScoreCalculator').then(
      (mod) => ({
        default: mod.AlvaradoScoreCalculator,
      }),
    ),
  ),
  AleveDosageCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/aleve-dosage/AleveDosageCalculator'
    ).then((mod) => ({
      default: mod.AleveDosageCalculator,
    })),
  ),
  AllowableBloodLossCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/allowable-blood-loss/AllowableBloodLossCalculator'
    ).then((mod) => ({
      default: mod.AllowableBloodLossCalculator,
    })),
  ),
  BabyEyeColorCalculator: lazyTool(() =>
    import('@/tools/calculators/baby-eye-color/BabyEyeColorCalculator').then(
      (mod) => ({
        default: mod.BabyEyeColorCalculator,
      }),
    ),
  ),
  BabyFormulaCalculator: lazyTool(() =>
    import('@/tools/calculators/baby-formula/BabyFormulaCalculator').then(
      (mod) => ({
        default: mod.BabyFormulaCalculator,
      }),
    ),
  ),
  BabyPercentileCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/baby-percentile/BabyPercentileCalculator'
    ).then((mod) => ({
      default: mod.BabyPercentileCalculator,
    })),
  ),
  BabysMilkIntakeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/babys-milk-intake/BabysMilkIntakeCalculator'
    ).then((mod) => ({
      default: mod.BabysMilkIntakeCalculator,
    })),
  ),
  BaiCalculator: lazyTool(() =>
    import('@/tools/calculators/bai/BaiCalculator').then((mod) => ({
      default: mod.BaiCalculator,
    })),
  ),
  BalusterCalculator: lazyTool(() =>
    import('@/tools/calculators/baluster/BalusterCalculator').then((mod) => ({
      default: mod.BalusterCalculator,
    })),
  ),
  BeamDeflectionCalculator: lazyTool(() =>
    import('@/tools/calculators/beam-deflection/BeamDeflectionCalculator').then(
      (mod) => ({
        default: mod.BeamDeflectionCalculator,
      }),
    ),
  ),
  BeamLoadCalculator: lazyTool(() =>
    import('@/tools/calculators/beam-load/BeamLoadCalculator').then((mod) => ({
      default: mod.BeamLoadCalculator,
    })),
  ),
  BeamLoadQuizCalculator: lazyTool(() =>
    import('@/tools/calculators/beam-load-quiz/BeamLoadQuizCalculator').then(
      (mod) => ({
        default: mod.BeamLoadQuizCalculator,
      }),
    ),
  ),
  BriCalculator: lazyTool(() =>
    import('@/tools/calculators/bri-body-roundness/BriCalculator').then((mod) => ({
      default: mod.BriCalculator,
    })),
  ),
  WaistToHipRatioCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/waist-to-hip/WaistToHipRatioCalculator'
    ).then((mod) => ({
      default: mod.WaistToHipRatioCalculator,
    })),
  ),
  WaistToHeightRatioCalculator: lazyTool(() =>
    import('@/tools/calculators/waist-to-height/WhtrCalculator').then((mod) => ({
      default: mod.WaistToHeightRatioCalculator,
    })),
  ),
  PlasmaOsmolalityCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/plasma-osmolality/PlasmaOsmolalityCalculator'
    ).then((mod) => ({
      default: mod.PlasmaOsmolalityCalculator,
    })),
  ),
  SerumOsmolalityCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/serum-osmolality/SerumOsmolalityCalculator'
    ).then((mod) => ({
      default: mod.SerumOsmolalityCalculator,
    })),
  ),
  PonderalIndexCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/ponderal-index/PonderalIndexCalculator'
    ).then((mod) => ({
      default: mod.PonderalIndexCalculator,
    })),
  ),
  WeightLossPercentageCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/weight-loss-percentage/WeightLossPercentageCalculator'
    ).then((mod) => ({
      default: mod.WeightLossPercentageCalculator,
    })),
  ),
  WintersFormulaCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/winters-formula/WintersFormulaCalculator'
    ).then((mod) => ({
      default: mod.WintersFormulaCalculator,
    })),
  ),
  WaterIntakeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/water-intake/WaterIntakeCalculator'
    ).then((mod) => ({
      default: mod.WaterIntakeCalculator,
    })),
  ),
  RfmCalculator: lazyTool(() =>
    import('@/tools/calculators/rfm/RfmCalculator').then((mod) => ({
      default: mod.RfmCalculator,
    })),
  ),
  LdlCalculator: lazyTool(() =>
    import('@/tools/calculators/ldl/LdlCalculator').then((mod) => ({
      default: mod.LdlCalculator,
    })),
  ),
  VldlCalculator: lazyTool(() =>
    import('@/tools/calculators/vldl/VldlCalculator').then((mod) => ({
      default: mod.VldlCalculator,
    })),
  ),
  LeanBodyMassCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/lean-body-mass/LeanBodyMassCalculator'
    ).then((mod) => ({
      default: mod.LeanBodyMassCalculator,
    })),
  ),
  NlrCalculator: lazyTool(() =>
    import('@/tools/calculators/nlr/NlrCalculator').then((mod) => ({
      default: mod.NlrCalculator,
    })),
  ),
  TransferrinSaturationCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/transferrin-saturation/TransferrinSaturationCalculator'
    ).then((mod) => ({
      default: mod.TransferrinSaturationCalculator,
    })),
  ),
  OverweightCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/overweight/OverweightCalculator'
    ).then((mod) => ({
      default: mod.OverweightCalculator,
    })),
  ),
  TotalBodyWaterCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/total-body-water/TotalBodyWaterCalculator'
    ).then((mod) => ({
      default: mod.TotalBodyWaterCalculator,
    })),
  ),
  BeeCalculator: lazyTool(() =>
    import('@/tools/calculators/bee-calculator/BeeCalculator').then((mod) => ({
      default: mod.BeeCalculator,
    })),
  ),
  BeltSizeCalculator: lazyTool(() =>
    import('@/tools/calculators/belt-size/BeltSizeCalculator').then((mod) => ({
      default: mod.BeltSizeCalculator,
    })),
  ),
  BikiniCalculator: lazyTool(() =>
    import('@/tools/calculators/bikini/BikiniCalculator').then((mod) => ({
      default: mod.BikiniCalculator,
    })),
  ),
  BraSizeCalculator: lazyTool(() =>
    import('@/tools/calculators/bra-size/BraSizeCalculator').then((mod) => ({
      default: mod.BraSizeCalculator,
    })),
  ),
  BenadrylDosageCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/benadryl-dosage/BenadrylDosageCalculator'
    ).then((mod) => ({
      default: mod.BenadrylDosageCalculator,
    })),
  ),
  BenzodiazepineConversionCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/benzodiazepine-conversion/BenzodiazepineConversionCalculator'
    ).then((mod) => ({
      default: mod.BenzodiazepineConversionCalculator,
    })),
  ),
  BloodDonorCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/blood-donor/BloodDonorCalculator'
    ).then((mod) => ({
      default: mod.BloodDonorCalculator,
    })),
  ),
  BloodTypeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/blood-type/BloodTypeCalculator'
    ).then((mod) => ({
      default: mod.BloodTypeCalculator,
    })),
  ),
  BloodVolumeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/blood-volume/BloodVolumeCalculator'
    ).then((mod) => ({
      default: mod.BloodVolumeCalculator,
    })),
  ),
  BodyFrameSizeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/body-frame-size/BodyFrameSizeCalculator'
    ).then((mod) => ({
      default: mod.BodyFrameSizeCalculator,
    })),
  ),
  BodyShapeCalculator: lazyTool(() =>
    import('@/tools/calculators/body-shape/BodyShapeCalculator').then((mod) => ({
      default: mod.BodyShapeCalculator,
    })),
  ),
  BodySurfaceAreaCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/body-surface-area/BodySurfaceAreaCalculator'
    ).then((mod) => ({
      default: mod.BodySurfaceAreaCalculator,
    })),
  ),
  BodyTypeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/body-type/BodyTypeCalculator'
    ).then((mod) => ({
      default: mod.BodyTypeCalculator,
    })),
  ),
  BoardAndBattenCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/board-and-batten/BoardAndBattenCalculator'
    ).then((mod) => ({
      default: mod.BoardAndBattenCalculator,
    })),
  ),
  BoardOnBoardFenceCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/board-on-board-fence/BoardOnBoardFenceCalculator'
    ).then((mod) => ({
      default: mod.BoardOnBoardFenceCalculator,
    })),
  ),
  BodeIndexCalculator: lazyTool(() =>
    import('@/tools/calculators/bode-index/BodeIndexCalculator').then((mod) => ({
      default: mod.BodeIndexCalculator,
    })),
  ),
  BoilerSizeCalculator: lazyTool(() =>
    import('@/tools/calculators/boiler-size/BoilerSizeCalculator').then(
      (mod) => ({
        default: mod.BoilerSizeCalculator,
      }),
    ),
  ),
  BoltTorqueCalculator: lazyTool(() =>
    import('@/tools/calculators/bolt-torque/BoltTorqueCalculator').then(
      (mod) => ({
        default: mod.BoltTorqueCalculator,
      }),
    ),
  ),
  BoxFillCalculator: lazyTool(() =>
    import('@/tools/calculators/box-fill/BoxFillCalculator').then((mod) => ({
      default: mod.BoxFillCalculator,
    })),
  ),
  BrickCalculator: lazyTool(() =>
    import('@/tools/calculators/brick/BrickCalculator').then((mod) => ({
      default: mod.BrickCalculator,
    })),
  ),
  BsaCalculator: lazyTool(() =>
    import('@/tools/calculators/bsa/BsaCalculator').then((mod) => ({
      default: mod.BsaCalculator,
    })),
  ),

  BladderVolumeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/bladder-volume/BladderVolumeCalculator'
    ).then((mod) => ({
      default: mod.BladderVolumeCalculator,
    })),
  ),
  IbuprofenDosageCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/ibuprofen-dosage/IbuprofenDosageCalculator'
    ).then((mod) => ({
      default: mod.IbuprofenDosageCalculator,
    })),
  ),
  IchVolumeCalculator: lazyTool(() =>
    import('@/tools/calculators/ich-volume/IchVolumeCalculator').then((mod) => ({
      default: mod.IchVolumeCalculator,
    })),
  ),
  IdealWeightCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/ideal-weight/IdealWeightCalculator'
    ).then((mod) => ({
      default: mod.IdealWeightCalculator,
    })),
  ),
  IvFlowRateCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/iv-flow-rate/IvFlowRateCalculator'
    ).then((mod) => ({
      default: mod.IvFlowRateCalculator,
    })),
  ),
  BetaStockCalculator: lazyTool(() =>
    import('@/tools/calculators/beta-stock/BetaStockCalculator').then((mod) => ({
      default: mod.BetaStockCalculator,
    })),
  ),
  BidensTaxPlanCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/bidens-tax-plan/BidensTaxPlanCalculator'
    ).then((mod) => ({
      default: mod.BidensTaxPlanCalculator,
    })),
  ),
  BidensVaccinePlanCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/bidens-vaccine-plan/BidensVaccinePlanCalculator'
    ).then((mod) => ({
      default: mod.BidensVaccinePlanCalculator,
    })),
  ),
  BirthControlCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/birth-control/BirthControlCalculator'
    ).then((mod) => ({
      default: mod.BirthControlCalculator,
    })),
  ),
  BirthWeightPercentileCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/birth-weight-percentile/BirthWeightPercentileCalculator'
    ).then((mod) => ({
      default: mod.BirthWeightPercentileCalculator,
    })),
  ),
  BlendedRateCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/blended-rate/BlendedRateCalculator'
    ).then((mod) => ({
      default: mod.BlendedRateCalculator,
    })),
  ),
  BmiBodyMassIndexCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/bmi-body-mass-index/BmiBodyMassIndexCalculator'
    ).then((mod) => ({
      default: mod.BmiBodyMassIndexCalculator,
    })),
  ),
  BmiCalculatorForKids: lazyTool(() =>
    import(
      '@/tools/calculators/bmi-kids/BmiKidsCalculator'
    ).then((mod) => ({
      default: mod.BmiKidsCalculator,
    })),
  ),
  BmiCalculatorForTeens: lazyTool(() =>
    import(
      '@/tools/calculators/bmi-teens/BmiTeensCalculator'
    ).then((mod) => ({
      default: mod.BmiTeensCalculator,
    })),
  ),
  BmiForMenCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/bmi-for-men/BmiForMenCalculator'
    ).then((mod) => ({
      default: mod.BmiForMenCalculator,
    })),
  ),
  BmiForWomenCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/bmi-for-women/BmiForWomenCalculator'
    ).then((mod) => ({
      default: mod.BmiForWomenCalculator,
    })),
  ),
  BmiPercentileCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/bmi-percentile/BmiPercentileCalculator'
    ).then((mod) => ({
      default: mod.BmiPercentileCalculator,
    })),
  ),
  BmiWeightLossCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/bmi-weight-loss/BmiWeightLossCalculator'
    ).then((mod) => ({
      default: mod.BmiWeightLossCalculator,
    })),
  ),
  AverageCollectionPeriodCalculator: lazyTool(() =>
    import('@/tools/calculators/average-collection-period/AverageCollectionPeriodCalculator').then((mod) => ({
      default: mod.AverageCollectionPeriodCalculator,
    })),
  ),
  AverageFixedCostCalculator: lazyTool(() =>
    import('@/tools/calculators/average-fixed-cost/AverageFixedCostCalculator').then((mod) => ({
      default: mod.AverageFixedCostCalculator,
    })),
  ),
  AveragePercentageCalculator: lazyTool(() =>
    import('@/tools/calculators/average-percentage/AveragePercentageCalculator').then((mod) => ({
      default: mod.AveragePercentageCalculator,
    })),
  ),
  BounceRateCalculator: lazyTool(() =>
    import('@/tools/calculators/bounce-rate/BounceRateCalculator').then((mod) => ({
      default: mod.BounceRateCalculator,
    })),
  ),
  BradfordFactorCalculator: lazyTool(() =>
    import('@/tools/calculators/bradford-factor/BradfordFactorCalculator').then((mod) => ({
      default: mod.BradfordFactorCalculator,
    })),
  ),
  BreakEvenCalculator: lazyTool(() =>
    import('@/tools/calculators/break-even/BreakEvenCalculator').then((mod) => ({
      default: mod.BreakEvenCalculator,
    })),
  ),
  BishopScoreCalculator: lazyTool(() =>
    import('@/tools/calculators/bishop-score/BishopScoreCalculator').then(
      (mod) => ({
        default: mod.BishopScoreCalculator,
      }),
    ),
  ),
  BreastCancerRecurrenceRiskCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/breast-cancer-recurrence-risk/BreastCancerRecurrenceCalculator'
    ).then((mod) => ({
      default: mod.BreastCancerRecurrenceRiskCalculator,
    })),
  ),
  BreastfeedingCalorieCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/breastfeeding-calorie/BreastfeedingCalorieCalculator'
    ).then((mod) => ({
      default: mod.BreastfeedingCalorieCalculator,
    })),
  ),
  BrexitCalculator: lazyTool(() =>
    import('@/tools/calculators/brexit/BrexitCalculator').then((mod) => ({
      default: mod.BrexitCalculator,
    })),
  ),
  BuildVsBuyCalculator: lazyTool(() =>
    import('@/tools/calculators/build-vs-buy/BuildVsBuyCalculator').then((mod) => ({
      default: mod.BuildVsBuyCalculator,
    })),
  ),
  BunCreatinineRatioCalculator: lazyTool(() =>
    import('@/tools/calculators/bun-creatinine-ratio/BunCreatinineRatioCalculator').then(
      (mod) => ({
        default: mod.BunCreatinineRatioCalculator,
      }),
    ),
  ),
  BurnRateCalculator: lazyTool(() =>
    import('@/tools/calculators/burn-rate/BurnRateCalculator').then((mod) => ({
      default: mod.BurnRateCalculator,
    })),
  ),
  BurndownChartCalculator: lazyTool(() =>
    import('@/tools/calculators/burndown-chart/BurndownChartCalculator').then((mod) => ({
      default: mod.BurndownChartCalculator,
    })),
  ),
  BudgetCalculator: lazyTool(() =>
    import('@/tools/calculators/budget/BudgetCalculator').then((mod) => ({
      default: mod.BudgetCalculator,
    })),
  ),
  BusinessBudgetCalculator: lazyTool(() =>
    import('@/tools/calculators/business-budget/BusinessBudgetCalculator').then((mod) => ({
      default: mod.BusinessBudgetCalculator,
    })),
  ),
  BusinessValuationCalculator: lazyTool(() =>
    import('@/tools/calculators/business-valuation/BusinessValuationCalculator').then((mod) => ({
      default: mod.BusinessValuationCalculator,
    })),
  ),
  CagrCalculator: lazyTool(() =>
    import('@/tools/calculators/cagr/CagrCalculator').then((mod) => ({
      default: mod.CagrCalculator,
    })),
  ),
  Cha2ds2VascCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/cha2ds2-vasc/Cha2ds2VascCalculator'
    ).then((mod) => ({
      default: mod.Cha2ds2VascCalculator,
    })),
  ),
  CvdRiskCalculator: lazyTool(() =>
    import('@/tools/calculators/cvd-risk/CvdRiskCalculator').then((mod) => ({
      default: mod.CvdRiskCalculator,
    })),
  ),
  CalorieCalculator: lazyTool(() =>
    import('@/tools/calculators/calorie/CalorieCalculator').then((mod) => ({
      default: mod.CalorieCalculator,
    })),
  ),
  CalorieIntakeSimpleCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/calorie-intake-simple/CalorieIntakeSimpleCalculator'
    ).then((mod) => ({
      default: mod.CalorieIntakeSimpleCalculator,
    })),
  ),
  CaffeineCalculator: lazyTool(() =>
    import('@/tools/calculators/caffeine/CaffeineCalculator').then((mod) => ({
      default: mod.CaffeineCalculator,
    })),
  ),
  CaloriesBurnedCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/calories-burned/CaloriesBurnedCalculator'
    ).then((mod) => ({
      default: mod.CaloriesBurnedCalculator,
    })),
  ),
  CallOptionCalculator: lazyTool(() =>
    import('@/tools/calculators/call-option/CallOptionCalculator').then(
      (mod) => ({
        default: mod.CallOptionCalculator,
      }),
    ),
  ),
  CapmCalculator: lazyTool(() =>
    import('@/tools/calculators/capm/CapmCalculator').then((mod) => ({
      default: mod.CapmCalculator,
    })),
  ),
  CarbonEquivalentCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/carbon-equivalent/CarbonEquivalentCalculator'
    ).then((mod) => ({
      default: mod.CarbonEquivalentCalculator,
    })),
  ),
  CarpetCalculator: lazyTool(() =>
    import('@/tools/calculators/carpet/CarpetCalculator').then((mod) => ({
      default: mod.CarpetCalculator,
    })),
  ),
  CardiacOutputCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/cardiac-output/CardiacOutputCalculator'
    ).then((mod) => ({
      default: mod.CardiacOutputCalculator,
    })),
  ),
  CardiacIndexCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/cardiac-index/CardiacIndexCalculator'
    ).then((mod) => ({
      default: mod.CardiacIndexCalculator,
    })),
  ),
  CanadianMortgageCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/canadian-mortgage/CanadianMortgageCalculator'
    ).then((mod) => ({
      default: mod.CanadianMortgageCalculator,
    })),
  ),
  MortgageCalculatorUk: lazyTool(() =>
    import('@/tools/calculators/mortgage-uk/MortgageCalculatorUk').then((mod) => ({
      default: mod.MortgageCalculatorUk,
    })),
  ),
  CarInterestCalculator: lazyTool(() =>
    import('@/tools/calculators/car-interest/CarInterestCalculator').then((mod) => ({
      default: mod.CarInterestCalculator,
    })),
  ),
  CarLeaseCalculator: lazyTool(() =>
    import('@/tools/calculators/car-lease/CarLeaseCalculator').then((mod) => ({
      default: mod.CarLeaseCalculator,
    })),
  ),
  LeaseMileageCalculator: lazyTool(() =>
    import('@/tools/calculators/lease-mileage/LeaseMileageCalculator').then((mod) => ({
      default: mod.LeaseMileageCalculator,
    })),
  ),
  CarLoanEmiCalculator: lazyTool(() =>
    import('@/tools/calculators/car-loan-emi/CarLoanEmiCalculator').then((mod) => ({
      default: mod.CarLoanEmiCalculator,
    })),
  ),
  CarpoolingCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/carpooling/CarpoolingCalculator'
    ).then((mod) => ({
      default: mod.CarpoolingCalculator,
    })),
  ),
  CarRefinanceCalculator: lazyTool(() =>
    import('@/tools/calculators/car-refinance/CarRefinanceCalculator').then(
      (mod) => ({
        default: mod.CarRefinanceCalculator,
      })
    ),
  ),
  RefinanceCalculator: lazyTool(() =>
    import('@/tools/calculators/refinance/RefinanceCalculator').then((mod) => ({
      default: mod.RefinanceCalculator,
    })),
  ),
  CarriedInterestCalculator: lazyTool(() =>
    import('@/tools/calculators/carried-interest/CarriedInterestCalculator').then(
      (mod) => ({
        default: mod.CarriedInterestCalculator,
      })
    ),
  ),
  CashBackCalculator: lazyTool(() =>
    import('@/tools/calculators/cash-back/CashBackCalculator').then((mod) => ({
      default: mod.CashBackCalculator,
    })),
  ),
  CashBackOrLowInterestCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/cash-back-or-low-interest/CashBackOrLowInterestCalculator'
    ).then((mod) => ({
      default: mod.CashBackOrLowInterestCalculator,
    })),
  ),
  CashFlowToDebtRatioCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/cash-flow-to-debt-ratio/CashFlowToDebtRatioCalculator'
    ).then((mod) => ({
      default: mod.CashFlowToDebtRatioCalculator,
    })),
  ),
  CashRatioCalculator: lazyTool(() =>
    import('@/tools/calculators/cash-ratio/CashRatioCalculator').then((mod) => ({
      default: mod.CashRatioCalculator,
    })),
  ),
  CerebralPerfusionPressureCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/cerebral-perfusion-pressure/CerebralPerfusionPressureCalculator'
    ).then((mod) => ({
      default: mod.CerebralPerfusionPressureCalculator,
    })),
  ),
  CheckDigitCalculator: lazyTool(() =>
    import('@/tools/calculators/check-digit/CheckDigitCalculator').then(
      (mod) => ({
        default: mod.CheckDigitCalculator,
      }),
    ),
  ),
  CfmCalculator: lazyTool(() =>
    import('@/tools/calculators/cfm/CfmCalculator').then((mod) => ({
      default: mod.CfmCalculator,
    })),
  ),
  ChickenCoopSizeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/chicken-coop-size/ChickenCoopSizeCalculator'
    ).then((mod) => ({
      default: mod.ChickenCoopSizeCalculator,
    })),
  ),
  ChildTaxCreditCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/child-tax-credit/ChildTaxCreditCalculator'
    ).then((mod) => ({
      default: mod.ChildTaxCreditCalculator,
    })),
  ),
  CigaretteCalculator: lazyTool(() =>
    import('@/tools/calculators/cigarette/CigaretteCalculator').then((mod) => ({
      default: mod.CigaretteCalculator,
    })),
  ),
  ClearanceHoleCalculator: lazyTool(() =>
    import('@/tools/calculators/clearance-hole/ClearanceHoleCalculator').then(
      (mod) => ({
        default: mod.ClearanceHoleCalculator,
      }),
    ),
  ),
  CircleSkirtCalculator: lazyTool(() =>
    import('@/tools/calculators/circle-skirt/CircleSkirtCalculator').then(
      (mod) => ({
        default: mod.CircleSkirtCalculator,
      }),
    ),
  ),
  CiwaCalculator: lazyTool(() =>
    import('@/tools/calculators/ciwa/CiwaCalculator').then((mod) => ({
      default: mod.CiwaCalculator,
    })),
  ),
  ClomidOvulationCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/clomid-ovulation/ClomidOvulationCalculator'
    ).then((mod) => ({
      default: mod.ClomidOvulationCalculator,
    })),
  ),
  ChurnRateCalculator: lazyTool(() =>
    import('@/tools/calculators/churn-rate/ChurnRateCalculator').then((mod) => ({
      default: mod.ChurnRateCalculator,
    })),
  ),
  CltvCalculator: lazyTool(() =>
    import('@/tools/calculators/cltv/CltvCalculator').then((mod) => ({
      default: mod.CltvCalculator,
    })),
  ),
  ConceptionCalculator: lazyTool(() =>
    import('@/tools/calculators/conception/ConceptionCalculator').then((mod) => ({
      default: mod.ConceptionCalculator,
    })),
  ),
  ConsultingFeesCalculator: lazyTool(() =>
    import('@/tools/calculators/consulting-fees/ConsultingFeesCalculator').then((mod) => ({
      default: mod.ConsultingFeesCalculator,
    })),
  ),
  ContributionMarginCalculator: lazyTool(() =>
    import('@/tools/calculators/contribution-margin/ContributionMarginCalculator').then((mod) => ({
      default: mod.ContributionMarginCalculator,
    })),
  ),
  ConversionRateCalculator: lazyTool(() =>
    import('@/tools/calculators/conversion-rate/ConversionRateCalculator').then((mod) => ({
      default: mod.ConversionRateCalculator,
    })),
  ),
  CostFunctionCalculator: lazyTool(() =>
    import('@/tools/calculators/cost-function/CostFunctionCalculator').then((mod) => ({
      default: mod.CostFunctionCalculator,
    })),
  ),
  CostOfDoingBusinessCalculator: lazyTool(() =>
    import('@/tools/calculators/cost-of-doing-business/CostOfDoingBusinessCalculator').then((mod) => ({
      default: mod.CostOfDoingBusinessCalculator,
    })),
  ),
  CostOfGoodsSoldCalculator: lazyTool(() =>
    import('@/tools/calculators/cost-of-goods-sold/CostOfGoodsSoldCalculator').then((mod) => ({
      default: mod.CostOfGoodsSoldCalculator,
    })),
  ),
  CostOfEquityCalculator: lazyTool(() =>
    import('@/tools/calculators/cost-of-equity/CostOfEquityCalculator').then((mod) => ({
      default: mod.CostOfEquityCalculator,
    })),
  ),
  CpaCalculator: lazyTool(() =>
    import('@/tools/calculators/cpa/CpaCalculator').then((mod) => ({
      default: mod.CpaCalculator,
    })),
  ),
  CpcAndCpmCalculator: lazyTool(() =>
    import('@/tools/calculators/cpc-and-cpm/CpcAndCpmCalculator').then((mod) => ({
      default: mod.CpcAndCpmCalculator,
    })),
  ),
  CpmCalculator: lazyTool(() =>
    import('@/tools/calculators/cpm/CpmCalculator').then((mod) => ({
      default: mod.CpmCalculator,
    })),
  ),
  CtrCalculator: lazyTool(() =>
    import('@/tools/calculators/ctr/CtrCalculator').then((mod) => ({
      default: mod.CtrCalculator,
    })),
  ),
  CurtainPanelCalculator: lazyTool(() =>
    import('@/tools/calculators/curtain-panel/CurtainPanelCalculator').then(
      (mod) => ({
        default: mod.CurtainPanelCalculator,
      }),
    ),
  ),
  CurtainSizeCalculator: lazyTool(() =>
    import('@/tools/calculators/curtain-size/CurtainSizeCalculator').then(
      (mod) => ({
        default: mod.CurtainSizeCalculator,
      }),
    ),
  ),
  Curb65Calculator: lazyTool(() =>
    import('@/tools/calculators/curb-65/Curb65Calculator').then((mod) => ({
      default: mod.Curb65Calculator,
    })),
  ),
  CustomerAcquisitionCostCalculator: lazyTool(() =>
    import('@/tools/calculators/customer-acquisition-cost/CustomerAcquisitionCostCalculator').then((mod) => ({
      default: mod.CustomerAcquisitionCostCalculator,
    })),
  ),
  CustomerRetentionRateCalculator: lazyTool(() =>
    import('@/tools/calculators/customer-retention-rate/CustomerRetentionRateCalculator').then((mod) => ({
      default: mod.CustomerRetentionRateCalculator,
    })),
  ),
  CyberMondayCalculator: lazyTool(() =>
    import('@/tools/calculators/cyber-monday/CyberMondayCalculator').then(
      (mod) => ({
        default: mod.CyberMondayCalculator,
      }),
    ),
  ),
  DaysOffCalculator: lazyTool(() =>
    import('@/tools/calculators/days-off/DaysOffCalculator').then((mod) => ({
      default: mod.DaysOffCalculator,
    })),
  ),
  DividendDiscountModelCalculator: lazyTool(() =>
    import('@/tools/calculators/dividend-discount-model/DividendDiscountModelCalculator').then(
      (mod) => ({
        default: mod.DividendDiscountModelCalculator,
      })
    )
  ),
  DividendPayoutRatioCalculator: lazyTool(() =>
    import('@/tools/calculators/dividend-payout-ratio/DividendPayoutRatioCalculator').then(
      (mod) => ({
        default: mod.DividendPayoutRatioCalculator,
      })
    )
  ),
  DividendYieldCalculator: lazyTool(() =>
    import('@/tools/calculators/dividend-yield/DividendYieldCalculator').then(
      (mod) => ({
        default: mod.DividendYieldCalculator,
      })
    )
  ),
  DosageCalculator: lazyTool(() =>
    import('@/tools/calculators/dosage/DosageCalculator').then((mod) => ({
      default: mod.DosageCalculator,
    })),
  ),
  DressSizeCalculator: lazyTool(() =>
    import('@/tools/calculators/dress-size/DressSizeCalculator').then(
      (mod) => ({
        default: mod.DressSizeCalculator,
      }),
    ),
  ),
  DirectMaterialPriceVarianceCalculator: lazyTool(() =>
    import('@/tools/calculators/direct-material-price-variance/DirectMaterialPriceVarianceCalculator').then((mod) => ({
      default: mod.DirectMaterialPriceVarianceCalculator,
    })),
  ),
  DupontAnalysisCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/dupont-analysis/DupontAnalysisCalculator'
    ).then((mod) => ({
      default: mod.DupontAnalysisCalculator,
    })),
  ),
  EarningsPerShareCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/earnings-per-share/EarningsPerShareCalculator'
    ).then((mod) => ({
      default: mod.EarningsPerShareCalculator,
    })),
  ),
  EarningsPerShareGrowthCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/earnings-per-share-growth/EarningsPerShareGrowthCalculator'
    ).then((mod) => ({
      default: mod.EarningsPerShareGrowthCalculator,
    })),
  ),
  EarCalculator: lazyTool(() =>
    import('@/tools/calculators/ear/EarCalculator').then((mod) => ({
      default: mod.EarCalculator,
    })),
  ),
  EarlyLoanPayoffCalculator: lazyTool(() =>
    import('@/tools/calculators/early-loan-payoff/EarlyLoanPayoffCalculator').then(
      (mod) => ({
        default: mod.EarlyLoanPayoffCalculator,
      })
    )
  ),
  EarlyRetirementCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/early-retirement/EarlyRetirementCalculator'
    ).then((mod) => ({
      default: mod.EarlyRetirementCalculator,
    })),
  ),
  EbitCalculator: lazyTool(() =>
    import('@/tools/calculators/ebit/EbitCalculator').then((mod) => ({
      default: mod.EbitCalculator,
    })),
  ),
  EbitdaCalculator: lazyTool(() =>
    import('@/tools/calculators/ebitda/EbitdaCalculator').then((mod) => ({
      default: mod.EbitdaCalculator,
    })),
  ),
  EbitdaMultipleCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/ebitda-multiple/EbitdaMultipleCalculator'
    ).then((mod) => ({
      default: mod.EbitdaMultipleCalculator,
    })),
  ),
  EggFreezingCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/egg-freezing/EggFreezingCalculator'
    ).then((mod) => ({
      default: mod.EggFreezingCalculator,
    })),
  ),
  EcgBoxesToSecondsCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/ecg-boxes-to-seconds/EcgBoxesToSecondsCalculator'
    ).then((mod) => ({
      default: mod.EcgBoxesToSecondsCalculator,
    })),
  ),
  EcgHeartRateCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/ecg-heart-rate/EcgHeartRateCalculator'
    ).then((mod) => ({
      default: mod.EcgHeartRateCalculator,
    })),
  ),
  EconomicValueAddedCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/economic-value-added/EconomicValueAddedCalculator'
    ).then((mod) => ({
      default: mod.EconomicValueAddedCalculator,
    })),
  ),
  EddCalculator: lazyTool(() =>
    import('@/tools/calculators/edd/EddCalculator').then((mod) => ({
      default: mod.EddCalculator,
    })),
  ),
  EffectiveDurationCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/effective-duration/EffectiveDurationCalculator'
    ).then((mod) => ({
      default: mod.EffectiveDurationCalculator,
    })),
  ),
  EmiCalculator: lazyTool(() =>
    import('@/tools/calculators/emi/EmiCalculator').then((mod) => ({
      default: mod.EmiCalculator,
    })),
  ),
  EpfCalculator: lazyTool(() =>
    import('@/tools/calculators/epf/EpfCalculator').then((mod) => ({
      default: mod.EpfCalculator,
    })),
  ),
  EnterpriseValueCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/enterprise-value/EnterpriseValueCalculator'
    ).then((mod) => ({
      default: mod.EnterpriseValueCalculator,
    })),
  ),
  EbtCalculator: lazyTool(() =>
    import('@/tools/calculators/ebt/EbtCalculator').then((mod) => ({
      default: mod.EbtCalculator,
    })),
  ),
  EstateTaxCalculator: lazyTool(() =>
    import('@/tools/calculators/estate-tax/EstateTaxCalculator').then((mod) => ({
      default: mod.EstateTaxCalculator,
    })),
  ),
  ExcessiveWeightGainInPregnancyCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/excessive-weight-gain-in-pregnancy/ExcessiveWeightGainInPregnancyCalculator'
    ).then((mod) => ({
      default: mod.ExcessiveWeightGainInPregnancyCalculator,
    })),
  ),
  EquivalentRateCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/equivalent-rate/EquivalentRateCalculator'
    ).then((mod) => ({
      default: mod.EquivalentRateCalculator,
    })),
  ),
  EffectiveCorporateTaxRateCalculator: lazyTool(() =>
    import('@/tools/calculators/effective-corporate-tax-rate/EffectiveCorporateTaxRateCalculator').then((mod) => ({
      default: mod.EffectiveCorporateTaxRateCalculator,
    })),
  ),
  EmvCalculator: lazyTool(() =>
    import('@/tools/calculators/emv/EmvCalculator').then((mod) => ({
      default: mod.EmvCalculator,
    })),
  ),
  EvmCalculator: lazyTool(() =>
    import('@/tools/calculators/evm/EvmCalculator').then((mod) => ({
      default: mod.EvmCalculator,
    })),
  ),
  ExitRateCalculator: lazyTool(() =>
    import('@/tools/calculators/exit-rate/ExitRateCalculator').then((mod) => ({
      default: mod.ExitRateCalculator,
    })),
  ),
  ExpectedReturnCalculator: lazyTool(() =>
    import('@/tools/calculators/expected-return/ExpectedReturnCalculator').then((mod) => ({
      default: mod.ExpectedReturnCalculator,
    })),
  ),
  ExpenseRatioCalculator: lazyTool(() =>
    import('@/tools/calculators/expense-ratio/ExpenseRatioCalculator').then((mod) => ({
      default: mod.ExpenseRatioCalculator,
    })),
  ),
  FifoInventoryCalculator: lazyTool(() =>
    import('@/tools/calculators/fifo-inventory/FifoInventoryCalculator').then((mod) => ({
      default: mod.FifoInventoryCalculator,
    })),
  ),
  FlangeSizeCalculator: lazyTool(() =>
    import('@/tools/calculators/flange-size/FlangeSizeCalculator').then((mod) => ({
      default: mod.FlangeSizeCalculator,
    })),
  ),
  FullTimeEquivalentCalculator: lazyTool(() =>
    import('@/tools/calculators/full-time-equivalent/FullTimeEquivalentCalculator').then((mod) => ({
      default: mod.FullTimeEquivalentCalculator,
    })),
  ),
  GmroiCalculator: lazyTool(() =>
    import('@/tools/calculators/gmroi/GmroiCalculator').then((mod) => ({
      default: mod.GmroiCalculator,
    })),
  ),
  GoogleAdsenseCalculator: lazyTool(() =>
    import('@/tools/calculators/google-adsense/GoogleAdsenseCalculator').then((mod) => ({
      default: mod.GoogleAdsenseCalculator,
    })),
  ),
  GrahamNumberCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/graham-number/GrahamNumberCalculator'
    ).then((mod) => ({
      default: mod.GrahamNumberCalculator,
    })),
  ),
  HasBledCalculator: lazyTool(() =>
    import('@/tools/calculators/has-bled/HasBledCalculator').then((mod) => ({
      default: mod.HasBledCalculator,
    })),
  ),
  HeartScoreCalculator: lazyTool(() =>
    import('@/tools/calculators/heart-score/HeartScoreCalculator').then((mod) => ({
      default: mod.HeartScoreCalculator,
    })),
  ),
  HeartFailureLifeExpectancyCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/heart-failure-life-expectancy/HeartFailureLifeExpectancyCalculator'
    ).then((mod) => ({
      default: mod.HeartFailureLifeExpectancyCalculator,
    })),
  ),
  HcgLevelsCalculator: lazyTool(() =>
    import('@/tools/calculators/hcg-levels/HcgLevelsCalculator').then((mod) => ({
      default: mod.HcgLevelsCalculator,
    })),
  ),
  ImplantationCalculator: lazyTool(() =>
    import('@/tools/calculators/implantation/ImplantationCalculator').then(
      (mod) => ({
        default: mod.ImplantationCalculator,
      }),
    ),
  ),
  HedgeRatioCalculator: lazyTool(() =>
    import('@/tools/calculators/hedge-ratio/HedgeRatioCalculator').then((mod) => ({
      default: mod.HedgeRatioCalculator,
    })),
  ),
  HhiCalculator: lazyTool(() =>
    import('@/tools/calculators/hhi/HhiCalculator').then((mod) => ({
      default: mod.HhiCalculator,
    })),
  ),
  HighLowMethodCalculator: lazyTool(() =>
    import('@/tools/calculators/high-low-method/HighLowMethodCalculator').then((mod) => ({
      default: mod.HighLowMethodCalculator,
    })),
  ),
  LaborCostCalculator: lazyTool(() =>
    import('@/tools/calculators/labor-cost/LaborCostCalculator').then((mod) => ({
      default: mod.LaborCostCalculator,
    })),
  ),
  LemonadeStandCalculator: lazyTool(() =>
    import('@/tools/calculators/lemonade-stand/LemonadeStandCalculator').then((mod) => ({
      default: mod.LemonadeStandCalculator,
    })),
  ),
  LernerIndexCalculator: lazyTool(() =>
    import('@/tools/calculators/lerner-index/LernerIndexCalculator').then((mod) => ({
      default: mod.LernerIndexCalculator,
    })),
  ),
  LevothyroxineDosageCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/levothyroxine-dosage/LevothyroxineDosageCalculator'
    ).then((mod) => ({
      default: mod.LevothyroxineDosageCalculator,
    })),
  ),
  LutealPhaseCalculator: lazyTool(() =>
    import('@/tools/calculators/luteal-phase/LutealPhaseCalculator').then(
      (mod) => ({
        default: mod.LutealPhaseCalculator,
      }),
    ),
  ),
  LiquidNetWorthCalculator: lazyTool(() =>
    import('@/tools/calculators/liquid-net-worth/LiquidNetWorthCalculator').then((mod) => ({
      default: mod.LiquidNetWorthCalculator,
    })),
  ),
  LoanBalanceCalculator: lazyTool(() =>
    import('@/tools/calculators/loan-balance/LoanBalanceCalculator').then((mod) => ({
      default: mod.LoanBalanceCalculator,
    })),
  ),
  LoanPaymentCalculator: lazyTool(() =>
    import('@/tools/calculators/loan-payment/LoanPaymentCalculator').then((mod) => ({
      default: mod.LoanPaymentCalculator,
    })),
  ),
  LoanRepaymentCalculator: lazyTool(() =>
    import('@/tools/calculators/loan-repayment/LoanRepaymentCalculator').then(
      (mod) => ({
        default: mod.LoanRepaymentCalculator,
      })
    )
  ),
  QuickRatioCalculator: lazyTool(() =>
    import('@/tools/calculators/quick-ratio/QuickRatioCalculator').then(
      (mod) => ({
        default: mod.QuickRatioCalculator,
      })
    )
  ),
  QpQsCalculator: lazyTool(() =>
    import('@/tools/calculators/qpqs/QpQsCalculator').then((mod) => ({
      default: mod.QpQsCalculator,
    })),
  ),
  QtcCalculator: lazyTool(() =>
    import('@/tools/calculators/qtc/QtcCalculator').then((mod) => ({
      default: mod.QtcCalculator,
    })),
  ),
  ManHoursCalculator: lazyTool(() =>
    import('@/tools/calculators/man-hours/ManHoursCalculator').then((mod) => ({
      default: mod.ManHoursCalculator,
    })),
  ),
  MarginInterestCalculator: lazyTool(() =>
    import('@/tools/calculators/margin-interest/MarginInterestCalculator').then((mod) => ({
      default: mod.MarginInterestCalculator,
    })),
  ),
  MaterialRemovalRateCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/material-removal-rate/MaterialRemovalRateCalculator'
    ).then((mod) => ({
      default: mod.MaterialRemovalRateCalculator,
    })),
  ),
  MarginalCostCalculator: lazyTool(() =>
    import('@/tools/calculators/marginal-cost/MarginalCostCalculator').then((mod) => ({
      default: mod.MarginalCostCalculator,
    })),
  ),
  MarketCapitalizationCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/market-capitalization/MarketCapitalizationCalculator'
    ).then((mod) => ({
      default: mod.MarketCapitalizationCalculator,
    })),
  ),
  MaturityValueCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/maturity-value/MaturityValueCalculator'
    ).then((mod) => ({
      default: mod.MaturityValueCalculator,
    })),
  ),
  MirrCalculator: lazyTool(() =>
    import('@/tools/calculators/mirr/MirrCalculator').then((mod) => ({
      default: mod.MirrCalculator,
    })),
  ),
  MitralValveAreaCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/mitral-valve-area/MitralValveAreaCalculator'
    ).then((mod) => ({
      default: mod.MitralValveAreaCalculator,
    })),
  ),
  MoneyCounterCalculator: lazyTool(() =>
    import('@/tools/calculators/money-counter/MoneyCounterCalculator').then((mod) => ({
      default: mod.MoneyCounterCalculator,
    })),
  ),
  MoneyFactorCalculator: lazyTool(() =>
    import('@/tools/calculators/money-factor/MoneyFactorCalculator').then((mod) => ({
      default: mod.MoneyFactorCalculator,
    })),
  ),
  MoneyMarketAccountCalculator: lazyTool(() =>
    import('@/tools/calculators/money-market-account/MoneyMarketAccountCalculator').then(
      (mod) => ({
        default: mod.MoneyMarketAccountCalculator,
      })
    ),
  ),
  MonthOverMonthCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/month-over-month/MonthOverMonthCalculator'
    ).then((mod) => ({
      default: mod.MonthOverMonthCalculator,
    })),
  ),
  MovingAverageCalculator: lazyTool(() =>
    import('@/tools/calculators/moving-average/MovingAverageCalculator').then((mod) => ({
      default: mod.MovingAverageCalculator,
    })),
  ),
  MusicDurationCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/music-duration/MusicDurationCalculator'
    ).then((mod) => ({
      default: mod.MusicDurationCalculator,
    })),
  ),
  MusicIntervalCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/music-interval/MusicIntervalCalculator'
    ).then((mod) => ({
      default: mod.MusicIntervalCalculator,
    })),
  ),
  MusicScaleCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/music-scale/MusicScaleCalculator'
    ).then((mod) => ({
      default: mod.MusicScaleCalculator,
    })),
  ),
  MusicTranspositionCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/music-transposition/MusicTranspositionCalculator'
    ).then((mod) => ({
      default: mod.MusicTranspositionCalculator,
    })),
  ),
  MutualFundCalculator: lazyTool(() =>
    import('@/tools/calculators/mutual-fund/MutualFundCalculator').then((mod) => ({
      default: mod.MutualFundCalculator,
    })),
  ),
  MvaCalculator: lazyTool(() =>
    import('@/tools/calculators/mva/MvaCalculator').then((mod) => ({
      default: mod.MvaCalculator,
    })),
  ),
  NationalInsuranceCalculator: lazyTool(() =>
    import('@/tools/calculators/national-insurance/NationalInsuranceCalculator').then(
      (mod) => ({
        default: mod.NationalInsuranceCalculator,
      }),
    ),
  ),
  NavCalculator: lazyTool(() =>
    import('@/tools/calculators/nav/NavCalculator').then((mod) => ({
      default: mod.NavCalculator,
    })),
  ),
  NavyBodyFatCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/navy-body-fat/NavyBodyFatCalculator'
    ).then((mod) => ({
      default: mod.NavyBodyFatCalculator,
    })),
  ),
  NuchalTranslucencyCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/nuchal-translucency/NuchalTranslucencyCalculator'
    ).then((mod) => ({
      default: mod.NuchalTranslucencyCalculator,
    })),
  ),
  SkinfoldBodyFatCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/skinfold-body-fat/SkinfoldBodyFatCalculator'
    ).then((mod) => ({
      default: mod.SkinfoldBodyFatCalculator,
    })),
  ),
  NopatCalculator: lazyTool(() =>
    import('@/tools/calculators/nopat/NopatCalculator').then((mod) => ({
      default: mod.NopatCalculator,
    })),
  ),
  NpvCalculator: lazyTool(() =>
    import('@/tools/calculators/npv/NpvCalculator').then((mod) => ({
      default: mod.NpvCalculator,
    })),
  ),
  OnlineMarketingConversionCalculator: lazyTool(() =>
    import('@/tools/calculators/online-marketing-conversion/OnlineMarketingConversionCalculator').then((mod) => ({
      default: mod.OnlineMarketingConversionCalculator,
    })),
  ),
  OneRepMaxCalculator: lazyTool(() =>
    import('@/tools/calculators/one-rep-max/OneRepMaxCalculator').then(
      (mod) => ({
        default: mod.OneRepMaxCalculator,
      }),
    ),
  ),
  OperatingAssetTurnoverCalculator: lazyTool(() =>
    import('@/tools/calculators/operating-asset-turnover/OperatingAssetTurnoverCalculator').then((mod) => ({
      default: mod.OperatingAssetTurnoverCalculator,
    })),
  ),
  OptimalHedgeRatioCalculator: lazyTool(() =>
    import('@/tools/calculators/optimal-hedge-ratio/OptimalHedgeRatioCalculator').then((mod) => ({
      default: mod.OptimalHedgeRatioCalculator,
    })),
  ),
  OptimalPriceCalculator: lazyTool(() =>
    import('@/tools/calculators/optimal-price/OptimalPriceCalculator').then((mod) => ({
      default: mod.OptimalPriceCalculator,
    })),
  ),
  OpportunityCostCalculator: lazyTool(() =>
    import('@/tools/calculators/opportunity-cost/OpportunityCostCalculator').then((mod) => ({
      default: mod.OpportunityCostCalculator,
    })),
  ),
  OsteoporosisRiskCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/osteoporosis-risk/OsteoporosisRiskCalculator'
    ).then((mod) => ({
      default: mod.OsteoporosisRiskCalculator,
    })),
  ),
  ParkingRatioCalculator: lazyTool(() =>
    import('@/tools/calculators/parking-ratio/ParkingRatioCalculator').then((mod) => ({
      default: mod.ParkingRatioCalculator,
    })),
  ),
  PaverCalculator: lazyTool(() =>
    import('@/tools/calculators/paver/PaverCalculator').then((mod) => ({
      default: mod.PaverCalculator,
    })),
  ),
  PaverSandCalculator: lazyTool(() =>
    import('@/tools/calculators/paver-sand/PaverSandCalculator').then(
      (mod) => ({
        default: mod.PaverSandCalculator,
      }),
    ),
  ),
  PitchDiameterCalculator: lazyTool(() =>
    import('@/tools/calculators/pitch-diameter/PitchDiameterCalculator').then(
      (mod) => ({
        default: mod.PitchDiameterCalculator,
      }),
    ),
  ),
  PlywoodCalculator: lazyTool(() =>
    import('@/tools/calculators/plywood/PlywoodCalculator').then((mod) => ({
      default: mod.PlywoodCalculator,
    })),
  ),
  PunchForceCalculator: lazyTool(() =>
    import('@/tools/calculators/punch-force/PunchForceCalculator').then(
      (mod) => ({
        default: mod.PunchForceCalculator,
      }),
    ),
  ),
  RampSlopeCalculator: lazyTool(() =>
    import('@/tools/calculators/ramp-slope/RampSlopeCalculator').then(
      (mod) => ({
        default: mod.RampSlopeCalculator,
      }),
    ),
  ),
  SlopePercentageCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/slope-percentage/SlopePercentageCalculator'
    ).then((mod) => ({
      default: mod.SlopePercentageCalculator,
    })),
  ),
  RivetSizeCalculator: lazyTool(() =>
    import('@/tools/calculators/rivet-size/RivetSizeCalculator').then(
      (mod) => ({
        default: mod.RivetSizeCalculator,
      }),
    ),
  ),
  ShiplapCalculator: lazyTool(() =>
    import('@/tools/calculators/shiplap/ShiplapCalculator').then((mod) => ({
      default: mod.ShiplapCalculator,
    })),
  ),
  SidingCalculator: lazyTool(() =>
    import('@/tools/calculators/siding/SidingCalculator').then((mod) => ({
      default: mod.SidingCalculator,
    })),
  ),
  SpindleSpeedCalculator: lazyTool(() =>
    import('@/tools/calculators/spindle-speed/SpindleSpeedCalculator').then(
      (mod) => ({
        default: mod.SpindleSpeedCalculator,
      }),
    ),
  ),
  SquareYardCalculator: lazyTool(() =>
    import('@/tools/calculators/square-yard/SquareYardCalculator').then(
      (mod) => ({
        default: mod.SquareYardCalculator,
      }),
    ),
  ),
  StairCarpetCalculator: lazyTool(() =>
    import('@/tools/calculators/stair-carpet/StairCarpetCalculator').then(
      (mod) => ({
        default: mod.StairCarpetCalculator,
      }),
    ),
  ),
  TaperCalculator: lazyTool(() =>
    import('@/tools/calculators/taper/TaperCalculator').then((mod) => ({
      default: mod.TaperCalculator,
    })),
  ),
  WainscotingCalculator: lazyTool(() =>
    import('@/tools/calculators/wainscoting/WainscotingCalculator').then((mod) => ({
      default: mod.WainscotingCalculator,
    })),
  ),
  WallpaperCalculator: lazyTool(() =>
    import('@/tools/calculators/wallpaper/WallpaperCalculator').then((mod) => ({
      default: mod.WallpaperCalculator,
    })),
  ),
  DiyShedCostCalculator: lazyTool(() =>
    import('@/tools/calculators/diy-shed-cost/DiyShedCostCalculator').then(
      (mod) => ({
        default: mod.DiyShedCostCalculator,
      }),
    ),
  ),
  DrywallCalculator: lazyTool(() =>
    import('@/tools/calculators/drywall/DrywallCalculator').then((mod) => ({
      default: mod.DrywallCalculator,
    })),
  ),
  EpoxyCalculator: lazyTool(() =>
    import('@/tools/calculators/epoxy/EpoxyCalculator').then((mod) => ({
      default: mod.EpoxyCalculator,
    })),
  ),
  FenceCalculator: lazyTool(() =>
    import('@/tools/calculators/fence/FenceCalculator').then((mod) => ({
      default: mod.FenceCalculator,
    })),
  ),
  FenceCostCalculator: lazyTool(() =>
    import('@/tools/calculators/fence-cost/FenceCostCalculator').then((mod) => ({
      default: mod.FenceCostCalculator,
    })),
  ),
  FenceEstimateCalculator: lazyTool(() =>
    import('@/tools/calculators/fence-estimate/FenceEstimateCalculator').then(
      (mod) => ({
        default: mod.FenceEstimateCalculator,
      }),
    ),
  ),
  FenceMaterialCalculator: lazyTool(() =>
    import('@/tools/calculators/fence-material/FenceMaterialCalculator').then(
      (mod) => ({
        default: mod.FenceMaterialCalculator,
      }),
    ),
  ),
  FencePicketCalculator: lazyTool(() =>
    import('@/tools/calculators/fence-picket/FencePicketCalculator').then(
      (mod) => ({
        default: mod.FencePicketCalculator,
      }),
    ),
  ),
  FencePostDepthCalculator: lazyTool(() =>
    import('@/tools/calculators/fence-post-depth/FencePostDepthCalculator').then(
      (mod) => ({
        default: mod.FencePostDepthCalculator,
      }),
    ),
  ),
  FenceStainCalculator: lazyTool(() =>
    import('@/tools/calculators/fence-stain/FenceStainCalculator').then(
      (mod) => ({
        default: mod.FenceStainCalculator,
      }),
    ),
  ),
  FireGlassCalculator: lazyTool(() =>
    import('@/tools/calculators/fire-glass/FireGlassCalculator').then(
      (mod) => ({
        default: mod.FireGlassCalculator,
      }),
    ),
  ),
  FloorAreaRatioCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/floor-area-ratio/FloorAreaRatioCalculator'
    ).then((mod) => ({
      default: mod.FloorAreaRatioCalculator,
    })),
  ),
  FlooringCalculator: lazyTool(() =>
    import('@/tools/calculators/flooring/FlooringCalculator').then((mod) => ({
      default: mod.FlooringCalculator,
    })),
  ),
  FramingCalculator: lazyTool(() =>
    import('@/tools/calculators/framing/FramingCalculator').then((mod) => ({
      default: mod.FramingCalculator,
    })),
  ),
  FrenchDrainCalculator: lazyTool(() =>
    import('@/tools/calculators/french-drain/FrenchDrainCalculator').then(
      (mod) => ({
        default: mod.FrenchDrainCalculator,
      }),
    ),
  ),
  FurnaceSizeCalculator: lazyTool(() =>
    import('@/tools/calculators/furnace-size/FurnaceSizeCalculator').then(
      (mod) => ({
        default: mod.FurnaceSizeCalculator,
      }),
    ),
  ),
  GlassWeightCalculator: lazyTool(() =>
    import('@/tools/calculators/glass-weight/GlassWeightCalculator').then(
      (mod) => ({
        default: mod.GlassWeightCalculator,
      }),
    ),
  ),
  HeatLossCalculator: lazyTool(() =>
    import('@/tools/calculators/heat-loss/HeatLossCalculator').then((mod) => ({
      default: mod.HeatLossCalculator,
    })),
  ),
  HoopHouseCalculator: lazyTool(() =>
    import('@/tools/calculators/hoop-house/HoopHouseCalculator').then(
      (mod) => ({
        default: mod.HoopHouseCalculator,
      }),
    ),
  ),
  LadderAngleCalculator: lazyTool(() =>
    import('@/tools/calculators/ladder-angle/LadderAngleCalculator').then(
      (mod) => ({
        default: mod.LadderAngleCalculator,
      }),
    ),
  ),
  LandscapeRockCalculator: lazyTool(() =>
    import('@/tools/calculators/landscape-rock/LandscapeRockCalculator').then(
      (mod) => ({
        default: mod.LandscapeRockCalculator,
      }),
    ),
  ),
  LimestoneCalculator: lazyTool(() =>
    import('@/tools/calculators/limestone/LimestoneCalculator').then((mod) => ({
      default: mod.LimestoneCalculator,
    })),
  ),
  LogWeightCalculator: lazyTool(() =>
    import('@/tools/calculators/log-weight/LogWeightCalculator').then((mod) => ({
      default: mod.LogWeightCalculator,
    })),
  ),
  LumberCalculator: lazyTool(() =>
    import('@/tools/calculators/lumber/LumberCalculator').then((mod) => ({
      default: mod.LumberCalculator,
    })),
  ),
  LumberWeightCalculator: lazyTool(() =>
    import('@/tools/calculators/lumber-weight/LumberWeightCalculator').then(
      (mod) => ({
        default: mod.LumberWeightCalculator,
      }),
    ),
  ),
  MetalWeightCalculator: lazyTool(() =>
    import('@/tools/calculators/metal-weight/MetalWeightCalculator').then(
      (mod) => ({
        default: mod.MetalWeightCalculator,
      }),
    ),
  ),
  PeaGravelCalculator: lazyTool(() =>
    import('@/tools/calculators/pea-gravel/PeaGravelCalculator').then((mod) => ({
      default: mod.PeaGravelCalculator,
    })),
  ),
  PipeWeightCalculator: lazyTool(() =>
    import('@/tools/calculators/pipe-weight/PipeWeightCalculator').then(
      (mod) => ({
        default: mod.PipeWeightCalculator,
      }),
    ),
  ),
  PipeWeightQuizCalculator: lazyTool(() =>
    import('@/tools/calculators/pipe-weight-quiz/PipeWeightQuizCalculator').then(
      (mod) => ({
        default: mod.PipeWeightQuizCalculator,
      }),
    ),
  ),
  PlateWeightCalculator: lazyTool(() =>
    import('@/tools/calculators/plate-weight/PlateWeightCalculator').then(
      (mod) => ({
        default: mod.PlateWeightCalculator,
      }),
    ),
  ),
  PrivacyFenceCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/privacy-fence/PrivacyFenceCalculator'
    ).then((mod) => ({
      default: mod.PrivacyFenceCalculator,
    })),
  ),
  RebarCalculator: lazyTool(() =>
    import('@/tools/calculators/rebar/RebarCalculator').then((mod) => ({
      default: mod.RebarCalculator,
    })),
  ),
  RectangleFencePerimeterCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/rectangle-fence-perimeter/RectangleFencePerimeterCalculator'
    ).then((mod) => ({
      default: mod.RectangleFencePerimeterCalculator,
    })),
  ),
  RetainingWallCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/retaining-wall/RetainingWallCalculator'
    ).then((mod) => ({
      default: mod.RetainingWallCalculator,
    })),
  ),
  RipRapCalculator: lazyTool(() =>
    import('@/tools/calculators/rip-rap/RipRapCalculator').then((mod) => ({
      default: mod.RipRapCalculator,
    })),
  ),
  RiverRockCalculator: lazyTool(() =>
    import('@/tools/calculators/river-rock/RiverRockCalculator').then(
      (mod) => ({
        default: mod.RiverRockCalculator,
      }),
    ),
  ),
  RockCalculator: lazyTool(() =>
    import('@/tools/calculators/rock/RockCalculator').then((mod) => ({
      default: mod.RockCalculator,
    })),
  ),
  RollingOffsetCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/rolling-offset/RollingOffsetCalculator'
    ).then((mod) => ({
      default: mod.RollingOffsetCalculator,
    })),
  ),
  SagCalculator: lazyTool(() =>
    import('@/tools/calculators/sag/SagCalculator').then((mod) => ({
      default: mod.SagCalculator,
    })),
  ),
  SandCalculator: lazyTool(() =>
    import('@/tools/calculators/sand/SandCalculator').then((mod) => ({
      default: mod.SandCalculator,
    })),
  ),
  SealantCalculator: lazyTool(() =>
    import('@/tools/calculators/sealant/SealantCalculator').then((mod) => ({
      default: mod.SealantCalculator,
    })),
  ),
  SonotubeCalculator: lazyTool(() =>
    import('@/tools/calculators/sonotube/SonotubeCalculator').then((mod) => ({
      default: mod.SonotubeCalculator,
    })),
  ),
  SpindleSpacingCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/spindle-spacing/SpindleSpacingCalculator'
    ).then((mod) => ({
      default: mod.SpindleSpacingCalculator,
    })),
  ),
  SpiralStaircaseCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/spiral-staircase/SpiralStaircaseCalculator'
    ).then((mod) => ({
      default: mod.SpiralStaircaseCalculator,
    })),
  ),
  SquareMeterCalculator: lazyTool(() =>
    import('@/tools/calculators/square-meter/SquareMeterCalculator').then(
      (mod) => ({
        default: mod.SquareMeterCalculator,
      }),
    ),
  ),
  SteelPlateWeightCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/steel-plate-weight/SteelPlateWeightCalculator'
    ).then((mod) => ({
      default: mod.SteelPlateWeightCalculator,
    })),
  ),
  SteelWeightCalculator: lazyTool(() =>
    import('@/tools/calculators/steel-weight/SteelWeightCalculator').then(
      (mod) => ({
        default: mod.SteelWeightCalculator,
      }),
    ),
  ),
  StoneWeightCalculator: lazyTool(() =>
    import('@/tools/calculators/stone-weight/StoneWeightCalculator').then(
      (mod) => ({
        default: mod.StoneWeightCalculator,
      }),
    ),
  ),
  QuizCatAgeCalculator: lazyTool(() =>
    import('@/tools/calculators/quiz-cat-age/QuizCatAgeCalculator').then(
      (mod) => ({
        default: mod.QuizCatAgeCalculator,
      }),
    ),
  ),
  QuizStoneCalculator: lazyTool(() =>
    import('@/tools/calculators/quiz-stone/QuizStoneCalculator').then(
      (mod) => ({
        default: mod.QuizStoneCalculator,
      }),
    ),
  ),
  TonnageCalculator: lazyTool(() =>
    import('@/tools/calculators/tonnage/TonnageCalculator').then((mod) => ({
      default: mod.TonnageCalculator,
    })),
  ),
  VinylFenceCalculator: lazyTool(() =>
    import('@/tools/calculators/vinyl-fence/VinylFenceCalculator').then(
      (mod) => ({
        default: mod.VinylFenceCalculator,
      }),
    ),
  ),
  VinylFenceCostCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/vinyl-fence-cost/VinylFenceCostCalculator'
    ).then((mod) => ({
      default: mod.VinylFenceCostCalculator,
    })),
  ),
  VinylSidingCalculator: lazyTool(() =>
    import('@/tools/calculators/vinyl-siding/VinylSidingCalculator').then(
      (mod) => ({
        default: mod.VinylSidingCalculator,
      }),
    ),
  ),
  WallSquareFootageCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/wall-square-footage/WallSquareFootageCalculator'
    ).then((mod) => ({
      default: mod.WallSquareFootageCalculator,
    })),
  ),
  WoodFenceCalculator: lazyTool(() =>
    import('@/tools/calculators/wood-fence/WoodFenceCalculator').then(
      (mod) => ({
        default: mod.WoodFenceCalculator,
      }),
    ),
  ),
  AngleCutCalculator: lazyTool(() =>
    import('@/tools/calculators/angle-cut/AngleCutCalculator').then((mod) => ({
      default: mod.AngleCutCalculator,
    })),
  ),
  AngleOfDepressionCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/angle-of-depression/AngleOfDepressionCalculator'
    ).then((mod) => ({
      default: mod.AngleOfDepressionCalculator,
    })),
  ),
  AsphaltCalculator: lazyTool(() =>
    import('@/tools/calculators/asphalt/AsphaltCalculator').then((mod) => ({
      default: mod.AsphaltCalculator,
    })),
  ),
  BirdsmouthCutCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/birdsmouth-cut/BirdsmouthCutCalculator'
    ).then((mod) => ({
      default: mod.BirdsmouthCutCalculator,
    })),
  ),
  BoardFootCalculator: lazyTool(() =>
    import('@/tools/calculators/board-foot/BoardFootCalculator').then(
      (mod) => ({
        default: mod.BoardFootCalculator,
      }),
    ),
  ),
  BoltCircleCalculator: lazyTool(() =>
    import('@/tools/calculators/bolt-circle/BoltCircleCalculator').then(
      (mod) => ({
        default: mod.BoltCircleCalculator,
      }),
    ),
  ),
  BowlSegmentCalculator: lazyTool(() =>
    import('@/tools/calculators/bowl-segment/BowlSegmentCalculator').then(
      (mod) => ({
        default: mod.BowlSegmentCalculator,
      }),
    ),
  ),
  CementCalculator: lazyTool(() =>
    import('@/tools/calculators/cement/CementCalculator').then((mod) => ({
      default: mod.CementCalculator,
    })),
  ),
  ConcreteBlockCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/concrete-block/ConcreteBlockCalculator'
    ).then((mod) => ({
      default: mod.ConcreteBlockCalculator,
    })),
  ),
  ConcreteBlockFillCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/concrete-block-fill/ConcreteBlockFillCalculator'
    ).then((mod) => ({
      default: mod.ConcreteBlockFillCalculator,
    })),
  ),
  ConcreteColumnCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/concrete-column/ConcreteColumnCalculator'
    ).then((mod) => ({
      default: mod.ConcreteColumnCalculator,
    })),
  ),
  ConcreteCylinderCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/concrete-cylinder/ConcreteCylinderCalculator'
    ).then((mod) => ({
      default: mod.ConcreteCylinderCalculator,
    })),
  ),
  ConcreteDrivewayCostCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/concrete-driveway-cost/ConcreteDrivewayCostCalculator'
    ).then((mod) => ({
      default: mod.ConcreteDrivewayCostCalculator,
    })),
  ),
  ConcreteStairsCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/concrete-stairs/ConcreteStairsCalculator'
    ).then((mod) => ({
      default: mod.ConcreteStairsCalculator,
    })),
  ),
  ConcreteTubeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/concrete-tube/ConcreteTubeCalculator'
    ).then((mod) => ({
      default: mod.ConcreteTubeCalculator,
    })),
  ),
  ConcreteWeightCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/concrete-weight/ConcreteWeightCalculator'
    ).then((mod) => ({
      default: mod.ConcreteWeightCalculator,
    })),
  ),
  CountersinkDepthCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/countersink-depth/CountersinkDepthCalculator'
    ).then((mod) => ({
      default: mod.CountersinkDepthCalculator,
    })),
  ),
  CrushedStoneCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/crushed-stone/CrushedStoneCalculator'
    ).then((mod) => ({
      default: mod.CrushedStoneCalculator,
    })),
  ),
  CubicYardCalculator: lazyTool(() =>
    import('@/tools/calculators/cubic-yard/CubicYardCalculator').then(
      (mod) => ({
        default: mod.CubicYardCalculator,
      }),
    ),
  ),
  ElevationGradeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/elevation-grade/ElevationGradeCalculator'
    ).then((mod) => ({
      default: mod.ElevationGradeCalculator,
    })),
  ),
  FireFlowCalculator: lazyTool(() =>
    import('@/tools/calculators/fire-flow/FireFlowCalculator').then((mod) => ({
      default: mod.FireFlowCalculator,
    })),
  ),
  Ft2Yd3Calculator: lazyTool(() =>
    import('@/tools/calculators/ft2-yd3/Ft2Yd3Calculator').then((mod) => ({
      default: mod.Ft2Yd3Calculator,
    })),
  ),
  GallonsPerMinuteCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/gallons-per-minute/GallonsPerMinuteCalculator'
    ).then((mod) => ({
      default: mod.GallonsPerMinuteCalculator,
    })),
  ),
  GallonsPerSquareFootCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/gallons-per-square-foot/GallonsPerSquareFootCalculator'
    ).then((mod) => ({
      default: mod.GallonsPerSquareFootCalculator,
    })),
  ),
  GambrelRoofCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/gambrel-roof/GambrelRoofCalculator'
    ).then((mod) => ({
      default: mod.GambrelRoofCalculator,
    })),
  ),
  GravelDrivewayCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/gravel-driveway/GravelDrivewayCalculator'
    ).then((mod) => ({
      default: mod.GravelDrivewayCalculator,
    })),
  ),
  MulchCalculator: lazyTool(() =>
    import('@/tools/calculators/mulch/MulchCalculator').then((mod) => ({
      default: mod.MulchCalculator,
    })),
  ),
  GravelCalculator: lazyTool(() =>
    import('@/tools/calculators/gravel/GravelCalculator').then((mod) => ({
      default: mod.GravelCalculator,
    })),
  ),
  ConcreteCalculator: lazyTool(() =>
    import('@/tools/calculators/concrete/ConcreteCalculator').then((mod) => ({
      default: mod.ConcreteCalculator,
    })),
  ),
  GroutCalculator: lazyTool(() =>
    import('@/tools/calculators/grout/GroutCalculator').then((mod) => ({
      default: mod.GroutCalculator,
    })),
  ),
  HoleVolumeCalculator: lazyTool(() =>
    import('@/tools/calculators/hole-volume/HoleVolumeCalculator').then(
      (mod) => ({
        default: mod.HoleVolumeCalculator,
      }),
    ),
  ),
  LitersPerMinuteCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/liters-per-minute/LitersPerMinuteCalculator'
    ).then((mod) => ({
      default: mod.LitersPerMinuteCalculator,
    })),
  ),
  MetalRoofCostCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/metal-roof-cost/MetalRoofCostCalculator'
    ).then((mod) => ({
      default: mod.MetalRoofCostCalculator,
    })),
  ),
  MiterAngleCalculator: lazyTool(() =>
    import('@/tools/calculators/miter-angle/MiterAngleCalculator').then(
      (mod) => ({
        default: mod.MiterAngleCalculator,
      }),
    ),
  ),
  MortarCalculator: lazyTool(() =>
    import('@/tools/calculators/mortar/MortarCalculator').then((mod) => ({
      default: mod.MortarCalculator,
    })),
  ),
  PipeVolumeCalculator: lazyTool(() =>
    import('@/tools/calculators/pipe-volume/PipeVolumeCalculator').then(
      (mod) => ({
        default: mod.PipeVolumeCalculator,
      }),
    ),
  ),
  PondCalculator: lazyTool(() =>
    import('@/tools/calculators/pond/PondCalculator').then((mod) => ({
      default: mod.PondCalculator,
    })),
  ),
  PoolCalculator: lazyTool(() =>
    import('@/tools/calculators/pool/PoolCalculator').then((mod) => ({
      default: mod.PoolCalculator,
    })),
  ),
  PostHoleConcreteCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/post-hole-concrete/PostHoleConcreteCalculator'
    ).then((mod) => ({
      default: mod.PostHoleConcreteCalculator,
    })),
  ),
  RafterLengthCalculator: lazyTool(() =>
    import('@/tools/calculators/rafter-length/RafterLengthCalculator').then(
      (mod) => ({
        default: mod.RafterLengthCalculator,
      }),
    ),
  ),
  RoadBaseCalculator: lazyTool(() =>
    import('@/tools/calculators/road-base/RoadBaseCalculator').then((mod) => ({
      default: mod.RoadBaseCalculator,
    })),
  ),
  RoofingCalculator: lazyTool(() =>
    import('@/tools/calculators/roofing/RoofingCalculator').then((mod) => ({
      default: mod.RoofingCalculator,
    })),
  ),
  RoofPitchCalculator: lazyTool(() =>
    import('@/tools/calculators/roof-pitch/RoofPitchCalculator').then((mod) => ({
      default: mod.RoofPitchCalculator,
    })),
  ),
  RoofShingleCalculator: lazyTool(() =>
    import('@/tools/calculators/roof-shingle/RoofShingleCalculator').then(
      (mod) => ({
        default: mod.RoofShingleCalculator,
      }),
    ),
  ),
  RoofTrussCalculator: lazyTool(() =>
    import('@/tools/calculators/roof-truss/RoofTrussCalculator').then((mod) => ({
      default: mod.RoofTrussCalculator,
    })),
  ),
  RoundPenCalculator: lazyTool(() =>
    import('@/tools/calculators/round-pen/RoundPenCalculator').then((mod) => ({
      default: mod.RoundPenCalculator,
    })),
  ),
  RoundPoolVolumeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/round-pool-volume/RoundPoolVolumeCalculator'
    ).then((mod) => ({
      default: mod.RoundPoolVolumeCalculator,
    })),
  ),
  SizeToWeightRectangularCuboidCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/size-to-weight-rectangular-cuboid/SizeToWeightCalculator'
    ).then((mod) => ({
      default: mod.SizeToWeightRectangularCuboidCalculator,
    })),
  ),
  SnowLoadCalculator: lazyTool(() =>
    import('@/tools/calculators/snow-load/SnowLoadCalculator').then((mod) => ({
      default: mod.SnowLoadCalculator,
    })),
  ),
  SquareYardsCalculator: lazyTool(() =>
    import('@/tools/calculators/square-yards/SquareYardsCalculator').then(
      (mod) => ({
        default: mod.SquareYardsCalculator,
      }),
    ),
  ),
  ThinsetCalculator: lazyTool(() =>
    import('@/tools/calculators/thinset/ThinsetCalculator').then((mod) => ({
      default: mod.ThinsetCalculator,
    })),
  ),
  ThreadCalculator: lazyTool(() =>
    import('@/tools/calculators/thread/ThreadCalculator').then((mod) => ({
      default: mod.ThreadCalculator,
    })),
  ),
  ThreadPitchCalculator: lazyTool(() =>
    import('@/tools/calculators/thread-pitch/ThreadPitchCalculator').then(
      (mod) => ({
        default: mod.ThreadPitchCalculator,
      }),
    ),
  ),
  TruePositionCalculator: lazyTool(() =>
    import('@/tools/calculators/true-position/TruePositionCalculator').then(
      (mod) => ({
        default: mod.TruePositionCalculator,
      }),
    ),
  ),
  TrumpsWallCalculator: lazyTool(() =>
    import('@/tools/calculators/trumps-wall/TrumpsWallCalculator').then(
      (mod) => ({
        default: mod.TrumpsWallCalculator,
      }),
    ),
  ),
  VerticalCurveCalculator: lazyTool(() =>
    import('@/tools/calculators/vertical-curve/VerticalCurveCalculator').then(
      (mod) => ({
        default: mod.VerticalCurveCalculator,
      }),
    ),
  ),
  WeldingCalculator: lazyTool(() =>
    import('@/tools/calculators/welding/WeldingCalculator').then((mod) => ({
      default: mod.WeldingCalculator,
    })),
  ),
  WoodBeamSpanCalculator: lazyTool(() =>
    import('@/tools/calculators/wood-beam-span/WoodBeamSpanCalculator').then(
      (mod) => ({
        default: mod.WoodBeamSpanCalculator,
      }),
    ),
  ),
  PartiallyAmortizedLoanCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/partially-amortized-loan/PartiallyAmortizedLoanCalculator'
    ).then((mod) => ({
      default: mod.PartiallyAmortizedLoanCalculator,
    })),
  ),
  PaydayLoanCalculator: lazyTool(() =>
    import('@/tools/calculators/payday-loan/PaydayLoanCalculator').then((mod) => ({
      default: mod.PaydayLoanCalculator,
    })),
  ),
  PaymentCalculator: lazyTool(() =>
    import('@/tools/calculators/payment/PaymentCalculator').then((mod) => ({
      default: mod.PaymentCalculator,
    })),
  ),
  PaybackPeriodCalculator: lazyTool(() =>
    import('@/tools/calculators/payback-period/PaybackPeriodCalculator').then((mod) => ({
      default: mod.PaybackPeriodCalculator,
    })),
  ),
  ParacetamolDosageCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/paracetamol-dosage/ParacetamolDosageCalculator'
    ).then((mod) => ({
      default: mod.ParacetamolDosageCalculator,
    })),
  ),
  PaceCalculator: lazyTool(() =>
    import('@/tools/calculators/pace/PaceCalculator').then((mod) => ({
      default: mod.PaceCalculator,
    })),
  ),
  PaduaScoreCalculator: lazyTool(() =>
    import('@/tools/calculators/padua-score/PaduaScoreCalculator').then((mod) => ({
      default: mod.PaduaScoreCalculator,
    })),
  ),
  PaintCalculator: lazyTool(() =>
    import('@/tools/calculators/paint/PaintCalculator').then((mod) => ({
      default: mod.PaintCalculator,
    })),
  ),
  PayPalFeeCalculator: lazyTool(() =>
    import('@/tools/calculators/paypal-fee/PayPalFeeCalculator').then((mod) => ({
      default: mod.PayPalFeeCalculator,
    })),
  ),
  PayRaiseCalculator: lazyTool(() =>
    import('@/tools/calculators/pay-raise/PayRaiseCalculator').then((mod) => ({
      default: mod.PayRaiseCalculator,
    })),
  ),
  PeakFlowCalculator: lazyTool(() =>
    import('@/tools/calculators/peak-flow/PeakFlowCalculator').then((mod) => ({
      default: mod.PeakFlowCalculator,
    })),
  ),
  PegRatioCalculator: lazyTool(() =>
    import('@/tools/calculators/peg-ratio/PegRatioCalculator').then((mod) => ({
      default: mod.PegRatioCalculator,
    })),
  ),
  PenceToPoundsConverter: lazyTool(() =>
    import('@/tools/calculators/pence-to-pounds/PenceToPoundsConverter').then((mod) => ({
      default: mod.PenceToPoundsConverter,
    })),
  ),
  PearlIndexCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/pearl-index/PearlIndexCalculator'
    ).then((mod) => ({
      default: mod.PearlIndexCalculator,
    })),
  ),
  PensionCalculator: lazyTool(() =>
    import('@/tools/calculators/pension/PensionCalculator').then((mod) => ({
      default: mod.PensionCalculator,
    })),
  ),
  PercCalculator: lazyTool(() =>
    import('@/tools/calculators/perc/PercCalculator').then((mod) => ({
      default: mod.PercCalculator,
    })),
  ),
  PercentErrorCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/percent-error/PercentErrorCalculator'
    ).then((mod) => ({
      default: mod.PercentErrorCalculator,
    })),
  ),
  PercentOffCalculator: lazyTool(() =>
    import('@/tools/calculators/percent-off/PercentOffCalculator').then((mod) => ({
      default: mod.PercentOffCalculator,
    })),
  ),
  PercentToGoalCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/percent-to-goal/PercentToGoalCalculator'
    ).then((mod) => ({
      default: mod.PercentToGoalCalculator,
    })),
  ),
  PercentageCalculator: lazyTool(() =>
    import('@/tools/calculators/percentage/PercentageCalculator').then((mod) => ({
      default: mod.PercentageCalculator,
    })),
  ),
  PercentageChangeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/percentage-change/PercentageChangeCalculator'
    ).then((mod) => ({
      default: mod.PercentageChangeCalculator,
    })),
  ),
  PercentageDecreaseCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/percentage-decrease/PercentageDecreaseCalculator'
    ).then((mod) => ({
      default: mod.PercentageDecreaseCalculator,
    })),
  ),
  PercentageDifferenceCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/percentage-difference/PercentageDifferenceCalculator'
    ).then((mod) => ({
      default: mod.PercentageDifferenceCalculator,
    })),
  ),
  PercentageDiscountCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/percentage-discount/PercentageDiscountCalculator'
    ).then((mod) => ({
      default: mod.PercentageDiscountCalculator,
    })),
  ),
  PercentageIncreaseCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/percentage-increase/PercentageIncreaseCalculator'
    ).then((mod) => ({
      default: mod.PercentageIncreaseCalculator,
    })),
  ),
  PercentageOfAPercentageCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/percentage-of-a-percentage/PercentageOfPercentageCalculator'
    ).then((mod) => ({
      default: mod.PercentageOfPercentageCalculator,
    })),
  ),
  PercentagePointCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/percentage-point/PercentagePointCalculator'
    ).then((mod) => ({
      default: mod.PercentagePointCalculator,
    })),
  ),
  PercentageReturnCalculator: lazyTool(() =>
    import('@/tools/calculators/percentage-return/PercentageReturnCalculator').then((mod) => ({
      default: mod.PercentageReturnCalculator,
    })),
  ),
  PeriodCalculator: lazyTool(() =>
    import('@/tools/calculators/period/PeriodCalculator').then((mod) => ({
      default: mod.PeriodCalculator,
    })),
  ),
  PerpetuityCalculator: lazyTool(() =>
    import('@/tools/calculators/perpetuity/PerpetuityCalculator').then((mod) => ({
      default: mod.PerpetuityCalculator,
    })),
  ),
  PfRatioCalculator: lazyTool(() =>
    import('@/tools/calculators/pf-ratio/PfRatioCalculator').then((mod) => ({
      default: mod.PfRatioCalculator,
    })),
  ),
  PisaCalculator: lazyTool(() =>
    import('@/tools/calculators/pisa/PisaCalculator').then((mod) => ({
      default: mod.PisaCalculator,
    })),
  ),
  PitiCalculator: lazyTool(() =>
    import('@/tools/calculators/piti/PitiCalculator').then((mod) => ({
      default: mod.PitiCalculator,
    })),
  ),
  PivotPointCalculator: lazyTool(() =>
    import('@/tools/calculators/pivot-point/PivotPointCalculator').then((mod) => ({
      default: mod.PivotPointCalculator,
    })),
  ),
  PortLengthCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/port-length/PortLengthCalculator'
    ).then((mod) => ({
      default: mod.PortLengthCalculator,
    })),
  ),
  PortfolioBetaCalculator: lazyTool(() =>
    import('@/tools/calculators/portfolio-beta/PortfolioBetaCalculator').then((mod) => ({
      default: mod.PortfolioBetaCalculator,
    })),
  ),
  PositivePregnancyFollowUpCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/positive-pregnancy-follow-up/PositivePregnancyFollowUpCalculator'
    ).then((mod) => ({
      default: mod.PositivePregnancyFollowUpCalculator,
    })),
  ),
  PositivePregnancyTestAt3WeeksCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/positive-pregnancy-test-3-weeks/PositivePregnancyTestAt3WeeksCalculator'
    ).then((mod) => ({
      default: mod.PositivePregnancyTestAt3WeeksCalculator,
    })),
  ),
  PostJudgmentInterestCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/post-judgment-interest/PostJudgmentInterestCalculator'
    ).then((mod) => ({
      default: mod.PostJudgmentInterestCalculator,
    })),
  ),
  PreAndPostMoneyValuationCalculator: lazyTool(() =>
    import('@/tools/calculators/pre-and-post-money-valuation/PreAndPostMoneyValuationCalculator').then((mod) => ({
      default: mod.PreAndPostMoneyValuationCalculator,
    })),
  ),
  PregnancyCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/pregnancy/PregnancyCalculator'
    ).then((mod) => ({
      default: mod.PregnancyCalculator,
    })),
  ),
  PregnancyConceptionCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/pregnancy-conception/PregnancyConceptionCalculator'
    ).then((mod) => ({
      default: mod.PregnancyConceptionCalculator,
    })),
  ),
  PregnancyTestCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/pregnancy-test/PregnancyTestCalculator'
    ).then((mod) => ({
      default: mod.PregnancyTestCalculator,
    })),
  ),
  PregnancyWeightGainCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/pregnancy-weight-gain/PregnancyWeightGainCalculator'
    ).then((mod) => ({
      default: mod.PregnancyWeightGainCalculator,
    })),
  ),
  PregnancyWeightGainWeekByWeekCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/pregnancy-weight-gain-week-by-week/PregnancyWeightGainWeekByWeekCalculator'
    ).then((mod) => ({
      default: mod.PregnancyWeightGainWeekByWeekCalculator,
    })),
  ),
  PresentValueCalculator: lazyTool(() =>
    import('@/tools/calculators/present-value/PresentValueCalculator').then((mod) => ({
      default: mod.PresentValueCalculator,
    })),
  ),
  PriceElasticityOfDemandCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/price-elasticity-of-demand/PriceElasticityOfDemandCalculator'
    ).then((mod) => ({
      default: mod.PriceElasticityOfDemandCalculator,
    })),
  ),
  PriceElasticityOfSupplyCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/price-elasticity-of-supply/PriceElasticityOfSupplyCalculator'
    ).then((mod) => ({
      default: mod.PriceElasticityOfSupplyCalculator,
    })),
  ),
  PriceQuantityCalculator: lazyTool(() =>
    import('@/tools/calculators/price-quantity/PriceQuantityCalculator').then((mod) => ({
      default: mod.PriceQuantityCalculator,
    })),
  ),
  PriceToBookRatioCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/price-to-book-ratio/PriceToBookRatioCalculator'
    ).then((mod) => ({
      default: mod.PriceToBookRatioCalculator,
    })),
  ),
  PriceToCashFlowRatioCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/price-to-cash-flow-ratio/PriceToCashFlowRatioCalculator'
    ).then((mod) => ({
      default: mod.PriceToCashFlowRatioCalculator,
    })),
  ),
  PriceToEarningsRatioCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/price-to-earnings-ratio/PriceToEarningsRatioCalculator'
    ).then((mod) => ({
      default: mod.PriceToEarningsRatioCalculator,
    })),
  ),
  PrivateSavingsCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/private-savings/PrivateSavingsCalculator'
    ).then((mod) => ({
      default: mod.PrivateSavingsCalculator,
    })),
  ),
  ProgesteroneToEstrogenRatioCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/progesterone-to-estrogen-ratio/ProgesteroneToEstrogenRatioCalculator'
    ).then((mod) => ({
      default: mod.ProgesteroneToEstrogenRatioCalculator,
    })),
  ),
  ProratedSalaryCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/prorated-salary/ProratedSalaryCalculator'
    ).then((mod) => ({
      default: mod.ProratedSalaryCalculator,
    })),
  ),
  ProratedRentCalculator: lazyTool(() =>
    import('@/tools/calculators/prorated-rent/ProratedRentCalculator').then((mod) => ({
      default: mod.ProratedRentCalculator,
    })),
  ),
  PutCallParityCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/put-call-parity/PutCallParityCalculator'
    ).then((mod) => ({
      default: mod.PutCallParityCalculator,
    })),
  ),
  PvgoCalculator: lazyTool(() =>
    import('@/tools/calculators/pvgo/PvgoCalculator').then((mod) => ({
      default: mod.PvgoCalculator,
    })),
  ),
  PvifaCalculator: lazyTool(() =>
    import('@/tools/calculators/pvifa/PvifaCalculator').then((mod) => ({
      default: mod.PvifaCalculator,
    })),
  ),
  PvrCalculator: lazyTool(() =>
    import('@/tools/calculators/pvr/PvrCalculator').then((mod) => ({
      default: mod.PvrCalculator,
    })),
  ),
  RateOfPayCalculator: lazyTool(() =>
    import('@/tools/calculators/rate-of-pay/RateOfPayCalculator').then((mod) => ({
      default: mod.RateOfPayCalculator,
    })),
  ),
  RateOfReturnCalculator: lazyTool(() =>
    import('@/tools/calculators/rate-of-return/RateOfReturnCalculator').then((mod) => ({
      default: mod.RateOfReturnCalculator,
    })),
  ),
  RatePressureProductCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/rate-pressure-product/RatePressureProductCalculator'
    ).then((mod) => ({
      default: mod.RatePressureProductCalculator,
    })),
  ),
  RbcIndicesCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/rbc-indices/RbcIndicesCalculator'
    ).then((mod) => ({
      default: mod.RbcIndicesCalculator,
    })),
  ),
  RdCalculator: lazyTool(() =>
    import('@/tools/calculators/rd/RdCalculator').then((mod) => ({
      default: mod.RdCalculator,
    })),
  ),
  RealEstateCommissionCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/real-estate-commission/RealEstateCommissionCalculator'
    ).then((mod) => ({
      default: mod.RealEstateCommissionCalculator,
    })),
  ),
  GdpCalculator: lazyTool(() =>
    import('@/tools/calculators/gdp/GdpCalculator').then((mod) => ({
      default: mod.GdpCalculator,
    })),
  ),
  RealGdpCalculator: lazyTool(() =>
    import('@/tools/calculators/real-gdp/RealGdpCalculator').then((mod) => ({
      default: mod.RealGdpCalculator,
    })),
  ),
  RealRateOfReturnCalculator: lazyTool(() =>
    import('@/tools/calculators/real-rate-of-return/RealRateOfReturnCalculator').then((mod) => ({
      default: mod.RealRateOfReturnCalculator,
    })),
  ),
  RealtorCommissionVatCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/realtor-commission-vat/RealtorCommissionVatCalculator'
    ).then((mod) => ({
      default: mod.RealtorCommissionVatCalculator,
    })),
  ),
  RelativeChangeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/relative-change/RelativeChangeCalculator'
    ).then((mod) => ({
      default: mod.RelativeChangeCalculator,
    })),
  ),
  RelativeStrengthIndexCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/relative-strength-index/RelativeStrengthIndexCalculator'
    ).then((mod) => ({
      default: mod.RelativeStrengthIndexCalculator,
    })),
  ),
  ReserveRatioCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/reserve-ratio/ReserveRatioCalculator'
    ).then((mod) => ({
      default: mod.ReserveRatioCalculator,
    })),
  ),
  ResidualIncomeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/residual-income/ResidualIncomeCalculator'
    ).then((mod) => ({
      default: mod.ResidualIncomeCalculator,
    })),
  ),
  RetirementWithdrawalCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/retirement-withdrawal/RetirementWithdrawalCalculator'
    ).then((mod) => ({
      default: mod.RetirementWithdrawalCalculator,
    })),
  ),
  ReturnOnAssetsCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/return-on-assets/ReturnOnAssetsCalculator'
    ).then((mod) => ({
      default: mod.ReturnOnAssetsCalculator,
    })),
  ),
  ReturnOnEquityCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/return-on-equity/ReturnOnEquityCalculator'
    ).then((mod) => ({
      default: mod.ReturnOnEquityCalculator,
    })),
  ),
  RoicCalculator: lazyTool(() =>
    import('@/tools/calculators/roic/RoicCalculator').then((mod) => ({
      default: mod.RoicCalculator,
    })),
  ),
  RothIraCalculator: lazyTool(() =>
    import('@/tools/calculators/roth-ira/RothIraCalculator').then((mod) => ({
      default: mod.RothIraCalculator,
    })),
  ),
  SustainableGrowthRateCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/sustainable-growth-rate/SustainableGrowthRateCalculator'
    ).then((mod) => ({
      default: mod.SustainableGrowthRateCalculator,
    })),
  ),
  SwpCalculator: lazyTool(() =>
    import('@/tools/calculators/swp/SwpCalculator').then((mod) => ({
      default: mod.SwpCalculator,
    })),
  ),
  UnleveredBetaCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/unlevered-beta/UnleveredBetaCalculator'
    ).then((mod) => ({
      default: mod.UnleveredBetaCalculator,
    })),
  ),
  WaccCalculator: lazyTool(() =>
    import('@/tools/calculators/wacc/WaccCalculator').then((mod) => ({
      default: mod.WaccCalculator,
    })),
  ),
  YieldToMaturityCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/yield-to-maturity/YieldToMaturityCalculator'
    ).then((mod) => ({
      default: mod.YieldToMaturityCalculator,
    })),
  ),
  YieldToCallCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/yield-to-call/YieldToCallCalculator'
    ).then((mod) => ({
      default: mod.YieldToCallCalculator,
    })),
  ),
  UkCoinWeightCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/uk-coin-weight/UkCoinWeightCalculator'
    ).then((mod) => ({
      default: mod.UkCoinWeightCalculator,
    })),
  ),
  BuyingPowerCalculator: lazyTool(() =>
    import('@/tools/calculators/buying-power/BuyingPowerCalculator').then(
      (mod) => ({
        default: mod.BuyingPowerCalculator,
      }),
    ),
  ),
  CarryTradeCalculator: lazyTool(() =>
    import('@/tools/calculators/carry-trade/CarryTradeCalculator').then(
      (mod) => ({
        default: mod.CarryTradeCalculator,
      }),
    ),
  ),
  CobbDouglasCalculator: lazyTool(() =>
    import('@/tools/calculators/cobb-douglas/CobbDouglasCalculator').then(
      (mod) => ({
        default: mod.CobbDouglasCalculator,
      }),
    ),
  ),
  CpiInflationCalculator: lazyTool(() =>
    import('@/tools/calculators/cpi-inflation/CpiInflationCalculator').then(
      (mod) => ({
        default: mod.CpiInflationCalculator,
      }),
    ),
  ),
  CurrencyCalculator: lazyTool(() =>
    import('@/tools/calculators/currency/CurrencyCalculator').then((mod) => ({
      default: mod.CurrencyCalculator,
    })),
  ),
  CurrencyForwardCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/currency-forward/CurrencyForwardCalculator'
    ).then((mod) => ({
      default: mod.CurrencyForwardCalculator,
    })),
  ),
  DeadSpaceCalculator: lazyTool(() =>
    import('@/tools/calculators/dead-space/DeadSpaceCalculator').then((mod) => ({
      default: mod.DeadSpaceCalculator,
    })),
  ),
  DeadweightLossCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/deadweight-loss/DeadweightLossCalculator'
    ).then((mod) => ({
      default: mod.DeadweightLossCalculator,
    })),
  ),
  DiscretionaryIncomeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/discretionary-income/DiscretionaryIncomeCalculator'
    ).then((mod) => ({
      default: mod.DiscretionaryIncomeCalculator,
    })),
  ),
  FisherEffectCalculator: lazyTool(() =>
    import('@/tools/calculators/fisher-effect/FisherEffectCalculator').then(
      (mod) => ({
        default: mod.FisherEffectCalculator,
      }),
    ),
  ),
  FabricCalculator: lazyTool(() =>
    import('@/tools/calculators/fabric/FabricCalculator').then((mod) => ({
      default: mod.FabricCalculator,
    })),
  ),
  FaceShapeCalculator: lazyTool(() =>
    import('@/tools/calculators/face-shape/FaceShapeCalculator').then((mod) => ({
      default: mod.FaceShapeCalculator,
    })),
  ),
  FalseNegativePregnancyTestCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/false-negative-pregnancy-test/FalseNegativePregnancyTestCalculator'
    ).then((mod) => ({
      default: mod.FalseNegativePregnancyTestCalculator,
    })),
  ),
  FertilityByAgeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/fertility-by-age/FertilityByAgeCalculator'
    ).then((mod) => ({
      default: mod.FertilityByAgeCalculator,
    })),
  ),
  Fev1FvcRatioCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/fev1-fvc-ratio/Fev1FvcCalculator'
    ).then((mod) => ({
      default: mod.Fev1FvcRatioCalculator,
    })),
  ),
  FisherEquationCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/fisher-equation/FisherEquationCalculator'
    ).then((mod) => ({
      default: mod.FisherEquationCalculator,
    })),
  ),
  ForwardPremiumCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/forward-premium/ForwardPremiumCalculator'
    ).then((mod) => ({
      default: mod.ForwardPremiumCalculator,
    })),
  ),
  ForwardRateCalculator: lazyTool(() =>
    import('@/tools/calculators/forward-rate/ForwardRateCalculator').then(
      (mod) => ({
        default: mod.ForwardRateCalculator,
      }),
    ),
  ),
  FourTScoreCalculator: lazyTool(() =>
    import('@/tools/calculators/four-t-score/FourTScoreCalculator').then(
      (mod) => ({
        default: mod.FourTScoreCalculator,
      }),
    ),
  ),
  FraminghamRiskCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/framingham-risk/FraminghamRiskCalculator'
    ).then((mod) => ({
      default: mod.FraminghamRiskCalculator,
    })),
  ),
  FuturesContractsCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/futures-contracts/FuturesContractsCalculator'
    ).then((mod) => ({
      default: mod.FuturesContractsCalculator,
    })),
  ),
  GabapentinDosageCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/gabapentin-dosage/GabapentinDosageCalculator'
    ).then((mod) => ({
      default: mod.GabapentinDosageCalculator,
    })),
  ),
  ComparativeAdvantageCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/comparative-advantage/ComparativeAdvantageCalculator'
    ).then((mod) => ({
      default: mod.ComparativeAdvantageCalculator,
    })),
  ),
  GdpDeflatorFormulaCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/gdp-deflator-formula/GdpDeflatorCalculator'
    ).then((mod) => ({
      default: mod.GdpDeflatorFormulaCalculator,
    })),
  ),
  GdpGapCalculator: lazyTool(() =>
    import('@/tools/calculators/gdp-gap/GdpGapCalculator').then((mod) => ({
      default: mod.GdpGapCalculator,
    })),
  ),
  GdpGrowthRateCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/gdp-growth-rate/GdpGrowthCalculator'
    ).then((mod) => ({
      default: mod.GdpGrowthRateCalculator,
    })),
  ),
  GdpPerCapitaCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/gdp-per-capita/GdpPerCapitaCalculator'
    ).then((mod) => ({
      default: mod.GdpPerCapitaCalculator,
    })),
  ),
  GiniCoefficientCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/gini-coefficient/GiniCalculator'
    ).then((mod) => ({
      default: mod.GiniCoefficientCalculator,
    })),
  ),
  InflationCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/inflation/InflationCalculator'
    ).then((mod) => ({
      default: mod.InflationCalculator,
    })),
  ),
  LaborForceParticipationRateCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/labor-force-participation/LfprCalculator'
    ).then((mod) => ({
      default: mod.LaborForceParticipationRateCalculator,
    })),
  ),
  LcrCalculator: lazyTool(() =>
    import('@/tools/calculators/lcr/LcrCalculator').then((mod) => ({
      default: mod.LcrCalculator,
    })),
  ),
  LgdCalculator: lazyTool(() =>
    import('@/tools/calculators/lgd/LgdCalculator').then((mod) => ({
      default: mod.LgdCalculator,
    })),
  ),
  LumpsumCalculator: lazyTool(() =>
    import('@/tools/calculators/lumpsum/LumpsumCalculator').then((mod) => ({
      default: mod.LumpsumCalculator,
    })),
  ),
  MoneyMultiplierCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/money-multiplier/MoneyMultiplierCalculator'
    ).then((mod) => ({
      default: mod.MoneyMultiplierCalculator,
    })),
  ),
  MoneySupplyCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/money-supply/MoneySupplyCalculator'
    ).then((mod) => ({
      default: mod.MoneySupplyCalculator,
    })),
  ),
  MoratoriumCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/moratorium/MoratoriumCalculator'
    ).then((mod) => ({
      default: mod.MoratoriumCalculator,
    })),
  ),
  MpcCalculator: lazyTool(() =>
    import('@/tools/calculators/mpc/MpcCalculator').then((mod) => ({
      default: mod.MpcCalculator,
    })),
  ),
  NsfrCalculator: lazyTool(() =>
    import('@/tools/calculators/nsfr/NsfrCalculator').then((mod) => ({
      default: mod.NsfrCalculator,
    })),
  ),
  OkunsLawCalculator: lazyTool(() =>
    import('@/tools/calculators/okuns-law/OkunsLawCalculator').then((mod) => ({
      default: mod.OkunsLawCalculator,
    })),
  ),
  PhillipsCurveCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/phillips-curve/PhillipsCurveCalculator'
    ).then((mod) => ({
      default: mod.PhillipsCurveCalculator,
    })),
  ),
  PomisCalculator: lazyTool(() =>
    import('@/tools/calculators/pomis/PomisCalculator').then((mod) => ({
      default: mod.PomisCalculator,
    })),
  ),
  PpfCalculator: lazyTool(() =>
    import('@/tools/calculators/ppf/PpfCalculator').then((mod) => ({
      default: mod.PpfCalculator,
    })),
  ),
  PppCalculator: lazyTool(() =>
    import('@/tools/calculators/ppp/PppCalculator').then((mod) => ({
      default: mod.PppCalculator,
    })),
  ),
  RentalCommissionCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/rental-commission/RentalCommissionCalculator'
    ).then((mod) => ({
      default: mod.RentalCommissionCalculator,
    })),
  ),
  RentalPropertyCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/rental-property/RentalPropertyCalculator'
    ).then((mod) => ({
      default: mod.RentalPropertyCalculator,
    })),
  ),
  RentSplitCalculator: lazyTool(() =>
    import('@/tools/calculators/rent-split/RentSplitCalculator').then((mod) => ({
      default: mod.RentSplitCalculator,
    })),
  ),
  RentVsBuyCalculator: lazyTool(() =>
    import('@/tools/calculators/rent-vs-buy/RentVsBuyCalculator').then((mod) => ({
      default: mod.RentVsBuyCalculator,
    })),
  ),
  BitcoinEtfCalculator: lazyTool(() =>
    import('@/tools/calculators/bitcoin-etf/BitcoinEtfCalculator').then((mod) => ({
      default: mod.BitcoinEtfCalculator,
    })),
  ),
  BiweeklyMortgageCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/biweekly-mortgage/BiweeklyMortgageCalculator'
    ).then((mod) => ({
      default: mod.BiweeklyMortgageCalculator,
    })),
  ),
  BiWeeklyMortgagePaymentCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/bi-weekly-mortgage-payment/BiWeeklyMortgagePaymentCalculator'
    ).then((mod) => ({
      default: mod.BiWeeklyMortgagePaymentCalculator,
    })),
  ),
  BiweeklyPayCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/biweekly-pay/BiweeklyPayCalculator'
    ).then((mod) => ({
      default: mod.BiweeklyPayCalculator,
    })),
  ),
  SemiMonthlyPayCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/semi-monthly-pay/SemiMonthlyPayCalculator'
    ).then((mod) => ({
      default: mod.SemiMonthlyPayCalculator,
    })),
  ),
  SemitoneCalculator: lazyTool(() =>
    import('@/tools/calculators/semitone/SemitoneCalculator').then((mod) => ({
      default: mod.SemitoneCalculator,
    })),
  ),
  BlackFridayCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/black-friday/BlackFridayCalculator'
    ).then((mod) => ({
      default: mod.BlackFridayCalculator,
    })),
  ),
  BlackScholesCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/black-scholes/BlackScholesCalculator'
    ).then((mod) => ({
      default: mod.BlackScholesCalculator,
    })),
  ),
  DoorHeaderSizeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/door-header-size/DoorHeaderSizeCalculator'
    ).then((mod) => ({
      default: mod.DoorHeaderSizeCalculator,
    })),
  ),
  DueDateCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/due-date/DueDateCalculator'
    ).then((mod) => ({
      default: mod.DueDateCalculator,
    })),
  ),
  DopplerEchoCardiacOutputCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/doppler-echo-cardiac-output/DopplerEchoCardiacOutputCalculator'
    ).then((mod) => ({
      default: mod.DopplerEchoCardiacOutputCalculator,
    })),
  ),
  DukeTreadmillScoreCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/duke-treadmill-score/DukeTreadmillScoreCalculator'
    ).then((mod) => ({
      default: mod.DukeTreadmillScoreCalculator,
    })),
  ),
  BloodDonationDueDateCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/blood-donation-due-date/BloodDonationDueDateCalculator'
    ).then((mod) => ({
      default: mod.BloodDonationDueDateCalculator,
    })),
  ),
  IsBmiPregnancyWeightIndicatorCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/is-bmi-pregnancy-weight-indicator/IsBmiPregnancyWeightIndicatorCalculator'
    ).then((mod) => ({
      default: mod.IsBmiPregnancyWeightIndicatorCalculator,
    })),
  ),
  BloodPregnancyHcgCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/blood-pregnancy-hcg/BloodPregnancyHcgCalculator'
    ).then((mod) => ({
      default: mod.BloodPregnancyHcgCalculator,
    })),
  ),
  BloodPressureCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/blood-pressure/BloodPressureCalculator'
    ).then((mod) => ({
      default: mod.BloodPressureCalculator,
    })),
  ),
  BoatLoanCalculator: lazyTool(() =>
    import('@/tools/calculators/boat-loan/BoatLoanCalculator').then((mod) => ({
      default: mod.BoatLoanCalculator,
    })),
  ),
  BagCalculator: lazyTool(() =>
    import('@/tools/calculators/bag/BagCalculator').then((mod) => ({
      default: mod.BagCalculator,
    })),
  ),
  BoatSpeedCalculator: lazyTool(() =>
    import('@/tools/calculators/boat-speed/BoatSpeedCalculator').then((mod) => ({
      default: mod.BoatSpeedCalculator,
    })),
  ),
  BoostHorsepowerCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/boost-horsepower/BoostHorsepowerCalculator'
    ).then((mod) => ({
      default: mod.BoostHorsepowerCalculator,
    })),
  ),
  EngineHorsepowerCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/engine-horsepower/EngineHorsepowerCalculator'
    ).then((mod) => ({
      default: mod.EngineHorsepowerCalculator,
    })),
  ),
  HorsepowerCalculator: lazyTool(() =>
    import('@/tools/calculators/horsepower/HorsepowerCalculator').then(
      (mod) => ({
        default: mod.HorsepowerCalculator,
      }),
    ),
  ),
  BsfcCalculator: lazyTool(() =>
    import('@/tools/calculators/bsfc/BsfcCalculator').then((mod) => ({
      default: mod.BsfcCalculator,
    })),
  ),
  BodyFatCalculator: lazyTool(() =>
    import('@/tools/calculators/body-fat/BodyFatCalculator').then((mod) => ({
      default: mod.BodyFatCalculator,
    })),
  ),
  BondCalculator: lazyTool(() =>
    import('@/tools/calculators/bond/BondCalculator').then((mod) => ({
      default: mod.BondCalculator,
    })),
  ),
  BondConvexityCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/bond-convexity/BondConvexityCalculator'
    ).then((mod) => ({
      default: mod.BondConvexityCalculator,
    })),
  ),
  BondCurrentYieldCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/bond-current-yield/BondCurrentYieldCalculator'
    ).then((mod) => ({
      default: mod.BondCurrentYieldCalculator,
    })),
  ),
  BondEquivalentYieldCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/bond-equivalent-yield/BondEquivalentYieldCalculator'
    ).then((mod) => ({
      default: mod.BondEquivalentYieldCalculator,
    })),
  ),
  BondPriceCalculator: lazyTool(() =>
    import('@/tools/calculators/bond-price/BondPriceCalculator').then((mod) => ({
      default: mod.BondPriceCalculator,
    })),
  ),
  BondYieldCalculator: lazyTool(() =>
    import('@/tools/calculators/bond-yield/BondYieldCalculator').then((mod) => ({
      default: mod.BondYieldCalculator,
    })),
  ),
  BondYtmCalculator: lazyTool(() =>
    import('@/tools/calculators/bond-ytm/BondYtmCalculator').then((mod) => ({
      default: mod.BondYtmCalculator,
    })),
  ),
  JumboLoanCalculator: lazyTool(() =>
    import('@/tools/calculators/jumbo-loan/JumboLoanCalculator').then((mod) => ({
      default: mod.JumboLoanCalculator,
    })),
  ),
  LandLoanCalculator: lazyTool(() =>
    import('@/tools/calculators/land-loan/LandLoanCalculator').then((mod) => ({
      default: mod.LandLoanCalculator,
    })),
  ),
  LeaseCalculator: lazyTool(() =>
    import('@/tools/calculators/lease/LeaseCalculator').then((mod) => ({
      default: mod.LeaseCalculator,
    })),
  ),
  PagIbigHousingLoanCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/pag-ibig-housing-loan/PagIbigHousingLoanCalculator'
    ).then((mod) => ({
      default: mod.PagIbigHousingLoanCalculator,
    })),
  ),
  RvLoanCalculator: lazyTool(() =>
    import('@/tools/calculators/rv-loan/RvLoanCalculator').then((mod) => ({
      default: mod.RvLoanCalculator,
    })),
  ),
  StudentLoanCalculator: lazyTool(() =>
    import('@/tools/calculators/student-loan/StudentLoanCalculator').then(
      (mod) => ({
        default: mod.StudentLoanCalculator,
      })
    ),
  ),
  StudentLoanForgivenessCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/student-loan-forgiveness/StudentLoanForgivenessCalculator'
    ).then((mod) => ({
      default: mod.StudentLoanForgivenessCalculator,
    })),
  ),
  StudentLoanPaymentCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/student-loan-payment/StudentLoanPaymentCalculator'
    ).then((mod) => ({
      default: mod.StudentLoanPaymentCalculator,
    })),
  ),
  SimpleMortgageCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/simple-mortgage/SimpleMortgageCalculator'
    ).then((mod) => ({
      default: mod.SimpleMortgageCalculator,
    })),
  ),
  LtvCalculator: lazyTool(() =>
    import('@/tools/calculators/ltv/LtvCalculator').then((mod) => ({
      default: mod.LtvCalculator,
    })),
  ),
  LungCancerRiskCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/lung-cancer-risk/LungCancerRiskCalculator'
    ).then((mod) => ({
      default: mod.LungCancerRiskCalculator,
    })),
  ),
  LungCapacityCalculator: lazyTool(() =>
    import('@/tools/calculators/lung-capacity/LungCapacityCalculator').then(
      (mod) => ({
        default: mod.LungCapacityCalculator,
      }),
    ),
  ),
  LungNoduleGrowthRateCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/lung-nodule-growth-rate/LungNoduleGrowthRateCalculator'
    ).then((mod) => ({
      default: mod.LungNoduleGrowthRateCalculator,
    })),
  ),
  Vision2020Calculator: lazyTool(() =>
    import('@/tools/calculators/vision-2020/Vision2020Calculator').then(
      (mod) => ({
        default: mod.Vision2020Calculator,
      }),
    ),
  ),
  VitalCapacityCalculator: lazyTool(() =>
    import('@/tools/calculators/vital-capacity/VitalCapacityCalculator').then(
      (mod) => ({
        default: mod.VitalCapacityCalculator,
      }),
    ),
  ),
  VocalRangeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/vocal-range/VocalRangeCalculator'
    ).then((mod) => ({
      default: mod.VocalRangeCalculator,
    })),
  ),
  ThreeDRenderCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/three-d-render/ThreeDRenderCalculator'
    ).then((mod) => ({
      default: mod.ThreeDRenderCalculator,
    })),
  ),
  AspectRatioCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/aspect-ratio/AspectRatioCalculator'
    ).then((mod) => ({
      default: mod.AspectRatioCalculator,
    })),
  ),
  BlinkFreePhotoCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/blink-free-photo/BlinkFreePhotoCalculator'
    ).then((mod) => ({
      default: mod.BlinkFreePhotoCalculator,
    })),
  ),
  CameraFieldOfViewCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/camera-fov/CameraFovCalculator'
    ).then((mod) => ({
      default: mod.CameraFovCalculator,
    })),
  ),
  ContrastRatioCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/contrast-ratio/ContrastRatioCalculator'
    ).then((mod) => ({
      default: mod.ContrastRatioCalculator,
    })),
  ),
  CropFactorCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/crop-factor/CropFactorCalculator'
    ).then((mod) => ({
      default: mod.CropFactorCalculator,
    })),
  ),
  DepthOfFieldCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/depth-of-field/DepthOfFieldCalculator'
    ).then((mod) => ({
      default: mod.DepthOfFieldCalculator,
    })),
  ),
  ExposureCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/exposure/ExposureCalculator'
    ).then((mod) => ({
      default: mod.ExposureCalculator,
    })),
  ),
  FilmCalculator: lazyTool(() =>
    import('@/tools/calculators/film/FilmCalculator').then((mod) => ({
      default: mod.FilmCalculator,
    })),
  ),
  FocalLengthCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/focal-length/FocalLengthCalculator'
    ).then((mod) => ({
      default: mod.FocalLengthCalculator,
    })),
  ),
  FramesToTimecodeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/frames-to-timecode/FramesToTimecodeCalculator'
    ).then((mod) => ({
      default: mod.FramesToTimecodeCalculator,
    })),
  ),
  HyperfocalDistanceCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/hyperfocal-distance/HyperfocalDistanceCalculator'
    ).then((mod) => ({
      default: mod.HyperfocalDistanceCalculator,
    })),
  ),
  ImageFileSizeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/image-file-size/ImageFileSizeCalculator'
    ).then((mod) => ({
      default: mod.ImageFileSizeCalculator,
    })),
  ),
  ImageRatioCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/image-ratio/ImageRatioCalculator'
    ).then((mod) => ({
      default: mod.ImageRatioCalculator,
    })),
  ),
  MagnificationOfALensCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/magnification-of-a-lens/MagnificationOfALensCalculator'
    ).then((mod) => ({
      default: mod.MagnificationOfALensCalculator,
    })),
  ),
  PixelsToPrintSizeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/pixels-to-print-size/PixelsToPrintSizeCalculator'
    ).then((mod) => ({
      default: mod.PixelsToPrintSizeCalculator,
    })),
  ),
  PpiCalculator: lazyTool(() =>
    import('@/tools/calculators/ppi/PpiCalculator').then((mod) => ({
      default: mod.PpiCalculator,
    })),
  ),
  ProjectorCalculator: lazyTool(() =>
    import('@/tools/calculators/projector/ProjectorCalculator').then((mod) => ({
      default: mod.ProjectorCalculator,
    })),
  ),
  ResolutionScaleCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/resolution-scale/ResolutionScaleCalculator'
    ).then((mod) => ({
      default: mod.ResolutionScaleCalculator,
    })),
  ),
  ScreenSizeCalculator: lazyTool(() =>
    import('@/tools/calculators/screen-size/ScreenSizeCalculator').then(
      (mod) => ({
        default: mod.ScreenSizeCalculator,
      }),
    ),
  ),
  ShutterSpeedCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/shutter-speed/ShutterSpeedCalculator'
    ).then((mod) => ({
      default: mod.ShutterSpeedCalculator,
    })),
  ),
  TimeLapseCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/time-lapse/TimeLapseCalculator'
    ).then((mod) => ({
      default: mod.TimeLapseCalculator,
    })),
  ),
  TimecodeToFramesCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/timecode-to-frames/TimecodeToFramesCalculator'
    ).then((mod) => ({
      default: mod.TimecodeToFramesCalculator,
    })),
  ),
  TvMountingHeightCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/tv-mounting-height/TvMountingHeightCalculator'
    ).then((mod) => ({
      default: mod.TvMountingHeightCalculator,
    })),
  ),
  TvSizeCalculator: lazyTool(() =>
    import('@/tools/calculators/tv-size/TvSizeCalculator').then((mod) => ({
      default: mod.TvSizeCalculator,
    })),
  ),
  VerticalExaggerationCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/vertical-exaggeration/VerticalExaggerationCalculator'
    ).then((mod) => ({
      default: mod.VerticalExaggerationCalculator,
    })),
  ),
  VideoFileSizeByFormatCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/video-file-size-by-format/VideoFileSizeByFormatCalculator'
    ).then((mod) => ({
      default: mod.VideoFileSizeByFormatCalculator,
    })),
  ),
  VideoFrameSizeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/video-frame-size/VideoFrameSizeCalculator'
    ).then((mod) => ({
      default: mod.VideoFrameSizeCalculator,
    })),
  ),
  CdCalculator: lazyTool(() =>
    import('@/tools/calculators/cd/CdCalculator').then((mod) => ({
      default: mod.CdCalculator,
    })),
  ),
  CapitalGainsYieldCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/capital-gains-yield/CapitalGainsYieldCalculator'
    ).then((mod) => ({
      default: mod.CapitalGainsYieldCalculator,
    })),
  ),
  CapitalGainsTaxUkCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/capital-gains-tax-uk/CapitalGainsTaxUkCalculator'
    ).then((mod) => ({
      default: mod.CapitalGainsTaxUkCalculator,
    })),
  ),
  CompoundInterestCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/compound-interest/CompoundInterestCalculator'
    ).then((mod) => ({
      default: mod.CompoundInterestCalculator,
    })),
  ),
  CompoundInterestRateCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/compound-interest-rate/CompoundInterestRateCalculator'
    ).then((mod) => ({
      default: mod.CompoundInterestRateCalculator,
    })),
  ),
  CompressionRatioCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/compression-ratio/CompressionRatioCalculator'
    ).then((mod) => ({
      default: mod.CompressionRatioCalculator,
    })),
  ),
  CompressionRatioToPsiCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/compression-ratio-to-psi/CompressionRatioToPsiCalculator'
    ).then((mod) => ({
      default: mod.CompressionRatioToPsiCalculator,
    })),
  ),
  CompoundGrowthCalculator: lazyTool(() =>
    import('@/tools/calculators/compound-growth/CompoundGrowthCalculator').then((mod) => ({
      default: mod.CompoundGrowthCalculator,
    })),
  ),
  ContinuousCompoundInterestCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/continuous-compound-interest/ContinuousCompoundInterestCalculator'
    ).then((mod) => ({
      default: mod.ContinuousCompoundInterestCalculator,
    })),
  ),
  CouponPaymentCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/coupon-payment/CouponPaymentCalculator'
    ).then((mod) => ({
      default: mod.CouponPaymentCalculator,
    })),
  ),
  CouponRateCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/coupon-rate/CouponRateCalculator'
    ).then((mod) => ({
      default: mod.CouponRateCalculator,
    })),
  ),
  CreditSpreadCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/credit-spread/CreditSpreadCalculator'
    ).then((mod) => ({
      default: mod.CreditSpreadCalculator,
    })),
  ),
  CreditCardCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/credit-card/CreditCardCalculator'
    ).then((mod) => ({
      default: mod.CreditCardCalculator,
    })),
  ),
  CreditCardInterestCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/credit-card-interest/CreditCardInterestCalculator'
    ).then((mod) => ({
      default: mod.CreditCardInterestCalculator,
    })),
  ),
  CreditCardMinimumPaymentCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/credit-card-minimum-payment/CreditCardMinimumPaymentCalculator'
    ).then((mod) => ({
      default: mod.CreditCardMinimumPaymentCalculator,
    })),
  ),
  CreditCardPaymentCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/credit-card-payment/CreditCardPaymentCalculator'
    ).then((mod) => ({
      default: mod.CreditCardPaymentCalculator,
    })),
  ),
  CreditCardPayoffCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/credit-card-payoff/CreditCardPayoffCalculator'
    ).then((mod) => ({
      default: mod.CreditCardPayoffCalculator,
    })),
  ),
  CreditUtilizationCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/credit-utilization/CreditUtilizationCalculator'
    ).then((mod) => ({
      default: mod.CreditUtilizationCalculator,
    })),
  ),
  CrossExchangeRateCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/cross-exchange-rate/CrossExchangeRateCalculator'
    ).then((mod) => ({
      default: mod.CrossExchangeRateCalculator,
    })),
  ),
  CrossStitchCalculator: lazyTool(() =>
    import('@/tools/calculators/cross-stitch/CrossStitchCalculator').then(
      (mod) => ({
        default: mod.CrossStitchCalculator,
      }),
    ),
  ),
  CrosswindCalculator: lazyTool(() =>
    import('@/tools/calculators/crosswind/CrosswindCalculator').then((mod) => ({
      default: mod.CrosswindCalculator,
    })),
  ),
  CrownRumpLengthCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/crown-rump-length/CrownRumpLengthCalculator'
    ).then((mod) => ({
      default: mod.CrownRumpLengthCalculator,
    })),
  ),
  DiscountedCashFlowCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/discounted-cash-flow/DiscountedCashFlowCalculator'
    ).then((mod) => ({
      default: mod.DiscountedCashFlowCalculator,
    })),
  ),
  DiscountRateCalculator: lazyTool(() =>
    import('@/tools/calculators/discount-rate/DiscountRateCalculator').then((mod) => ({
      default: mod.DiscountRateCalculator,
    })),
  ),
  DiscountCalculator: lazyTool(() =>
    import('@/tools/calculators/discount/DiscountCalculator').then((mod) => ({
      default: mod.DiscountCalculator,
    })),
  ),
  DoubleDiscountCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/double-discount/DoubleDiscountCalculator'
    ).then((mod) => ({
      default: mod.DoubleDiscountCalculator,
    })),
  ),
  DriveTimeCalculator: lazyTool(() =>
    import('@/tools/calculators/drive-time/DriveTimeCalculator').then((mod) => ({
      default: mod.DriveTimeCalculator,
    })),
  ),
  EngineHoursToMilesConverter: lazyTool(() =>
    import(
      '@/tools/calculators/engine-hours-to-miles/EngineHoursToMilesCalculator'
    ).then((mod) => ({
      default: mod.EngineHoursToMilesConverter,
    })),
  ),
  FlightRadiationCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/flight-radiation/FlightRadiationCalculator'
    ).then((mod) => ({
      default: mod.FlightRadiationCalculator,
    })),
  ),
  FretCalculator: lazyTool(() =>
    import('@/tools/calculators/fret/FretCalculator').then((mod) => ({
      default: mod.FretCalculator,
    })),
  ),
  FuelConsumptionCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/fuel-consumption/FuelConsumptionCalculator'
    ).then((mod) => ({
      default: mod.FuelConsumptionCalculator,
    })),
  ),
  FuelCostCalculator: lazyTool(() =>
    import('@/tools/calculators/fuel-cost/FuelCostCalculator').then((mod) => ({
      default: mod.FuelCostCalculator,
    })),
  ),
  FuelDistanceCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/fuel-distance/FuelDistanceCalculator'
    ).then((mod) => ({
      default: mod.FuelDistanceCalculator,
    })),
  ),
  FuelInjectorCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/fuel-injector/FuelInjectorCalculator'
    ).then((mod) => ({
      default: mod.FuelInjectorCalculator,
    })),
  ),
  FuelMileageCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/fuel-mileage/FuelMileageCalculator'
    ).then((mod) => ({
      default: mod.FuelMileageCalculator,
    })),
  ),
  FuelPumpCalculator: lazyTool(() =>
    import('@/tools/calculators/fuel-pump/FuelPumpCalculator').then((mod) => ({
      default: mod.FuelPumpCalculator,
    })),
  ),
  GasCalculator: lazyTool(() =>
    import('@/tools/calculators/gas/GasCalculator').then((mod) => ({
      default: mod.GasCalculator,
    })),
  ),
  GasMileageCalculator: lazyTool(() =>
    import('@/tools/calculators/gas-mileage/GasMileageCalculator').then(
      (mod) => ({
        default: mod.GasMileageCalculator,
      }),
    ),
  ),
  GasOilRatioCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/gas-oil-ratio/GasOilRatioCalculator'
    ).then((mod) => ({
      default: mod.GasOilRatioCalculator,
    })),
  ),
  GuitarStringTensionCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/guitar-string-tension/GuitarStringTensionCalculator'
    ).then((mod) => ({
      default: mod.GuitarStringTensionCalculator,
    })),
  ),
  GvwrCalculator: lazyTool(() =>
    import('@/tools/calculators/gvwr/GvwrCalculator').then((mod) => ({
      default: mod.GvwrCalculator,
    })),
  ),
  IdlingFuelConsumptionCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/idling-fuel-consumption/IdlingFuelConsumptionCalculator'
    ).then((mod) => ({
      default: mod.IdlingFuelConsumptionCalculator,
    })),
  ),
  MilesPerYearCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/miles-per-year/MilesPerYearCalculator'
    ).then((mod) => ({
      default: mod.MilesPerYearCalculator,
    })),
  ),
  MilesToDollarsCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/miles-to-dollars/MilesToDollarsCalculator'
    ).then((mod) => ({
      default: mod.MilesToDollarsCalculator,
    })),
  ),
  MilesToHoursConverter: lazyTool(() =>
    import(
      '@/tools/calculators/miles-to-hours/MilesToHoursCalculator'
    ).then((mod) => ({
      default: mod.MilesToHoursConverter,
    })),
  ),
  MpgCalculator: lazyTool(() =>
    import('@/tools/calculators/mpg/MpgCalculator').then((mod) => ({
      default: mod.MpgCalculator,
    })),
  ),
  NauticalMileCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/nautical-mile/NauticalMileCalculator'
    ).then((mod) => ({
      default: mod.NauticalMileCalculator,
    })),
  ),
  PulsePerMileCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/pulse-per-mile/PulsePerMileCalculator'
    ).then((mod) => ({
      default: mod.PulsePerMileCalculator,
    })),
  ),
  RpmCalculator: lazyTool(() =>
    import('@/tools/calculators/rpm/RpmCalculator').then((mod) => ({
      default: mod.RpmCalculator,
    })),
  ),
  SpeakerBoxCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/speaker-box/SpeakerBoxCalculator'
    ).then((mod) => ({
      default: mod.SpeakerBoxCalculator,
    })),
  ),
  SpeedCalculator: lazyTool(() =>
    import('@/tools/calculators/speed/SpeedCalculator').then((mod) => ({
      default: mod.SpeedCalculator,
    })),
  ),
  SpeedometerGearCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/speedometer-gear/SpeedometerGearCalculator'
    ).then((mod) => ({
      default: mod.SpeedometerGearCalculator,
    })),
  ),
  TeslaChargingCostCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/tesla-charging-cost/TeslaChargingCostCalculator'
    ).then((mod) => ({
      default: mod.TeslaChargingCostCalculator,
    })),
  ),
  TicketOptimizerCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/ticket-optimizer/TicketOptimizerCalculator'
    ).then((mod) => ({
      default: mod.TicketOptimizerCalculator,
    })),
  ),
  TireSizeCalculator: lazyTool(() =>
    import('@/tools/calculators/tire-size/TireSizeCalculator').then((mod) => ({
      default: mod.TireSizeCalculator,
    })),
  ),
  TrafficDensityCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/traffic-density/TrafficDensityCalculator'
    ).then((mod) => ({
      default: mod.TrafficDensityCalculator,
    })),
  ),
  TramadolDosageCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/tramadol-dosage/TramadolDosageCalculator'
    ).then((mod) => ({
      default: mod.TramadolDosageCalculator,
    })),
  ),
  TramadolForDogsCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/tramadol-for-dogs/TramadolForDogsCalculator'
    ).then((mod) => ({
      default: mod.TramadolForDogsCalculator,
    })),
  ),
  TreeAgeCalculator: lazyTool(() =>
    import('@/tools/calculators/tree-age/TreeAgeCalculator').then((mod) => ({
      default: mod.TreeAgeCalculator,
    })),
  ),
  TreeDiameterCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/tree-diameter/TreeDiameterCalculator'
    ).then((mod) => ({
      default: mod.TreeDiameterCalculator,
    })),
  ),
  TreeHeightCalculator: lazyTool(() =>
    import('@/tools/calculators/tree-height/TreeHeightCalculator').then(
      (mod) => ({
        default: mod.TreeHeightCalculator,
      }),
    ),
  ),
  TreeLeavesCalculator: lazyTool(() =>
    import('@/tools/calculators/tree-leaves/TreeLeavesCalculator').then(
      (mod) => ({
        default: mod.TreeLeavesCalculator,
      }),
    ),
  ),
  TreeSpacingCalculator: lazyTool(() =>
    import('@/tools/calculators/tree-spacing/TreeSpacingCalculator').then(
      (mod) => ({
        default: mod.TreeSpacingCalculator,
      }),
    ),
  ),
  TreeValueCalculator: lazyTool(() =>
    import('@/tools/calculators/tree-value/TreeValueCalculator').then(
      (mod) => ({
        default: mod.TreeValueCalculator,
      }),
    ),
  ),
  TrihybridCrossCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/trihybrid-cross/TrihybridCrossCalculator'
    ).then((mod) => ({
      default: mod.TrihybridCrossCalculator,
    })),
  ),
  TurtleTankCalculator: lazyTool(() =>
    import('@/tools/calculators/turtle-tank/TurtleTankCalculator').then(
      (mod) => ({
        default: mod.TurtleTankCalculator,
      }),
    ),
  ),
  VaporPressureDeficitCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/vapor-pressure-deficit/VaporPressureDeficitCalculator'
    ).then((mod) => ({
      default: mod.VaporPressureDeficitCalculator,
    })),
  ),
  VegetableSeedCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/vegetable-seed/VegetableSeedCalculator'
    ).then((mod) => ({
      default: mod.VegetableSeedCalculator,
    })),
  ),
  VegetableYieldCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/vegetable-yield/VegetableYieldCalculator'
    ).then((mod) => ({
      default: mod.VegetableYieldCalculator,
    })),
  ),
  WastewaterCalculator: lazyTool(() =>
    import('@/tools/calculators/wastewater/WastewaterCalculator').then(
      (mod) => ({
        default: mod.WastewaterCalculator,
      }),
    ),
  ),
  WaterPotentialCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/water-potential/WaterPotentialCalculator'
    ).then((mod) => ({
      default: mod.WaterPotentialCalculator,
    })),
  ),
  WaterSolubleFertilizerCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/water-soluble-fertilizer/WaterSolubleFertilizerCalculator'
    ).then((mod) => ({
      default: mod.WaterSolubleFertilizerCalculator,
    })),
  ),
  AiWaterFootprintCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/ai-water-footprint/AiWaterFootprintCalculator'
    ).then((mod) => ({
      default: mod.AiWaterFootprintCalculator,
    })),
  ),
  BenzoapyreneCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/benzoapyrene/BenzoapyreneCalculator'
    ).then((mod) => ({
      default: mod.BenzoapyreneCalculator,
    })),
  ),
  BooksVsEbooksCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/books-vs-ebooks/BooksVsEbooksCalculator'
    ).then((mod) => ({
      default: mod.BooksVsEbooksCalculator,
    })),
  ),
  CarVsBikeCalculator: lazyTool(() =>
    import('@/tools/calculators/car-vs-bike/CarVsBikeCalculator').then(
      (mod) => ({
        default: mod.CarVsBikeCalculator,
      }),
    ),
  ),
  CarryingCapacityCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/carrying-capacity/CarryingCapacityCalculator'
    ).then((mod) => ({
      default: mod.CarryingCapacityCalculator,
    })),
  ),
  CigaretteButtsCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/cigarette-butts/CigaretteButtsCalculator'
    ).then((mod) => ({
      default: mod.CigaretteButtsCalculator,
    })),
  ),
  Co2BreathingEmissionCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/co2-breathing-emission/Co2BreathingEmissionCalculator'
    ).then((mod) => ({
      default: mod.Co2BreathingEmissionCalculator,
    })),
  ),
  Covid19WasteCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/covid-19-waste/Covid19WasteCalculator'
    ).then((mod) => ({
      default: mod.Covid19WasteCalculator,
    })),
  ),
  CryptocurrencyFootprintCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/cryptocurrency-footprint/CryptocurrencyFootprintCalculator'
    ).then((mod) => ({
      default: mod.CryptocurrencyFootprintCalculator,
    })),
  ),
  DripFaucetCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/drip-faucet/DripFaucetCalculator'
    ).then((mod) => ({
      default: mod.DripFaucetCalculator,
    })),
  ),
  EcoFriendlyBagsCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/eco-friendly-bags/EcoFriendlyBagsCalculator'
    ).then((mod) => ({
      default: mod.EcoFriendlyBagsCalculator,
    })),
  ),
  FishMercuryCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/fish-mercury/FishMercuryCalculator'
    ).then((mod) => ({
      default: mod.FishMercuryCalculator,
    })),
  ),
  FlightCarbonFootprintCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/flight-carbon-footprint/FlightCarbonFootprintCalculator'
    ).then((mod) => ({
      default: mod.FlightCarbonFootprintCalculator,
    })),
  ),
  GlobalPlasticPolicyCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/global-plastic-policy/GlobalPlasticPolicyCalculator'
    ).then((mod) => ({
      default: mod.GlobalPlasticPolicyCalculator,
    })),
  ),
  HandDryingFootprintCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/hand-drying-footprint/HandDryingFootprintCalculator'
    ).then((mod) => ({
      default: mod.HandDryingFootprintCalculator,
    })),
  ),
  HydroelectricPowerCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/hydroelectric-power/HydroelectricPowerCalculator'
    ).then((mod) => ({
      default: mod.HydroelectricPowerCalculator,
    })),
  ),
  KayaIdentityCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/kaya-identity/KayaIdentityCalculator'
    ).then((mod) => ({
      default: mod.KayaIdentityCalculator,
    })),
  ),
  MeatFootprintCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/meat-footprint/MeatFootprintCalculator'
    ).then((mod) => ({
      default: mod.MeatFootprintCalculator,
    })),
  ),
  OlympicGamesSustainabilityCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/olympic-games-sustainability/OlympicGamesSustainabilityCalculator'
    ).then((mod) => ({
      default: mod.OlympicGamesSustainabilityCalculator,
    })),
  ),
  PassiveHouseSavingsCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/passive-house-savings/PassiveHouseSavingsCalculator'
    ).then((mod) => ({
      default: mod.PassiveHouseSavingsCalculator,
    })),
  ),
  PlugInHybridEconomyCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/plug-in-hybrid-economy/PlugInHybridEconomyCalculator'
    ).then((mod) => ({
      default: mod.PlugInHybridEconomyCalculator,
    })),
  ),
  PlasticFootprintCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/plastic-footprint/PlasticFootprintCalculator'
    ).then((mod) => ({
      default: mod.PlasticFootprintCalculator,
    })),
  ),
  ReduceYourPlasticCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/reduce-your-plastic/ReduceYourPlasticCalculator'
    ).then((mod) => ({
      default: mod.ReduceYourPlasticCalculator,
    })),
  ),
  ShannonDiversityIndexCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/shannon-diversity-index/ShannonDiversityIndexCalculator'
    ).then((mod) => ({
      default: mod.ShannonDiversityIndexCalculator,
    })),
  ),
  SolarPanelCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/solar-panel/SolarPanelCalculator'
    ).then((mod) => ({
      default: mod.SolarPanelCalculator,
    })),
  ),
  SolarPanelWattageCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/solar-panel-wattage/SolarPanelWattageCalculator'
    ).then((mod) => ({
      default: mod.SolarPanelWattageCalculator,
    })),
  ),
  TapWaterCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/tap-water/TapWaterCalculator'
    ).then((mod) => ({
      default: mod.TapWaterCalculator,
    })),
  ),
  TreeBenefitsCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/tree-benefits/TreeBenefitsCalculator'
    ).then((mod) => ({
      default: mod.TreeBenefitsCalculator,
    })),
  ),
  VeganFootprintCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/vegan-footprint/VeganFootprintCalculator'
    ).then((mod) => ({
      default: mod.VeganFootprintCalculator,
    })),
  ),
  WaterDemandCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/water-demand/WaterDemandCalculator'
    ).then((mod) => ({
      default: mod.WaterDemandCalculator,
    })),
  ),
  WindTurbineCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/wind-turbine/WindTurbineCalculator'
    ).then((mod) => ({
      default: mod.WindTurbineCalculator,
    })),
  ),
  WindTurbineProfitCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/wind-turbine-profit/WindTurbineProfitCalculator'
    ).then((mod) => ({
      default: mod.WindTurbineProfitCalculator,
    })),
  ),
  ChristmasTreeFootprintCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/christmas-tree-footprint/ChristmasTreeFootprintCalculator'
    ).then((mod) => ({
      default: mod.ChristmasTreeFootprintCalculator,
    })),
  ),
  TripleDiscountCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/triple-discount/TripleDiscountCalculator'
    ).then((mod) => ({
      default: mod.TripleDiscountCalculator,
    })),
  ),
  TurboSizeCalculator: lazyTool(() =>
    import('@/tools/calculators/turbo-size/TurboSizeCalculator').then((mod) => ({
      default: mod.TurboSizeCalculator,
    })),
  ),
  WheelHorsepowerCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/wheel-horsepower/WheelHorsepowerCalculator'
    ).then((mod) => ({
      default: mod.WheelHorsepowerCalculator,
    })),
  ),
  WheelOffsetCalculator: lazyTool(() =>
    import('@/tools/calculators/wheel-offset/WheelOffsetCalculator').then(
      (mod) => ({
        default: mod.WheelOffsetCalculator,
      }),
    ),
  ),
  WinchSizeCalculator: lazyTool(() =>
    import('@/tools/calculators/winch-size/WinchSizeCalculator').then(
      (mod) => ({
        default: mod.WinchSizeCalculator,
      }),
    ),
  ),
  WindsockCalculator: lazyTool(() =>
    import('@/tools/calculators/windsock/WindsockCalculator').then((mod) => ({
      default: mod.WindsockCalculator,
    })),
  ),
  EffectiveAnnualYieldCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/effective-annual-yield/EffectiveAnnualYieldCalculator'
    ).then((mod) => ({
      default: mod.EffectiveAnnualYieldCalculator,
    })),
  ),
  EffectiveInterestRateCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/effective-interest-rate/EffectiveInterestRateCalculator'
    ).then((mod) => ({
      default: mod.EffectiveInterestRateCalculator,
    })),
  ),
  EjectionFractionCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/ejection-fraction/EjectionFractionCalculator'
    ).then((mod) => ({
      default: mod.EjectionFractionCalculator,
    })),
  ),
  EndingInventoryCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/ending-inventory/EndingInventoryCalculator'
    ).then((mod) => ({
      default: mod.EndingInventoryCalculator,
    })),
  ),
  EoqCalculator: lazyTool(() =>
    import('@/tools/calculators/eoq/EoqCalculator').then((mod) => ({
      default: mod.EoqCalculator,
    })),
  ),
  EortcBladderCancerRecurrenceProgressionCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/eortc-bladder-cancer-recurrence-progression/EortcBladderCancerRecurrenceProgressionCalculator'
    ).then((mod) => ({
      default: mod.EortcBladderCancerRecurrenceProgressionCalculator,
    })),
  ),
  EroaMitralRegurgitationCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/eroa-mitral-regurgitation/EroaMitralRegurgitationCalculator'
    ).then((mod) => ({
      default: mod.EroaMitralRegurgitationCalculator,
    })),
  ),
  ExpectedUtilityCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/expected-utility/ExpectedUtilityCalculator'
    ).then((mod) => ({
      default: mod.ExpectedUtilityCalculator,
    })),
  ),
  FreeCashFlowCalculator: lazyTool(() =>
    import('@/tools/calculators/free-cash-flow/FreeCashFlowCalculator').then(
      (mod) => ({
        default: mod.FreeCashFlowCalculator,
      })
    ),
  ),
  FundalHeightCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/fundal-height/FundalHeightCalculator'
    ).then((mod) => ({
      default: mod.FundalHeightCalculator,
    })),
  ),
  FcfeCalculator: lazyTool(() =>
    import('@/tools/calculators/fcfe/FcfeCalculator').then((mod) => ({
      default: mod.FcfeCalculator,
    })),
  ),
  FcffCalculator: lazyTool(() =>
    import('@/tools/calculators/fcff/FcffCalculator').then((mod) => ({
      default: mod.FcffCalculator,
    })),
  ),
  FetalWeightPercentileCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/fetal-weight-percentile/FetalWeightPercentileCalculator'
    ).then((mod) => ({
      default: mod.FetalWeightPercentileCalculator,
    })),
  ),
  FfoCalculator: lazyTool(() =>
    import('@/tools/calculators/ffo/FfoCalculator').then((mod) => ({
      default: mod.FfoCalculator,
    })),
  ),
  FibonacciRetracementCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/fibonacci-retracement/FibonacciRetracementCalculator'
    ).then((mod) => ({
      default: mod.FibonacciRetracementCalculator,
    })),
  ),
  FicaTaxCalculator: lazyTool(() =>
    import('@/tools/calculators/fica-tax/FicaTaxCalculator').then((mod) => ({
      default: mod.FicaTaxCalculator,
    })),
  ),
  FreeFloatCalculator: lazyTool(() =>
    import('@/tools/calculators/free-float/FreeFloatCalculator').then(
      (mod) => ({
        default: mod.FreeFloatCalculator,
      }),
    ),
  ),
  LeveredFreeCashFlowCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/levered-free-cash-flow/LeveredFreeCashFlowCalculator'
    ).then((mod) => ({
      default: mod.LeveredFreeCashFlowCalculator,
    })),
  ),
  UnpaidWorkCalculator: lazyTool(() =>
    import('@/tools/calculators/unpaid-work/UnpaidWorkCalculator').then(
      (mod) => ({
        default: mod.UnpaidWorkCalculator,
      }),
    ),
  ),
  UsIncomePercentileCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/us-income-percentile/UsIncomePercentileCalculator'
    ).then((mod) => ({
      default: mod.UsIncomePercentileCalculator,
    })),
  ),
  UnleveredFreeCashFlowCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/unlevered-free-cash-flow/UnleveredFreeCashFlowCalculator'
    ).then((mod) => ({
      default: mod.UnleveredFreeCashFlowCalculator,
    })),
  ),
  TrumpAccountsCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/trump-accounts/TrumpAccountsCalculator'
    ).then((mod) => ({
      default: mod.TrumpAccountsCalculator,
    })),
  ),
  TrumpsTaxesVsYourTaxesCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/trumps-taxes-vs-your-taxes/TrumpsTaxesVsYourTaxesCalculator'
    ).then((mod) => ({
      default: mod.TrumpsTaxesVsYourTaxesCalculator,
    })),
  ),
  TwinPregnancyWeightGainCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/twin-pregnancy-weight-gain/TwinPregnancyWeightGainCalculator'
    ).then((mod) => ({
      default: mod.TwinPregnancyWeightGainCalculator,
    })),
  ),
  TylenolDosageCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/tylenol-dosage/TylenolDosageCalculator'
    ).then((mod) => ({
      default: mod.TylenolDosageCalculator,
    })),
  ),
  VaDisabilityCalculator: lazyTool(() =>
    import('@/tools/calculators/va-disability/VaDisabilityCalculator').then(
      (mod) => ({
        default: mod.VaDisabilityCalculator,
      }),
    ),
  ),
  ZakatCalculator: lazyTool(() =>
    import('@/tools/calculators/zakat/ZakatCalculator').then((mod) => ({
      default: mod.ZakatCalculator,
    })),
  ),
  VatCalculator: lazyTool(() =>
    import('@/tools/calculators/vat/VatCalculator').then((mod) => ({
      default: mod.VatCalculator,
    })),
  ),
  WeeklyPayCalculator: lazyTool(() =>
    import('@/tools/calculators/weekly-pay/WeeklyPayCalculator').then((mod) => ({
      default: mod.WeeklyPayCalculator,
    })),
  ),
  WhatToOfferOnAHouseCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/what-to-offer-on-a-house/WhatToOfferOnAHouseCalculator'
    ).then((mod) => ({
      default: mod.WhatToOfferOnAHouseCalculator,
    })),
  ),
  CombinedRatioCalculator: lazyTool(() =>
    import('@/tools/calculators/combined-ratio/CombinedRatioCalculator').then((mod) => ({
      default: mod.CombinedRatioCalculator,
    })),
  ),
  CustomerEffortScoreCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/customer-effort-score/CustomerEffortScoreCalculator'
    ).then((mod) => ({
      default: mod.CustomerEffortScoreCalculator,
    })),
  ),
  DartRateCalculator: lazyTool(() =>
    import('@/tools/calculators/dart-rate/DartRateCalculator').then((mod) => ({
      default: mod.DartRateCalculator,
    })),
  ),
  HrSoftwareRoiCalculator: lazyTool(() =>
    import('@/tools/calculators/hr-software-roi/HrSoftwareRoiCalculator').then(
      (mod) => ({
        default: mod.HrSoftwareRoiCalculator,
      }),
    ),
  ),
  LossRatioCalculator: lazyTool(() =>
    import('@/tools/calculators/loss-ratio/LossRatioCalculator').then((mod) => ({
      default: mod.LossRatioCalculator,
    })),
  ),
  NpsCalculator: lazyTool(() =>
    import('@/tools/calculators/nps/NpsCalculator').then((mod) => ({
      default: mod.NpsCalculator,
    })),
  ),
  RemoteVsOnLocationWorkersCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/remote-vs-on-location-workers/RemoteVsOnLocationCalculator'
    ).then((mod) => ({
      default: mod.RemoteVsOnLocationWorkersCalculator,
    })),
  ),
  TrirCalculator: lazyTool(() =>
    import('@/tools/calculators/trir/TrirCalculator').then((mod) => ({
      default: mod.TrirCalculator,
    })),
  ),
  AverageReturnCalculator: lazyTool(() =>
    import('@/tools/calculators/average-return/AverageReturnCalculator').then(
      (mod) => ({
        default: mod.AverageReturnCalculator,
      }),
    ),
  ),
  AverageVariableCostCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/average-variable-cost/AverageVariableCostCalculator'
    ).then((mod) => ({
      default: mod.AverageVariableCostCalculator,
    })),
  ),
  MaximumDrawdownCalculator: lazyTool(() =>
    import('@/tools/calculators/maximum-drawdown/MaximumDrawdownCalculator').then(
      (mod) => ({
        default: mod.MaximumDrawdownCalculator,
      }),
    ),
  ),
  FiftyThirtyTwentyCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/fifty-thirty-twenty-rule/FiftyThirtyTwentyCalculator'
    ).then((mod) => ({
      default: mod.FiftyThirtyTwentyCalculator,
    })),
  ),
  ApcCalculator: lazyTool(() =>
    import('@/tools/calculators/apc/ApcCalculator').then((mod) => ({
      default: mod.ApcCalculator,
    })),
  ),
  AccrualRatioCalculator: lazyTool(() =>
    import('@/tools/calculators/accrual-ratio/AccrualRatioCalculator').then(
      (mod) => ({
        default: mod.AccrualRatioCalculator,
      })
    ),
  ),
  ActualCashValueCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/actual-cash-value/ActualCashValueCalculator'
    ).then((mod) => ({
      default: mod.ActualCashValueCalculator,
    })),
  ),
  BankReconciliationCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/bank-reconciliation/BankReconciliationCalculator'
    ).then((mod) => ({
      default: mod.BankReconciliationCalculator,
    })),
  ),
  CapRateCalculator: lazyTool(() =>
    import('@/tools/calculators/cap-rate/CapRateCalculator').then((mod) => ({
      default: mod.CapRateCalculator,
    })),
  ),
  CashConversionCycleCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/cash-conversion-cycle/CashConversionCycleCalculator'
    ).then((mod) => ({
      default: mod.CashConversionCycleCalculator,
    })),
  ),
  ConsumerSurplusCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/consumer-surplus/ConsumerSurplusCalculator'
    ).then((mod) => ({
      default: mod.ConsumerSurplusCalculator,
    })),
  ),
  CrossPriceElasticityCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/cross-price-elasticity/CrossPriceElasticityCalculator'
    ).then((mod) => ({
      default: mod.CrossPriceElasticityCalculator,
    })),
  ),
  CurrentRatioCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/current-ratio/CurrentRatioCalculator'
    ).then((mod) => ({
      default: mod.CurrentRatioCalculator,
    })),
  ),
  DegreeOfOperatingLeverageCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/degree-of-operating-leverage/DegreeOfOperatingLeverageCalculator'
    ).then((mod) => ({
      default: mod.DegreeOfOperatingLeverageCalculator,
    })),
  ),
  DioCalculator: lazyTool(() =>
    import('@/tools/calculators/dio/DioCalculator').then((mod) => ({
      default: mod.DioCalculator,
    })),
  ),
  DpoCalculator: lazyTool(() =>
    import('@/tools/calculators/dpo/DpoCalculator').then((mod) => ({
      default: mod.DpoCalculator,
    })),
  ),
  DsoCalculator: lazyTool(() =>
    import('@/tools/calculators/dso/DsoCalculator').then((mod) => ({
      default: mod.DsoCalculator,
    })),
  ),
  CashOnCashReturnCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/cash-on-cash-return/CashOnCashReturnCalculator'
    ).then((mod) => ({
      default: mod.CashOnCashReturnCalculator,
    })),
  ),
  CarAffordabilityCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/car-affordability/CarAffordabilityCalculator'
    ).then((mod) => ({
      default: mod.CarAffordabilityCalculator,
    })),
  ),
  CellPhonePlanCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/cell-phone-plan/CellPhonePlanCalculator'
    ).then((mod) => ({
      default: mod.CellPhonePlanCalculator,
    })),
  ),
  CollegeCostCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/college-cost/CollegeCostCalculator'
    ).then((mod) => ({
      default: mod.CollegeCostCalculator,
    })),
  ),
  DreamComeTrueCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/dream-come-true/DreamComeTrueCalculator'
    ).then((mod) => ({
      default: mod.DreamComeTrueCalculator,
    })),
  ),
  EarnestMoneyCalculator: lazyTool(() =>
    import('@/tools/calculators/earnest-money/EarnestMoneyCalculator').then(
      (mod) => ({
        default: mod.EarnestMoneyCalculator,
      })
    )
  ),
  EmergencyFundCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/emergency-fund/EmergencyFundCalculator'
    ).then((mod) => ({
      default: mod.EmergencyFundCalculator,
    })),
  ),
  EndotrachealTubeSizeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/endotracheal-tube-size/EndotrachealTubeSizeCalculator'
    ).then((mod) => ({
      default: mod.EndotrachealTubeSizeCalculator,
    })),
  ),
  FinanceCalculator: lazyTool(() =>
    import('@/tools/calculators/finance/FinanceCalculator').then((mod) => ({
      default: mod.FinanceCalculator,
    })),
  ),
  FinanceChargeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/finance-charge/FinanceChargeCalculator'
    ).then((mod) => ({
      default: mod.FinanceChargeCalculator,
    })),
  ),
  FinancialLeverageRatioCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/financial-leverage-ratio/FinancialLeverageRatioCalculator'
    ).then((mod) => ({
      default: mod.FinancialLeverageRatioCalculator,
    })),
  ),
  FireCalculator: lazyTool(() =>
    import('@/tools/calculators/fire/FireCalculator').then((mod) => ({
      default: mod.FireCalculator,
    })),
  ),
  FixedAssetTurnoverRatioCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/fixed-asset-turnover-ratio/FixedAssetTurnoverRatioCalculator'
    ).then((mod) => ({
      default: mod.FixedAssetTurnoverRatioCalculator,
    })),
  ),
  GiftOfEquityCalculator: lazyTool(() =>
    import('@/tools/calculators/gift-of-equity/GiftOfEquityCalculator').then(
      (mod) => ({
        default: mod.GiftOfEquityCalculator,
      })
    )
  ),
  GoldMeltCalculator: lazyTool(() =>
    import('@/tools/calculators/gold-melt/GoldMeltCalculator').then((mod) => ({
      default: mod.GoldMeltCalculator,
    })),
  ),
  GloveSizeCalculator: lazyTool(() =>
    import('@/tools/calculators/glove-size/GloveSizeCalculator').then(
      (mod) => ({
        default: mod.GloveSizeCalculator,
      }),
    ),
  ),
  GoodwillCalculator: lazyTool(() =>
    import('@/tools/calculators/goodwill/GoodwillCalculator').then((mod) => ({
      default: mod.GoodwillCalculator,
    })),
  ),
  HalfSquareTriangleCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/half-square-triangle/HalfSquareTriangleCalculator'
    ).then((mod) => ({
      default: mod.HalfSquareTriangleCalculator,
    })),
  ),
  HatSizeCalculator: lazyTool(() =>
    import('@/tools/calculators/hat-size/HatSizeCalculator').then((mod) => ({
      default: mod.HatSizeCalculator,
    })),
  ),
  HexagonQuiltCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/hexagon-quilt/HexagonQuiltCalculator'
    ).then((mod) => ({
      default: mod.HexagonQuiltCalculator,
    })),
  ),
  IncomeElasticityOfDemandCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/income-elasticity-of-demand/IncomeElasticityOfDemandCalculator'
    ).then((mod) => ({
      default: mod.IncomeElasticityOfDemandCalculator,
    })),
  ),
  InventoryTurnoverCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/inventory-turnover/InventoryTurnoverCalculator'
    ).then((mod) => ({
      default: mod.InventoryTurnoverCalculator,
    })),
  ),
  JacketSizeCalculator: lazyTool(() =>
    import('@/tools/calculators/jacket-size/JacketSizeCalculator').then(
      (mod) => ({
        default: mod.JacketSizeCalculator,
      }),
    ),
  ),
  JeansSizeCalculator: lazyTool(() =>
    import('@/tools/calculators/jeans-size/JeansSizeCalculator').then(
      (mod) => ({
        default: mod.JeansSizeCalculator,
      }),
    ),
  ),
  LifetimeEarningsCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/lifetime-earnings/LifetimeEarningsCalculator'
    ).then((mod) => ({
      default: mod.LifetimeEarningsCalculator,
    })),
  ),
  LifoInventoryCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/lifo-inventory/LifoInventoryCalculator'
    ).then((mod) => ({
      default: mod.LifoInventoryCalculator,
    })),
  ),
  LightsCriteriaCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/lights-criteria/LightsCriteriaCalculator'
    ).then((mod) => ({
      default: mod.LightsCriteriaCalculator,
    })),
  ),
  LongTermCareCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/long-term-care/LongTermCareCalculator'
    ).then((mod) => ({
      default: mod.LongTermCareCalculator,
    })),
  ),
  LostSocksCalculator: lazyTool(() =>
    import('@/tools/calculators/lost-socks/LostSocksCalculator').then(
      (mod) => ({
        default: mod.LostSocksCalculator,
      }),
    ),
  ),
  MegaMillionsPayoutCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/mega-millions-payout/MegaMillionsPayoutCalculator'
    ).then((mod) => ({
      default: mod.MegaMillionsPayoutCalculator,
    })),
  ),
  MillionaireCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/millionaire/MillionaireCalculator'
    ).then((mod) => ({
      default: mod.MillionaireCalculator,
    })),
  ),
  NetIncomeCalculator: lazyTool(() =>
    import('@/tools/calculators/net-income/NetIncomeCalculator').then((mod) => ({
      default: mod.NetIncomeCalculator,
    })),
  ),
  NetOperatingAssetsCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/net-operating-assets/NetOperatingAssetsCalculator'
    ).then((mod) => ({
      default: mod.NetOperatingAssetsCalculator,
    })),
  ),
  NetOperatingIncomeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/net-operating-income/NoiCalculator'
    ).then((mod) => ({
      default: mod.NetOperatingIncomeCalculator,
    })),
  ),
  NetOperatingWorkingCapitalCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/net-operating-working-capital/NetOperatingWorkingCapitalCalculator'
    ).then((mod) => ({
      default: mod.NetOperatingWorkingCapitalCalculator,
    })),
  ),
  NetWorthCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/net-worth/NetWorthCalculator'
    ).then((mod) => ({
      default: mod.NetWorthCalculator,
    })),
  ),
  PleatedSkirtCalculator: lazyTool(() =>
    import('@/tools/calculators/pleated-skirt/PleatedSkirtCalculator').then(
      (mod) => ({
        default: mod.PleatedSkirtCalculator,
      }),
    ),
  ),
  PmiCalculator: lazyTool(() =>
    import('@/tools/calculators/pmi/PmiCalculator').then((mod) => ({
      default: mod.PmiCalculator,
    })),
  ),
  PowerballCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/powerball/PowerballCalculator'
    ).then((mod) => ({
      default: mod.PowerballCalculator,
    })),
  ),
  PricePerSquareFootCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/price-per-square-foot/PricePerSqftCalculator'
    ).then((mod) => ({
      default: mod.PricePerSquareFootCalculator,
    })),
  ),
  PricePerSquareMeterCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/price-per-square-meter/PricePerSqmCalculator'
    ).then((mod) => ({
      default: mod.PricePerSquareMeterCalculator,
    })),
  ),
  ProductivityCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/productivity/ProductivityCalculator'
    ).then((mod) => ({
      default: mod.ProductivityCalculator,
    })),
  ),
  QuiltCalculator: lazyTool(() =>
    import('@/tools/calculators/quilt/QuiltCalculator').then((mod) => ({
      default: mod.QuiltCalculator,
    })),
  ),
  QuiltBindingCalculator: lazyTool(() =>
    import('@/tools/calculators/quilt-binding/QuiltBindingCalculator').then(
      (mod) => ({
        default: mod.QuiltBindingCalculator,
      }),
    ),
  ),
  RcriCalculator: lazyTool(() =>
    import('@/tools/calculators/rcri/RcriCalculator').then((mod) => ({
      default: mod.RcriCalculator,
    })),
  ),
  ReceivablesTurnoverRatioCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/receivables-turnover-ratio/ReceivablesTurnoverRatioCalculator'
    ).then((mod) => ({
      default: mod.ReceivablesTurnoverRatioCalculator,
    })),
  ),
  RepaymentCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/repayment/RepaymentCalculator'
    ).then((mod) => ({
      default: mod.RepaymentCalculator,
    })),
  ),
  RetainedEarningsCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/retained-earnings/RetainedEarningsCalculator'
    ).then((mod) => ({
      default: mod.RetainedEarningsCalculator,
    })),
  ),
  RetentionRatioCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/retention-ratio/RetentionRatioCalculator'
    ).then((mod) => ({
      default: mod.RetentionRatioCalculator,
    })),
  ),
  ReverseDueDateCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/reverse-due-date/ReverseDueDateCalculator'
    ).then((mod) => ({
      default: mod.ReverseDueDateCalculator,
    })),
  ),
  RevisedGenevaScoreCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/revised-geneva-score/RevisedGenevaScoreCalculator'
    ).then((mod) => ({
      default: mod.RevisedGenevaScoreCalculator,
    })),
  ),
  RetirementCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/retirement/RetirementCalculator'
    ).then((mod) => ({
      default: mod.RetirementCalculator,
    })),
  ),
  RingSizeConverter: lazyTool(() =>
    import('@/tools/calculators/ring-size/RingSizeConverter').then((mod) => ({
      default: mod.RingSizeConverter,
    })),
  ),
  Rule2836Calculator: lazyTool(() =>
    import(
      '@/tools/calculators/rule-2836/Rule2836Calculator'
    ).then((mod) => ({
      default: mod.Rule2836Calculator,
    })),
  ),
  RuleOf72Calculator: lazyTool(() =>
    import(
      '@/tools/calculators/rule-of-72/RuleOf72Calculator'
    ).then((mod) => ({
      default: mod.RuleOf72Calculator,
    })),
  ),
  SabbaticalCalculator: lazyTool(() =>
    import('@/tools/calculators/sabbatical/SabbaticalCalculator').then((mod) => ({
      default: mod.SabbaticalCalculator,
    })),
  ),
  ScrapGoldCalculator: lazyTool(() =>
    import('@/tools/calculators/scrap-gold/ScrapGoldCalculator').then((mod) => ({
      default: mod.ScrapGoldCalculator,
    })),
  ),
  ShoelaceLengthCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/shoelace-length/ShoelaceLengthCalculator'
    ).then((mod) => ({
      default: mod.ShoelaceLengthCalculator,
    })),
  ),
  ShoeSizeConversionCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/shoe-size-conversion/ShoeSizeConversionCalculator'
    ).then((mod) => ({
      default: mod.ShoeSizeConversionCalculator,
    })),
  ),
  SockSizeCalculator: lazyTool(() =>
    import('@/tools/calculators/sock-size/SockSizeCalculator').then((mod) => ({
      default: mod.SockSizeCalculator,
    })),
  ),
  ScrapSilverCalculator: lazyTool(() =>
    import('@/tools/calculators/scrap-silver/ScrapSilverCalculator').then(
      (mod) => ({
        default: mod.ScrapSilverCalculator,
      }),
    ),
  ),
  SilverMeltCalculator: lazyTool(() =>
    import('@/tools/calculators/silver-melt/SilverMeltCalculator').then(
      (mod) => ({
        default: mod.SilverMeltCalculator,
      }),
    ),
  ),
  SubscriptionWasteCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/subscription-waste/SubscriptionWasteCalculator'
    ).then((mod) => ({
      default: mod.SubscriptionWasteCalculator,
    })),
  ),
  SunglassesSizeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/sunglasses-size/SunglassesSizeCalculator'
    ).then((mod) => ({
      default: mod.SunglassesSizeCalculator,
    })),
  ),
  TableclothSizeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/tablecloth-size/TableclothSizeCalculator'
    ).then((mod) => ({
      default: mod.TableclothSizeCalculator,
    })),
  ),
  TieLengthCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/tie-length/TieLengthCalculator'
    ).then((mod) => ({
      default: mod.TieLengthCalculator,
    })),
  ),
  WeightedBlanketCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/weighted-blanket/WeightedBlanketCalculator'
    ).then((mod) => ({
      default: mod.WeightedBlanketCalculator,
    })),
  ),
  ApplianceDepreciationCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/appliance-depreciation/ApplianceDepreciationCalculator'
    ).then((mod) => ({
      default: mod.ApplianceDepreciationCalculator,
    })),
  ),
  ApplianceWattageCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/appliance-wattage/ApplianceWattageCalculator'
    ).then((mod) => ({
      default: mod.ApplianceWattageCalculator,
    })),
  ),
  BackToSchoolCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/back-to-school/BackToSchoolCalculator'
    ).then((mod) => ({
      default: mod.BackToSchoolCalculator,
    })),
  ),
  BalloonArchCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/balloon-arch/BalloonArchCalculator'
    ).then((mod) => ({
      default: mod.BalloonArchCalculator,
    })),
  ),
  BathroomMirrorCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/bathroom-mirror/BathroomMirrorCalculator'
    ).then((mod) => ({
      default: mod.BathroomMirrorCalculator,
    })),
  ),
  BeanBagFillingCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/bean-bag-filling/BeanBagFillingCalculator'
    ).then((mod) => ({
      default: mod.BeanBagFillingCalculator,
    })),
  ),
  BedSizeCalculator: lazyTool(() =>
    import('@/tools/calculators/bed-size/BedSizeCalculator').then((mod) => ({
      default: mod.BedSizeCalculator,
    })),
  ),
  BlindSizeCalculator: lazyTool(() =>
    import('@/tools/calculators/blind-size/BlindSizeCalculator').then(
      (mod) => ({
        default: mod.BlindSizeCalculator,
      }),
    ),
  ),
  CordOfWoodCalculator: lazyTool(() =>
    import('@/tools/calculators/cord-of-wood/CordOfWoodCalculator').then(
      (mod) => ({
        default: mod.CordOfWoodCalculator,
      }),
    ),
  ),
  DataUsageCalculator: lazyTool(() =>
    import('@/tools/calculators/data-usage/DataUsageCalculator').then(
      (mod) => ({
        default: mod.DataUsageCalculator,
      }),
    ),
  ),
  DilutionRatioCalculator: lazyTool(() =>
    import('@/tools/calculators/dilution-ratio/DilutionRatioCalculator').then(
      (mod) => ({
        default: mod.DilutionRatioCalculator,
      }),
    ),
  ),
  ElectricityCostCalculator: lazyTool(() =>
    import('@/tools/calculators/electricity-cost/ElectricityCostCalculator').then(
      (mod) => ({
        default: mod.ElectricityCostCalculator,
      }),
    ),
  ),
  ElectricityCostSingleUsageCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/electricity-cost-single-usage/ElectricityCostSingleUsageCalculator'
    ).then((mod) => ({
      default: mod.ElectricityCostSingleUsageCalculator,
    })),
  ),
  EuiCalculator: lazyTool(() =>
    import('@/tools/calculators/eui/EuiCalculator').then((mod) => ({
      default: mod.EuiCalculator,
    })),
  ),
  GasVsElectricDryerCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/gas-vs-electric-dryer/GasVsElectricDryerCalculator'
    ).then((mod) => ({
      default: mod.GasVsElectricDryerCalculator,
    })),
  ),
  GeneratorWattageCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/generator-wattage/GeneratorWattageCalculator'
    ).then((mod) => ({
      default: mod.GeneratorWattageCalculator,
    })),
  ),
  GroceryCalculator: lazyTool(() =>
    import('@/tools/calculators/grocery/GroceryCalculator').then((mod) => ({
      default: mod.GroceryCalculator,
    })),
  ),
  HotTubCostCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/hot-tub-cost/HotTubCostCalculator'
    ).then((mod) => ({
      default: mod.HotTubCostCalculator,
    })),
  ),
  HouseCleaningCostCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/house-cleaning-cost/HouseCleaningCostCalculator'
    ).then((mod) => ({
      default: mod.HouseCleaningCostCalculator,
    })),
  ),
  HowManyTablesCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/how-many-tables/HowManyTablesCalculator'
    ).then((mod) => ({
      default: mod.HowManyTablesCalculator,
    })),
  ),
  LedSavingsCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/led-savings/LedSavingsCalculator'
    ).then((mod) => ({
      default: mod.LedSavingsCalculator,
    })),
  ),
  LightingCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/lighting/LightingCalculator'
    ).then((mod) => ({
      default: mod.LightingCalculator,
    })),
  ),
  LumensToWattsCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/lumens-to-watts/LumensToWattsCalculator'
    ).then((mod) => ({
      default: mod.LumensToWattsCalculator,
    })),
  ),
  MicrowaveWattageConverter: lazyTool(() =>
    import(
      '@/tools/calculators/microwave-wattage/MicrowaveWattageCalculator'
    ).then((mod) => ({
      default: mod.MicrowaveWattageConverter,
    })),
  ),
  PeriodProductsCostCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/period-products-cost/PeriodProductsCostCalculator'
    ).then((mod) => ({
      default: mod.PeriodProductsCostCalculator,
    })),
  ),
  PoolSaltCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/pool-salt/PoolSaltCalculator'
    ).then((mod) => ({
      default: mod.PoolSaltCalculator,
    })),
  ),
  PoolShockCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/pool-shock/PoolShockCalculator'
    ).then((mod) => ({
      default: mod.PoolShockCalculator,
    })),
  ),
  QuitSmokingAndSaveCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/quit-smoking-and-save/QuitSmokingCalculator'
    ).then((mod) => ({
      default: mod.QuitSmokingAndSaveCalculator,
    })),
  ),
  RollLengthCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/roll-length/RollLengthCalculator'
    ).then((mod) => ({
      default: mod.RollLengthCalculator,
    })),
  ),
  SofaSizeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/sofa-size/SofaSizeCalculator'
    ).then((mod) => ({
      default: mod.SofaSizeCalculator,
    })),
  ),
  UnitPriceCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/unit-price/UnitPriceCalculator'
    ).then((mod) => ({
      default: mod.UnitPriceCalculator,
    })),
  ),
  AcceptanceRateCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/acceptance-rate/AcceptanceRateCalculator'
    ).then((mod) => ({
      default: mod.AcceptanceRateCalculator,
    })),
  ),
  CycleTimeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/cycle-time/CycleTimeCalculator'
    ).then((mod) => ({
      default: mod.CycleTimeCalculator,
    })),
  ),
  DeadlineCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/deadline/DeadlineCalculator'
    ).then((mod) => ({
      default: mod.DeadlineCalculator,
    })),
  ),
  DeskHeightCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/desk-height/DeskHeightCalculator'
    ).then((mod) => ({
      default: mod.DeskHeightCalculator,
    })),
  ),
  DollarsInWordsConverter: lazyTool(() =>
    import(
      '@/tools/calculators/dollars-in-words/DollarsInWordsConverter'
    ).then((mod) => ({
      default: mod.DollarsInWordsConverter,
    })),
  ),
  TimeSpentOnEmailCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/time-spent-on-email/TimeSpentOnEmailCalculator'
    ).then((mod) => ({
      default: mod.TimeSpentOnEmailCalculator,
    })),
  ),
  EnglishLearningTimeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/english-learning-time/EnglishLearningTimeCalculator'
    ).then((mod) => ({
      default: mod.EnglishLearningTimeCalculator,
    })),
  ),
  GmatScoreCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/gmat-score/GmatScoreCalculator'
    ).then((mod) => ({
      default: mod.GmatScoreCalculator,
    })),
  ),
  GwamCalculator: lazyTool(() =>
    import('@/tools/calculators/gwam/GwamCalculator').then((mod) => ({
      default: mod.GwamCalculator,
    })),
  ),
  KeystrokesPerHourCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/keystrokes-per-hour/KeystrokesPerHourCalculator'
    ).then((mod) => ({
      default: mod.KeystrokesPerHourCalculator,
    })),
  ),
  LeadTimeCalculator: lazyTool(() =>
    import('@/tools/calculators/lead-time/LeadTimeCalculator').then((mod) => ({
      default: mod.LeadTimeCalculator,
    })),
  ),
  MeetingCostCalculator: lazyTool(() =>
    import('@/tools/calculators/meeting-cost/MeetingCostCalculator').then(
      (mod) => ({
        default: mod.MeetingCostCalculator,
      }),
    ),
  ),
  MoneyWeightCalculator: lazyTool(() =>
    import('@/tools/calculators/money-weight/MoneyWeightCalculator').then(
      (mod) => ({
        default: mod.MoneyWeightCalculator,
      }),
    ),
  ),
  NumbersToWordsConverter: lazyTool(() =>
    import('@/tools/calculators/numbers-to-words/NumbersToWordsConverter').then(
      (mod) => ({
        default: mod.NumbersToWordsConverter,
      }),
    ),
  ),
  PaperThicknessCalculator: lazyTool(() =>
    import('@/tools/calculators/paper-thickness/PaperThicknessCalculator').then(
      (mod) => ({
        default: mod.PaperThicknessCalculator,
      }),
    ),
  ),
  PaperWeightCalculator: lazyTool(() =>
    import('@/tools/calculators/paper-weight/PaperWeightCalculator').then(
      (mod) => ({
        default: mod.PaperWeightCalculator,
      }),
    ),
  ),
  ReverseTextGenerator: lazyTool(() =>
    import('@/tools/calculators/reverse-text/ReverseTextGenerator').then(
      (mod) => ({
        default: mod.ReverseTextGenerator,
      }),
    ),
  ),
  SatScoreCalculator: lazyTool(() =>
    import('@/tools/calculators/sat-score/SatScoreCalculator').then((mod) => ({
      default: mod.SatScoreCalculator,
    })),
  ),
  SlackTimeCalculator: lazyTool(() =>
    import('@/tools/calculators/slack-time/SlackTimeCalculator').then(
      (mod) => ({
        default: mod.SlackTimeCalculator,
      }),
    ),
  ),
  SocialMediaBanImpactCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/social-media-ban-impact/SocialMediaBanImpactCalculator'
    ).then((mod) => ({
      default: mod.SocialMediaBanImpactCalculator,
    })),
  ),
  SpeakingTimeCalculator: lazyTool(() =>
    import('@/tools/calculators/speaking-time/SpeakingTimeCalculator').then(
      (mod) => ({
        default: mod.SpeakingTimeCalculator,
      }),
    ),
  ),
  StandingDeskHeightCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/standing-desk-height/StandingDeskHeightCalculator'
    ).then((mod) => ({
      default: mod.StandingDeskHeightCalculator,
    })),
  ),
  TimeCardCalculator: lazyTool(() =>
    import('@/tools/calculators/time-card/TimeCardCalculator').then((mod) => ({
      default: mod.TimeCardCalculator,
    })),
  ),
  WordsPerMinuteCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/words-per-minute/WordsPerMinuteCalculator'
    ).then((mod) => ({
      default: mod.WordsPerMinuteCalculator,
    })),
  ),
  AudiobooksDeadTimeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/audiobooks-dead-time/AudiobooksDeadTimeCalculator'
    ).then((mod) => ({
      default: mod.AudiobooksDeadTimeCalculator,
    })),
  ),
  BeachPriceIndexCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/beach-price-index/BeachPriceIndexCalculator'
    ).then((mod) => ({
      default: mod.BeachPriceIndexCalculator,
    })),
  ),
  BoldTextGenerator: lazyTool(() =>
    import('@/tools/calculators/bold-text/BoldTextGenerator').then((mod) => ({
      default: mod.BoldTextGenerator,
    })),
  ),
  ClayShrinkageCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/clay-shrinkage/ClayShrinkageCalculator'
    ).then((mod) => ({
      default: mod.ClayShrinkageCalculator,
    })),
  ),
  CursiveFontGenerator: lazyTool(() =>
    import('@/tools/calculators/cursive-font/CursiveFontGenerator').then(
      (mod) => ({
        default: mod.CursiveFontGenerator,
      })
    ),
  ),
  DrakeEquationForLoveCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/drake-equation-love/DrakeEquationForLoveCalculator'
    ).then((mod) => ({
      default: mod.DrakeEquationForLoveCalculator,
    })),
  ),
  GlitchTextGenerator: lazyTool(() =>
    import('@/tools/calculators/glitch-text/GlitchTextGenerator').then(
      (mod) => ({
        default: mod.GlitchTextGenerator,
      })
    ),
  ),
  HammockHangCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/hammock-hang/HammockHangCalculator'
    ).then((mod) => ({
      default: mod.HammockHangCalculator,
    })),
  ),
  HarryPotterCurrencyCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/harry-potter-currency/HarryPotterCurrencyCalculator'
    ).then((mod) => ({
      default: mod.HarryPotterCurrencyCalculator,
    })),
  ),
  HeliumBalloonsCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/helium-balloons/HeliumBalloonsCalculator'
    ).then((mod) => ({
      default: mod.HeliumBalloonsCalculator,
    })),
  ),
  ItalicTextGenerator: lazyTool(() =>
    import('@/tools/calculators/italic-text/ItalicTextGenerator').then(
      (mod) => ({
        default: mod.ItalicTextGenerator,
      })
    ),
  ),
  LordOfTheRingsCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/lord-of-the-rings/LordOfTheRingsCalculator'
    ).then((mod) => ({
      default: mod.LordOfTheRingsCalculator,
    })),
  ),
  NatoPhoneticAlphabetTranslator: lazyTool(() =>
    import(
      '@/tools/calculators/nato-phonetic/NatoPhoneticTranslator'
    ).then((mod) => ({
      default: mod.NatoPhoneticTranslator,
    })),
  ),
  StarWarsMarathonCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/star-wars-marathon/StarWarsMarathonCalculator'
    ).then((mod) => ({
      default: mod.StarWarsMarathonCalculator,
    })),
  ),
  PigLatinTranslator: lazyTool(() =>
    import(
      '@/tools/calculators/pig-latin/PigLatinTranslator'
    ).then((mod) => ({
      default: mod.PigLatinTranslator,
    })),
  ),
  PodcastDeadTimeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/podcast-dead-time/PodcastDeadTimeCalculator'
    ).then((mod) => ({
      default: mod.PodcastDeadTimeCalculator,
    })),
  ),
  QuarantineSilverLiningCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/quarantine-silver-lining/QuarantineSilverLiningCalculator'
    ).then((mod) => ({
      default: mod.QuarantineSilverLiningCalculator,
    })),
  ),
  SocialMediaTimeAlternativesCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/social-media-time-alternatives/SocialMediaTimeAlternativesCalculator'
    ).then((mod) => ({
      default: mod.SocialMediaTimeAlternativesCalculator,
    })),
  ),
  TentSizeCalculator: lazyTool(() =>
    import('@/tools/calculators/tent-size/TentSizeCalculator').then((mod) => ({
      default: mod.TentSizeCalculator,
    })),
  ),
  TikTokTimeAlternativesCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/tiktok-time-alternatives/TikTokTimeAlternativesCalculator'
    ).then((mod) => ({
      default: mod.TikTokTimeAlternativesCalculator,
    })),
  ),
  WitcherCalculator: lazyTool(() =>
    import('@/tools/calculators/the-witcher/WitcherCalculator').then((mod) => ({
      default: mod.WitcherCalculator,
    })),
  ),
  TVAlternativesCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/tv-alternatives/TVAlternativesCalculator'
    ).then((mod) => ({
      default: mod.TVAlternativesCalculator,
    })),
  ),
  TVSeriesDurationCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/tv-series-duration/TVSeriesDurationCalculator'
    ).then((mod) => ({
      default: mod.TVSeriesDurationCalculator,
    })),
  ),
  UnderlineTextGenerator: lazyTool(() =>
    import(
      '@/tools/calculators/underline-text/UnderlineTextGenerator'
    ).then((mod) => ({
      default: mod.UnderlineTextGenerator,
    })),
  ),
  UpsideDownTextGenerator: lazyTool(() =>
    import(
      '@/tools/calculators/upside-down-text/UpsideDownTextGenerator'
    ).then((mod) => ({
      default: mod.UpsideDownTextGenerator,
    })),
  ),
  YesOrNoGenerator: lazyTool(() =>
    import('@/tools/calculators/yes-or-no/YesOrNoGenerator').then((mod) => ({
      default: mod.YesOrNoGenerator,
    })),
  ),
  BathVsShowerCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/bath-vs-shower/BathVsShowerCalculator'
    ).then((mod) => ({
      default: mod.BathVsShowerCalculator,
    })),
  ),
  BeautyProductsCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/beauty-products/BeautyProductsCalculator'
    ).then((mod) => ({
      default: mod.BeautyProductsCalculator,
    })),
  ),
  CoronavirusMaskCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/coronavirus-mask/CoronavirusMaskCalculator'
    ).then((mod) => ({
      default: mod.CoronavirusMaskCalculator,
    })),
  ),
  HairGrowthCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/hair-growth/HairGrowthCalculator'
    ).then((mod) => ({
      default: mod.HairGrowthCalculator,
    })),
  ),
  ShowerCostCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/shower-cost/ShowerCostCalculator'
    ).then((mod) => ({
      default: mod.ShowerCostCalculator,
    })),
  ),
  SunscreenCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/sunscreen/SunscreenCalculator'
    ).then((mod) => ({
      default: mod.SunscreenCalculator,
    })),
  ),
  ToiletPaperCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/toilet-paper/ToiletPaperCalculator'
    ).then((mod) => ({
      default: mod.ToiletPaperCalculator,
    })),
  ),
  ToiletPaperTariffCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/toilet-paper-tariff/ToiletPaperTariffCalculator'
    ).then((mod) => ({
      default: mod.ToiletPaperTariffCalculator,
    })),
  ),
  ToothpasteCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/toothpaste/ToothpasteCalculator'
    ).then((mod) => ({
      default: mod.ToothpasteCalculator,
    })),
  ),
  EightHourShiftCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/eight-hour-shift/EightHourShiftCalculator'
    ).then((mod) => ({
      default: mod.EightHourShiftCalculator,
    })),
  ),
  AddTimeCalculator: lazyTool(() =>
    import('@/tools/calculators/add-time/AddTimeCalculator').then((mod) => ({
      default: mod.AddTimeCalculator,
    })),
  ),
  AgeCalculator: lazyTool(() =>
    import('@/tools/calculators/age/AgeCalculator').then((mod) => ({
      default: mod.AgeCalculator,
    })),
  ),
  AgeInDaysCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/age-in-days/AgeInDaysCalculator'
    ).then((mod) => ({
      default: mod.AgeInDaysCalculator,
    })),
  ),
  AgeInHoursCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/age-in-hours/AgeInHoursCalculator'
    ).then((mod) => ({
      default: mod.AgeInHoursCalculator,
    })),
  ),
  AgeInMinutesCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/age-in-minutes/AgeInMinutesCalculator'
    ).then((mod) => ({
      default: mod.AgeInMinutesCalculator,
    })),
  ),
  AgeInMonthsCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/age-in-months/AgeInMonthsCalculator'
    ).then((mod) => ({
      default: mod.AgeInMonthsCalculator,
    })),
  ),
  AgeInSecondsCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/age-in-seconds/AgeInSecondsCalculator'
    ).then((mod) => ({
      default: mod.AgeInSecondsCalculator,
    })),
  ),
  AgeInWeeksCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/age-in-weeks/AgeInWeeksCalculator'
    ).then((mod) => ({
      default: mod.AgeInWeeksCalculator,
    })),
  ),
  AgeInYearsCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/age-in-years/AgeInYearsCalculator'
    ).then((mod) => ({
      default: mod.AgeInYearsCalculator,
    })),
  ),
  AgeInYearsMonthsAndDaysCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/age-in-years-months-and-days/AgeInYearsMonthsAndDaysCalculator'
    ).then((mod) => ({
      default: mod.AgeInYearsMonthsAndDaysCalculator,
    })),
  ),
  AgeOnOtherPlanetsCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/age-on-other-planets/AgeOnOtherPlanetsCalculator'
    ).then((mod) => ({
      default: mod.AgeOnOtherPlanetsCalculator,
    })),
  ),
  AgeToBirthdayCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/age-to-birthday/AgeToBirthdayCalculator'
    ).then((mod) => ({
      default: mod.AgeToBirthdayCalculator,
    })),
  ),
  AiJobRiskCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/ai-job-risk/AiJobRiskCalculator'
    ).then((mod) => ({
      default: mod.AiJobRiskCalculator,
    })),
  ),
  AngleOfImpactCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/angle-of-impact/AngleOfImpactCalculator'
    ).then((mod) => ({
      default: mod.AngleOfImpactCalculator,
    })),
  ),
  AgeDifferenceCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/age-difference/AgeDifferenceCalculator'
    ).then((mod) => ({
      default: mod.AgeDifferenceCalculator,
    })),
  ),
  AnniversaryCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/anniversary/AnniversaryCalculator'
    ).then((mod) => ({
      default: mod.AnniversaryCalculator,
    })),
  ),
  AquariumCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/aquarium/AquariumCalculator'
    ).then((mod) => ({
      default: mod.AquariumCalculator,
    })),
  ),
  AquariumGlassThicknessCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/aquarium-glass-thickness/AquariumGlassThicknessCalculator'
    ).then((mod) => ({
      default: mod.AquariumGlassThicknessCalculator,
    })),
  ),
  BabyAgeCalculator: lazyTool(() =>
    import('@/tools/calculators/baby-age/BabyAgeCalculator').then((mod) => ({
      default: mod.BabyAgeCalculator,
    })),
  ),
  BcToAdCalculator: lazyTool(() =>
    import('@/tools/calculators/bc-to-ad/BcToAdCalculator').then((mod) => ({
      default: mod.BcToAdCalculator,
    })),
  ),
  BirthFromDeathDateCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/birth-from-death-date/BirthFromDeathDateCalculator'
    ).then((mod) => ({
      default: mod.BirthFromDeathDateCalculator,
    })),
  ),
  BirthYearCalculator: lazyTool(() =>
    import('@/tools/calculators/birth-year/BirthYearCalculator').then(
      (mod) => ({
        default: mod.BirthYearCalculator,
      }),
    ),
  ),
  BirthdayCalculator: lazyTool(() =>
    import('@/tools/calculators/birthday/BirthdayCalculator').then((mod) => ({
      default: mod.BirthdayCalculator,
    })),
  ),
  BirthdayCountdownCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/birthday-countdown/BirthdayCountdownCalculator'
    ).then((mod) => ({
      default: mod.BirthdayCountdownCalculator,
    })),
  ),
  HalfBirthdayCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/half-birthday/HalfBirthdayCalculator'
    ).then((mod) => ({
      default: mod.HalfBirthdayCalculator,
    })),
  ),
  HeadphonePowerCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/headphone-power/HeadphonePowerCalculator'
    ).then((mod) => ({
      default: mod.HeadphonePowerCalculator,
    })),
  ),
  HourCountdownCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/hour-countdown/HourCountdownCalculator'
    ).then((mod) => ({
      default: mod.HourCountdownCalculator,
    })),
  ),
  HoursCalculator: lazyTool(() =>
    import('@/tools/calculators/hours/HoursCalculator').then((mod) => ({
      default: mod.HoursCalculator,
    })),
  ),
  HoursAndMinutesCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/hours-and-minutes/HoursAndMinutesCalculator'
    ).then((mod) => ({
      default: mod.HoursAndMinutesCalculator,
    })),
  ),
  HoursBetweenTwoTimesCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/hours-between-two-times/HoursBetweenTwoTimesCalculator'
    ).then((mod) => ({
      default: mod.HoursBetweenTwoTimesCalculator,
    })),
  ),
  HoursToDecimalCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/hours-to-decimal/HoursToDecimalCalculator'
    ).then((mod) => ({
      default: mod.HoursToDecimalCalculator,
    })),
  ),
  HowManyDaysHaveIBeenAliveCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/how-many-days-alive/HowManyDaysHaveIBeenAliveCalculator'
    ).then((mod) => ({
      default: mod.HowManyDaysHaveIBeenAliveCalculator,
    })),
  ),
  HowOldWasICalculator: lazyTool(() =>
    import(
      '@/tools/calculators/how-old-was-i/HowOldWasICalculator'
    ).then((mod) => ({
      default: mod.HowOldWasICalculator,
    })),
  ),
  MinutesBetweenTwoTimesCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/minutes-between-two-times/MinutesBetweenTwoTimesCalculator'
    ).then((mod) => ({
      default: mod.MinutesBetweenTwoTimesCalculator,
    })),
  ),
  MonthsBetweenTwoDatesCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/months-between-two-dates/MonthsBetweenTwoDatesCalculator'
    ).then((mod) => ({
      default: mod.MonthsBetweenTwoDatesCalculator,
    })),
  ),
  NumberOfDaysCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/number-of-days/NumberOfDaysCalculator'
    ).then((mod) => ({
      default: mod.NumberOfDaysCalculator,
    })),
  ),
  BusinessDaysCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/business-days/BusinessDaysCalculator'
    ).then((mod) => ({
      default: mod.BusinessDaysCalculator,
    })),
  ),
  CaesarCipherShifterCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/caesar-cipher-shifter/CaesarCipherShifterCalculator'
    ).then((mod) => ({
      default: mod.CaesarCipherShifterCalculator,
    })),
  ),
  WorkingDaysCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/working-days/WorkingDaysCalculator'
    ).then((mod) => ({
      default: mod.WorkingDaysCalculator,
    })),
  ),
  YearsBetweenTwoDatesCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/years-between-two-dates/YearsBetweenTwoDatesCalculator'
    ).then((mod) => ({
      default: mod.YearsBetweenTwoDatesCalculator,
    })),
  ),
  AspectRatio1610Calculator: lazyTool(() =>
    import(
      '@/tools/calculators/aspect-ratio-1610/AspectRatio1610Calculator'
    ).then((mod) => ({
      default: mod.AspectRatio1610Calculator,
    })),
  ),
  AspectRatio169Calculator: lazyTool(() =>
    import(
      '@/tools/calculators/aspect-ratio-169/AspectRatio169Calculator'
    ).then((mod) => ({
      default: mod.AspectRatio169Calculator,
    })),
  ),
  AspectRatio43Calculator: lazyTool(() =>
    import(
      '@/tools/calculators/aspect-ratio-43/AspectRatio43Calculator'
    ).then((mod) => ({
      default: mod.AspectRatio43Calculator,
    })),
  ),
  CaratWeightCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/carat-weight/CaratWeightCalculator'
    ).then((mod) => ({
      default: mod.CaratWeightCalculator,
    })),
  ),
  DiamondCaratCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/diamond-carat/DiamondCaratCalculator'
    ).then((mod) => ({
      default: mod.DiamondCaratCalculator,
    })),
  ),
  DiamondWeightCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/diamond-weight/DiamondWeightCalculator'
    ).then((mod) => ({
      default: mod.DiamondWeightCalculator,
    })),
  ),
  MmToCaratCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/mm-to-carat/MmToCaratCalculator'
    ).then((mod) => ({
      default: mod.MmToCaratCalculator,
    })),
  ),
  CssAspectRatioCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/css-aspect-ratio/CssAspectRatioCalculator'
    ).then((mod) => ({
      default: mod.CssAspectRatioCalculator,
    })),
  ),
  PixelAspectRatioCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/pixel-aspect-ratio/PixelAspectRatioCalculator'
    ).then((mod) => ({
      default: mod.PixelAspectRatioCalculator,
    })),
  ),
  PortraitAspectRatioCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/portrait-aspect-ratio/PortraitAspectRatioCalculator'
    ).then((mod) => ({
      default: mod.PortraitAspectRatioCalculator,
    })),
  ),
  CalendarCalculator: lazyTool(() =>
    import('@/tools/calculators/calendar/CalendarCalculator').then((mod) => ({
      default: mod.CalendarCalculator,
    })),
  ),
  CalendarCountdownCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/calendar-countdown/CalendarCountdownCalculator'
    ).then((mod) => ({
      default: mod.CalendarCountdownCalculator,
    })),
  ),
  ChronologicalAgeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/chronological-age/ChronologicalAgeCalculator'
    ).then((mod) => ({
      default: mod.ChronologicalAgeCalculator,
    })),
  ),
  ClockDurationCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/clock-duration/ClockDurationCalculator'
    ).then((mod) => ({
      default: mod.ClockDurationCalculator,
    })),
  ),
  CostOfHavingABabyCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/cost-of-having-a-baby/CostOfHavingABabyCalculator'
    ).then((mod) => ({
      default: mod.CostOfHavingABabyCalculator,
    })),
  ),
  CostPerMileCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/cost-per-mile/CostPerMileCalculator'
    ).then((mod) => ({
      default: mod.CostPerMileCalculator,
    })),
  ),
  PricePerAcreCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/price-per-acre/PricePerAcreCalculator'
    ).then((mod) => ({
      default: mod.PricePerAcreCalculator,
    })),
  ),
  PricePerLinearFootCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/price-per-linear-foot/PricePerLinearFootCalculator'
    ).then((mod) => ({
      default: mod.PricePerLinearFootCalculator,
    })),
  ),
  PricePerOunceCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/price-per-ounce/PricePerOunceCalculator'
    ).then((mod) => ({
      default: mod.PricePerOunceCalculator,
    })),
  ),
  PricePerPoundCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/price-per-pound/PricePerPoundCalculator'
    ).then((mod) => ({
      default: mod.PricePerPoundCalculator,
    })),
  ),
  PricePerRoundCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/price-per-round/PricePerRoundCalculator'
    ).then((mod) => ({
      default: mod.PricePerRoundCalculator,
    })),
  ),
  PricePerSquareInchCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/price-per-square-inch/PricePerSquareInchCalculator'
    ).then((mod) => ({
      default: mod.PricePerSquareInchCalculator,
    })),
  ),
  PricePerUnitCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/price-per-unit/PricePerUnitCalculator'
    ).then((mod) => ({
      default: mod.PricePerUnitCalculator,
    })),
  ),
  PricePerWeightCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/price-per-weight/PricePerWeightCalculator'
    ).then((mod) => ({
      default: mod.PricePerWeightCalculator,
    })),
  ),
  CostPerMinuteCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/cost-per-minute/CostPerMinuteCalculator'
    ).then((mod) => ({
      default: mod.CostPerMinuteCalculator,
    })),
  ),
  CountHoursCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/count-hours/CountHoursCalculator'
    ).then((mod) => ({
      default: mod.CountHoursCalculator,
    })),
  ),
  CountdownCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/countdown/CountdownCalculator'
    ).then((mod) => ({
      default: mod.CountdownCalculator,
    })),
  ),
  DateCountdownCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/date-countdown/DateCountdownCalculator'
    ).then((mod) => ({
      default: mod.DateCountdownCalculator,
    })),
  ),
  DateOfBirthCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/date-of-birth/DateOfBirthCalculator'
    ).then((mod) => ({
      default: mod.DateOfBirthCalculator,
    })),
  ),
  DayCountdownCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/day-countdown/DayCountdownCalculator'
    ).then((mod) => ({
      default: mod.DayCountdownCalculator,
    })),
  ),
  PregnancyCountdownCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/pregnancy-countdown/PregnancyCountdownCalculator'
    ).then((mod) => ({
      default: mod.PregnancyCountdownCalculator,
    })),
  ),
  RetirementCountdownCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/retirement-countdown/RetirementCountdownCalculator'
    ).then((mod) => ({
      default: mod.RetirementCountdownCalculator,
    })),
  ),
  VacationCountdownCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/vacation-countdown/VacationCountdownCalculator'
    ).then((mod) => ({
      default: mod.VacationCountdownCalculator,
    })),
  ),
  NewYearCountdownCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/new-year-countdown/NewYearCountdownCalculator'
    ).then((mod) => ({
      default: mod.NewYearCountdownCalculator,
    })),
  ),
  WeddingCountdownCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/wedding-countdown/WeddingCountdownCalculator'
    ).then((mod) => ({
      default: mod.WeddingCountdownCalculator,
    })),
  ),
  DaysBetweenDatesCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/days-between-dates/DaysBetweenDatesCalculator'
    ).then((mod) => ({
      default: mod.DaysBetweenDatesCalculator,
    })),
  ),
  DaysOldCalculator: lazyTool(() =>
    import('@/tools/calculators/days-old/DaysOldCalculator').then((mod) => ({
      default: mod.DaysOldCalculator,
    })),
  ),
  DaysUntilCalculator: lazyTool(() =>
    import('@/tools/calculators/days-until/DaysUntilCalculator').then(
      (mod) => ({
        default: mod.DaysUntilCalculator,
      })
    ),
  ),
  DaysUntilDecemberCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/days-until-december/DaysUntilDecemberCalculator'
    ).then((mod) => ({
      default: mod.DaysUntilDecemberCalculator,
    })),
  ),
  DaysUntilFallCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/days-until-fall/DaysUntilFallCalculator'
    ).then((mod) => ({
      default: mod.DaysUntilFallCalculator,
    })),
  ),
  DaysUntilJuneCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/days-until-june/DaysUntilJuneCalculator'
    ).then((mod) => ({
      default: mod.DaysUntilJuneCalculator,
    })),
  ),
  DaysUntilValentinesDayCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/days-until-valentines-day/DaysUntilValentinesDayCalculator'
    ).then((mod) => ({
      default: mod.DaysUntilValentinesDayCalculator,
    })),
  ),
  ElapsedTimeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/elapsed-time/ElapsedTimeCalculator'
    ).then((mod) => ({
      default: mod.ElapsedTimeCalculator,
    })),
  ),
  EvenParityBitCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/even-parity-bit/EvenParityBitCalculator'
    ).then((mod) => ({
      default: mod.EvenParityBitCalculator,
    })),
  ),
  OddParityBitCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/odd-parity-bit/OddParityBitCalculator'
    ).then((mod) => ({
      default: mod.OddParityBitCalculator,
    })),
  ),
  ParityCalculator: lazyTool(() =>
    import('@/tools/calculators/parity/ParityCalculator').then((mod) => ({
      default: mod.ParityCalculator,
    })),
  ),
  GraduationByBirthdayCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/graduation-by-birthday/GraduationByBirthdayCalculator'
    ).then((mod) => ({
      default: mod.GraduationByBirthdayCalculator,
    })),
  ),
  WhatGradeWasIInYearCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/what-grade-was-i-in-year/WhatGradeWasIInYearCalculator'
    ).then((mod) => ({
      default: mod.WhatGradeWasIInYearCalculator,
    })),
  ),
  EuToUsShoeSizeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/eu-to-us-shoe-size/EuToUsShoeSizeCalculator'
    ).then((mod) => ({
      default: mod.EuToUsShoeSizeCalculator,
    })),
  ),
  UkToUsShoeSizeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/uk-to-us-shoe-size/UkToUsShoeSizeCalculator'
    ).then((mod) => ({
      default: mod.UkToUsShoeSizeCalculator,
    })),
  ),
  UsToEuShoeSizeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/us-to-eu-shoe-size/UsToEuShoeSizeCalculator'
    ).then((mod) => ({
      default: mod.UsToEuShoeSizeCalculator,
    })),
  ),
  UsToUkShoeSizeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/us-to-uk-shoe-size/UsToUkShoeSizeCalculator'
    ).then((mod) => ({
      default: mod.UsToUkShoeSizeCalculator,
    })),
  ),
  KoreanAgeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/korean-age/KoreanAgeCalculator'
    ).then((mod) => ({
      default: mod.KoreanAgeCalculator,
    })),
  ),
  LeapYearCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/leap-year/LeapYearCalculator'
    ).then((mod) => ({
      default: mod.LeapYearCalculator,
    })),
  ),
  LinearInchesCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/linear-inches/LinearInchesCalculator'
    ).then((mod) => ({
      default: mod.LinearInchesCalculator,
    })),
  ),
  LunarAgeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/lunar-age/LunarAgeCalculator'
    ).then((mod) => ({
      default: mod.LunarAgeCalculator,
    })),
  ),
  MinuteCalculator: lazyTool(() =>
    import('@/tools/calculators/minute/MinuteCalculator').then((mod) => ({
      default: mod.MinuteCalculator,
    })),
  ),
  MonthCalculator: lazyTool(() =>
    import('@/tools/calculators/month/MonthCalculator').then((mod) => ({
      default: mod.MonthCalculator,
    })),
  ),
  MoonPhaseCalculator: lazyTool(() =>
    import('@/tools/calculators/moon-phase/MoonPhaseCalculator').then((mod) => ({
      default: mod.MoonPhaseCalculator,
    })),
  ),
  PalindromeDateCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/palindrome-date/PalindromeDateCalculator'
    ).then((mod) => ({
      default: mod.PalindromeDateCalculator,
    })),
  ),
  PictureFrameCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/picture-frame/PictureFrameCalculator'
    ).then((mod) => ({
      default: mod.PictureFrameCalculator,
    })),
  ),
  ReverseTimeCalculator: lazyTool(() =>
    import('@/tools/calculators/reverse-time/ReverseTimeCalculator').then(
      (mod) => ({
        default: mod.ReverseTimeCalculator,
      })
    ),
  ),
  SiderealTimeCalculator: lazyTool(() =>
    import('@/tools/calculators/sidereal-time/SiderealTimeCalculator').then(
      (mod) => ({
        default: mod.SiderealTimeCalculator,
      })
    ),
  ),
  SubtractTimeCalculator: lazyTool(() =>
    import('@/tools/calculators/subtract-time/SubtractTimeCalculator').then(
      (mod) => ({
        default: mod.SubtractTimeCalculator,
      })
    ),
  ),
  TimeAdderCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/time-adder/TimeAdderCalculator'
    ).then((mod) => ({
      default: mod.TimeAdderCalculator,
    })),
  ),
  TimeBetweenDatesCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/time-between-dates/TimeBetweenDatesCalculator'
    ).then((mod) => ({
      default: mod.TimeBetweenDatesCalculator,
    })),
  ),
  TimeCalculator: lazyTool(() =>
    import('@/tools/calculators/time/TimeCalculator').then((mod) => ({
      default: mod.TimeCalculator,
    }))
  ),
  TimeDifferenceCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/time-difference/TimeDifferenceCalculator'
    ).then((mod) => ({
      default: mod.TimeDifferenceCalculator,
    })),
  ),
  TimeDurationCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/time-duration/TimeDurationCalculator'
    ).then((mod) => ({
      default: mod.TimeDurationCalculator,
    })),
  ),
  TimeInBetweenCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/time-in-between/TimeInBetweenCalculator'
    ).then((mod) => ({
      default: mod.TimeInBetweenCalculator,
    })),
  ),
  TimePercentageCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/time-percentage/TimePercentageCalculator'
    ).then((mod) => ({
      default: mod.TimePercentageCalculator,
    })),
  ),
  TimeToDecimalCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/time-to-decimal/TimeToDecimalCalculator'
    ).then((mod) => ({
      default: mod.TimeToDecimalCalculator,
    })),
  ),
  TimeToHoursCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/time-to-hours/TimeToHoursCalculator'
    ).then((mod) => ({
      default: mod.TimeToHoursCalculator,
    })),
  ),
  TimeUntilCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/time-until/TimeUntilCalculator'
    ).then((mod) => ({
      default: mod.TimeUntilCalculator,
    })),
  ),
  WeekCalculator: lazyTool(() =>
    import('@/tools/calculators/week/WeekCalculator').then((mod) => ({
      default: mod.WeekCalculator,
    })),
  ),
  WellVolumeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/well-volume/WellVolumeCalculator'
    ).then((mod) => ({
      default: mod.WellVolumeCalculator,
    })),
  ),
  AudiobookSpeedCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/audiobook-speed/AudiobookSpeedCalculator'
    ).then((mod) => ({
      default: mod.AudiobookSpeedCalculator,
    })),
  ),
  PlaybackSpeedCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/playback-speed/PlaybackSpeedCalculator'
    ).then((mod) => ({
      default: mod.PlaybackSpeedCalculator,
    })),
  ),
  ScreenRatioCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/screen-ratio/ScreenRatioCalculator'
    ).then((mod) => ({
      default: mod.ScreenRatioCalculator,
    })),
  ),
  OlgaTokarczukBooksCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/olga-tokarczuk-books/OlgaTokarczukBooksCalculator'
    ).then((mod) => ({
      default: mod.OlgaTokarczukBooksCalculator,
    })),
  ),
  ReadingTimeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/reading-time/ReadingTimeCalculator'
    ).then((mod) => ({
      default: mod.ReadingTimeCalculator,
    })),
  ),
  ReadingSpeedCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/reading-speed/ReadingSpeedCalculator'
    ).then((mod) => ({
      default: mod.ReadingSpeedCalculator,
    })),
  ),
  RecruitmentProcessDurationCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/recruitment-process-duration/RecruitmentProcessDurationCalculator'
    ).then((mod) => ({
      default: mod.RecruitmentProcessDurationCalculator,
    })),
  ),
  BatteryChargeTimeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/battery-charge-time/BatteryChargeTimeCalculator'
    ).then((mod) => ({
      default: mod.BatteryChargeTimeCalculator,
    })),
  ),
  DiaperCalculator: lazyTool(() =>
    import('@/tools/calculators/diaper/DiaperCalculator').then((mod) => ({
      default: mod.DiaperCalculator,
    })),
  ),
  DndMoneyConversionCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/dnd-money-conversion/DndMoneyConversionCalculator'
    ).then((mod) => ({
      default: mod.DndMoneyConversionCalculator,
    })),
  ),
  EncounterCalculator5e: lazyTool(() =>
    import(
      '@/tools/calculators/encounter-calculator-5e/EncounterCalculator5e'
    ).then((mod) => ({
      default: mod.EncounterCalculator5e,
    })),
  ),
  EngagementRateCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/engagement-rate/EngagementRateCalculator'
    ).then((mod) => ({
      default: mod.EngagementRateCalculator,
    })),
  ),
  FlagCalculatorUsa: lazyTool(() =>
    import(
      '@/tools/calculators/flag-calculator-usa/FlagCalculatorUsa'
    ).then((mod) => ({
      default: mod.FlagCalculatorUsa,
    })),
  ),
  GenderPayGapCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/gender-pay-gap/GenderPayGapCalculator'
    ).then((mod) => ({
      default: mod.GenderPayGapCalculator,
    })),
  ),
  ExpertVsFresherHiringCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/expert-vs-fresher-hiring/ExpertVsFresherHiringCalculator'
    ).then((mod) => ({
      default: mod.ExpertVsFresherHiringCalculator,
    })),
  ),
  HpCalculator5e: lazyTool(() =>
    import('@/tools/calculators/hp-calculator-5e/HpCalculator5e').then(
      (mod) => ({
        default: mod.HpCalculator5e,
      }),
    ),
  ),
  MatchedBettingCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/matched-betting/MatchedBettingCalculator'
    ).then((mod) => ({
      default: mod.MatchedBettingCalculator,
    })),
  ),
  NaNoWriMoCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/nanowrimo/NaNoWriMoCalculator'
    ).then((mod) => ({
      default: mod.NaNoWriMoCalculator,
    })),
  ),
  OxygenTankDurationCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/oxygen-tank-duration/OxygenTankDurationCalculator'
    ).then((mod) => ({
      default: mod.OxygenTankDurationCalculator,
    })),
  ),
  PayGapCalculator: lazyTool(() =>
    import('@/tools/calculators/pay-gap/PayGapCalculator').then((mod) => ({
      default: mod.PayGapCalculator,
    })),
  ),
  PertCalculator: lazyTool(() =>
    import('@/tools/calculators/pert/PertCalculator').then((mod) => ({
      default: mod.PertCalculator,
    })),
  ),
  PizzaTipCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/pizza-tip/PizzaTipCalculator'
    ).then((mod) => ({
      default: mod.PizzaTipCalculator,
    })),
  ),
  TipCalculator: lazyTool(() =>
    import('@/tools/calculators/tip/TipCalculator').then((mod) => ({
      default: mod.TipCalculator,
    })),
  ),
  PointBuyCalculator5e: lazyTool(() =>
    import(
      '@/tools/calculators/point-buy-5e/PointBuyCalculator5e'
    ).then((mod) => ({
      default: mod.PointBuyCalculator5e,
    })),
  ),
  PokerEvCalculator: lazyTool(() =>
    import('@/tools/calculators/poker-ev/PokerEvCalculator').then((mod) => ({
      default: mod.PokerEvCalculator,
    })),
  ),
  PokerOddsCalculator: lazyTool(() =>
    import('@/tools/calculators/poker-odds/PokerOddsCalculator').then(
      (mod) => ({
        default: mod.PokerOddsCalculator,
      })
    ),
  ),
  RoundsPerMinuteCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/rounds-per-minute/RoundsPerMinuteCalculator'
    ).then((mod) => ({
      default: mod.RoundsPerMinuteCalculator,
    })),
  ),
  SaltDoughCalculator: lazyTool(() =>
    import('@/tools/calculators/salt-dough/SaltDoughCalculator').then(
      (mod) => ({
        default: mod.SaltDoughCalculator,
      })
    ),
  ),
  SandboxCalculator: lazyTool(() =>
    import('@/tools/calculators/sandbox/SandboxCalculator').then((mod) => ({
      default: mod.SandboxCalculator,
    })),
  ),
  DatingTheoryCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/dating-theory/DatingTheoryCalculator'
    ).then((mod) => ({
      default: mod.DatingTheoryCalculator,
    })),
  ),
  StreamingRoyaltiesCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/streaming-royalties/StreamingRoyaltiesCalculator'
    ).then((mod) => ({
      default: mod.StreamingRoyaltiesCalculator,
    })),
  ),
  TipFromNetPriceCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/tip-from-net-price/TipFromNetPriceCalculator'
    ).then((mod) => ({
      default: mod.TipFromNetPriceCalculator,
    })),
  ),
  AntipodeCalculator: lazyTool(() =>
    import('@/tools/calculators/antipode/AntipodeCalculator').then((mod) => ({
      default: mod.AntipodeCalculator,
    })),
  ),
  AzimuthCalculator: lazyTool(() =>
    import('@/tools/calculators/azimuth/AzimuthCalculator').then((mod) => ({
      default: mod.AzimuthCalculator,
    })),
  ),
  EarthquakeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/earthquake/EarthquakeCalculator'
    ).then((mod) => ({
      default: mod.EarthquakeCalculator,
    })),
  ),
  LatitudeLongitudeDistanceCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/latitude-longitude-distance/LatLonDistanceCalculator'
    ).then((mod) => ({
      default: mod.LatitudeLongitudeDistanceCalculator,
    })),
  ),
  RainfallCalculator: lazyTool(() =>
    import('@/tools/calculators/rainfall/RainfallCalculator').then((mod) => ({
      default: mod.RainfallCalculator,
    })),
  ),
  RainToSnowCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/rain-to-snow/RainToSnowCalculator'
    ).then((mod) => ({
      default: mod.RainToSnowCalculator,
    })),
  ),
  SunbathingCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/sunbathing/SunbathingCalculator'
    ).then((mod) => ({
      default: mod.SunbathingCalculator,
    })),
  ),
  WindChillCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/wind-chill/WindChillCalculator'
    ).then((mod) => ({
      default: mod.WindChillCalculator,
    })),
  ),
  ChristmasTreeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/christmas-tree/ChristmasTreeCalculator'
    ).then((mod) => ({
      default: mod.ChristmasTreeCalculator,
    })),
  ),
  ChristmasCountdownCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/christmas-countdown/ChristmasCountdownCalculator'
    ).then((mod) => ({
      default: mod.ChristmasCountdownCalculator,
    })),
  ),
  EasterCalculator: lazyTool(() =>
    import('@/tools/calculators/easter/EasterCalculator').then((mod) => ({
      default: mod.EasterCalculator,
    })),
  ),
  VampireApocalypseCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/vampire-apocalypse/VampireApocalypseCalculator'
    ).then((mod) => ({
      default: mod.VampireApocalypseCalculator,
    })),
  ),
  MayanCalendarConverter: lazyTool(() =>
    import(
      '@/tools/calculators/mayan-calendar/MayanCalendarConverter'
    ).then((mod) => ({
      default: mod.MayanCalendarConverter,
    })),
  ),
  NewYearsResolutionsCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/new-years-resolutions/NewYearsResolutionsCalculator'
    ).then((mod) => ({
      default: mod.NewYearsResolutionsCalculator,
    })),
  ),
  SnowmanCalculator: lazyTool(() =>
    import('@/tools/calculators/snowman/SnowmanCalculator').then((mod) => ({
      default: mod.SnowmanCalculator,
    })),
  ),
  TrickOrTreatCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/trick-or-treat/TrickOrTreatCalculator'
    ).then((mod) => ({
      default: mod.TrickOrTreatCalculator,
    })),
  ),
  WhiteChristmasCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/white-christmas/WhiteChristmasCalculator'
    ).then((mod) => ({
      default: mod.WhiteChristmasCalculator,
    })),
  ),
  ZombieInvasionCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/zombie-invasion/ZombieInvasionCalculator'
    ).then((mod) => ({
      default: mod.ZombieInvasionCalculator,
    })),
  ),
  CbmCalculator: lazyTool(() =>
    import('@/tools/calculators/cbm/CbmCalculator').then((mod) => ({
      default: mod.CbmCalculator,
    })),
  ),
  ContainerLoadingCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/container-loading/ContainerLoadingCalculator'
    ).then((mod) => ({
      default: mod.ContainerLoadingCalculator,
    })),
  ),
  DimensionalWeightCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/dimensional-weight/DimensionalWeightCalculator'
    ).then((mod) => ({
      default: mod.DimensionalWeightCalculator,
    })),
  ),
  DpmoCalculator: lazyTool(() =>
    import('@/tools/calculators/dpmo/DpmoCalculator').then((mod) => ({
      default: mod.DpmoCalculator,
    })),
  ),
  FreightClassCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/freight-class/FreightClassCalculator'
    ).then((mod) => ({
      default: mod.FreightClassCalculator,
    })),
  ),
  PalletCalculator: lazyTool(() =>
    import('@/tools/calculators/pallet/PalletCalculator').then((mod) => ({
      default: mod.PalletCalculator,
    })),
  ),
  ReorderPointCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/reorder-point/ReorderPointCalculator'
    ).then((mod) => ({
      default: mod.ReorderPointCalculator,
    })),
  ),
  TaktTimeCalculator: lazyTool(() =>
    import('@/tools/calculators/takt-time/TaktTimeCalculator').then((mod) => ({
      default: mod.TaktTimeCalculator,
    })),
  ),
  TargetHeartRateCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/target-heart-rate/TargetHeartRateCalculator'
    ).then((mod) => ({
      default: mod.TargetHeartRateCalculator,
    })),
  ),
  DropChanceCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/drop-chance/DropChanceCalculator'
    ).then((mod) => ({
      default: mod.DropChanceCalculator,
    })),
  ),
  KdCalculator: lazyTool(() =>
    import('@/tools/calculators/kd-ratio/KdCalculator').then((mod) => ({
      default: mod.KdCalculator,
    })),
  ),
  MinecraftCircleCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/minecraft-circle/MinecraftCircleCalculator'
    ).then((mod) => ({
      default: mod.MinecraftCircleCalculator,
    })),
  ),
  MinecraftEndPortalCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/minecraft-end-portal/MinecraftEndPortalCalculator'
    ).then((mod) => ({
      default: mod.MinecraftEndPortalCalculator,
    })),
  ),
  MinecraftStackCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/minecraft-stack/MinecraftStackCalculator'
    ).then((mod) => ({
      default: mod.MinecraftStackCalculator,
    })),
  ),
  MinecraftNetherPortalCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/minecraft-nether-portal/MinecraftNetherPortalCalculator'
    ).then((mod) => ({
      default: mod.MinecraftNetherPortalCalculator,
    })),
  ),
  PokemonGoCandyCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/pokemon-go-candy/PokemonGoCandyCalculator'
    ).then((mod) => ({
      default: mod.PokemonGoCandyCalculator,
    })),
  ),
  PokemonGoWeightLossCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/pokemon-go-weight-loss/PokemonGoWeightLossCalculator'
    ).then((mod) => ({
      default: mod.PokemonGoWeightLossCalculator,
    })),
  ),
  PyramidBlockCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/pyramid-block/PyramidBlockCalculator'
    ).then((mod) => ({
      default: mod.PyramidBlockCalculator,
    })),
  ),
  RustDecayCalculator: lazyTool(() =>
    import('@/tools/calculators/rust-decay/RustDecayCalculator').then(
      (mod) => ({
        default: mod.RustDecayCalculator,
      }),
    ),
  ),
  BandwidthCalculator: lazyTool(() =>
    import('@/tools/calculators/bandwidth/BandwidthCalculator').then(
      (mod) => ({
        default: mod.BandwidthCalculator,
      }),
    ),
  ),
  BandwidthDelayProductCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/bandwidth-delay-product/BandwidthDelayProductCalculator'
    ).then((mod) => ({
      default: mod.BandwidthDelayProductCalculator,
    })),
  ),
  Base64EncoderDecoder: lazyTool(() =>
    import('@/tools/calculators/base64/Base64EncoderDecoder').then((mod) => ({
      default: mod.Base64EncoderDecoder,
    })),
  ),
  BesselFunctionCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/bessel-function/BesselFunctionCalculator'
    ).then((mod) => ({
      default: mod.BesselFunctionCalculator,
    })),
  ),
  BinomialCoefficientCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/binomial-coefficient/BinomialCoefficientCalculator'
    ).then((mod) => ({
      default: mod.BinomialCoefficientCalculator,
    })),
  ),
  CompletingTheSquareCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/completing-the-square/CompletingTheSquareCalculator'
    ).then((mod) => ({
      default: mod.CompletingTheSquareCalculator,
    })),
  ),
  ComplexConjugateCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/complex-conjugate/ComplexConjugateCalculator'
    ).then((mod) => ({
      default: mod.ComplexConjugateCalculator,
    })),
  ),
  ComplexNumberCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/complex-number/ComplexNumberCalculator'
    ).then((mod) => ({
      default: mod.ComplexNumberCalculator,
    })),
  ),
  ComplexRootCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/complex-root/ComplexRootCalculator'
    ).then((mod) => ({
      default: mod.ComplexRootCalculator,
    })),
  ),
  CubicEquationCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/cubic-equation/CubicEquationCalculator'
    ).then((mod) => ({
      default: mod.CubicEquationCalculator,
    })),
  ),
  DescartesRuleOfSignsCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/descartes-rule-of-signs/DescartesRuleOfSignsCalculator'
    ).then((mod) => ({
      default: mod.DescartesRuleOfSignsCalculator,
    })),
  ),
  DiamondProblemCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/diamond-problem/DiamondProblemCalculator'
    ).then((mod) => ({
      default: mod.DiamondProblemCalculator,
    })),
  ),
  DirectVariationCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/direct-variation/DirectVariationCalculator'
    ).then((mod) => ({
      default: mod.DirectVariationCalculator,
    })),
  ),
  DiscriminantCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/discriminant/DiscriminantCalculator'
    ).then((mod) => ({
      default: mod.DiscriminantCalculator,
    })),
  ),
  EliminationMethodCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/elimination-method/EliminationMethodCalculator'
    ).then((mod) => ({
      default: mod.EliminationMethodCalculator,
    })),
  ),
  ErrorFunctionCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/error-function/ErrorFunctionCalculator'
    ).then((mod) => ({
      default: mod.ErrorFunctionCalculator,
    })),
  ),
  FactoringTrinomialsCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/factoring-trinomials/FactoringTrinomialsCalculator'
    ).then((mod) => ({
      default: mod.FactoringTrinomialsCalculator,
    })),
  ),
  FoilCalculator: lazyTool(() =>
    import('@/tools/calculators/foil/FoilCalculator').then((mod) => ({
      default: mod.FoilCalculator,
    })),
  ),
  GammaFunctionCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/gamma-function/GammaFunctionCalculator'
    ).then((mod) => ({
      default: mod.GammaFunctionCalculator,
    })),
  ),
  GraphingInequalitiesNumberLineCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/graphing-inequalities-number-line/GraphingInequalitiesNumberLineCalculator'
    ).then((mod) => ({
      default: mod.GraphingInequalitiesNumberLineCalculator,
    })),
  ),
  GraphingQuadraticInequalitiesCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/graphing-quadratic-inequalities/GraphingQuadraticInequalitiesCalculator'
    ).then((mod) => ({
      default: mod.GraphingQuadraticInequalitiesCalculator,
    })),
  ),
  HyperbolicFunctionsCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/hyperbolic-functions/HyperbolicFunctionsCalculator'
    ).then((mod) => ({
      default: mod.HyperbolicFunctionsCalculator,
    })),
  ),
  InequalityToIntervalNotationCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/inequality-to-interval-notation/InequalityToIntervalNotationCalculator'
    ).then((mod) => ({
      default: mod.InequalityToIntervalNotationCalculator,
    })),
  ),
  IntervalNotationCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/interval-notation/IntervalNotationCalculator'
    ).then((mod) => ({
      default: mod.IntervalNotationCalculator,
    })),
  ),
  InverseVariationCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/inverse-variation/InverseVariationCalculator'
    ).then((mod) => ({
      default: mod.InverseVariationCalculator,
    })),
  ),
  MultiplyingBinomialsCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/multiplying-binomials/MultiplyingBinomialsCalculator'
    ).then((mod) => ({
      default: mod.MultiplyingBinomialsCalculator,
    })),
  ),
  MultiplyingPolynomialsCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/multiplying-polynomials/MultiplyingPolynomialsCalculator'
    ).then((mod) => ({
      default: mod.MultiplyingPolynomialsCalculator,
    })),
  ),
  PerfectSquareTrinomialCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/perfect-square-trinomial/PerfectSquareTrinomialCalculator'
    ).then((mod) => ({
      default: mod.PerfectSquareTrinomialCalculator,
    })),
  ),
  PolynomialDivisionCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/polynomial-division/PolynomialDivisionCalculator'
    ).then((mod) => ({
      default: mod.PolynomialDivisionCalculator,
    })),
  ),
  PowerSetCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/power-set/PowerSetCalculator'
    ).then((mod) => ({
      default: mod.PowerSetCalculator,
    })),
  ),
  QuadraticFormulaCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/quadratic-formula/QuadraticFormulaCalculator'
    ).then((mod) => ({
      default: mod.QuadraticFormulaCalculator,
    })),
  ),
  QuaternionCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/quaternion/QuaternionCalculator'
    ).then((mod) => ({
      default: mod.QuaternionCalculator,
    })),
  ),
  RationalZerosCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/rational-zeros/RationalZerosCalculator'
    ).then((mod) => ({
      default: mod.RationalZerosCalculator,
    })),
  ),
  SquareOfBinomialCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/square-of-a-binomial/SquareOfBinomialCalculator'
    ).then((mod) => ({
      default: mod.SquareOfBinomialCalculator,
    })),
  ),
  SubsetCalculator: lazyTool(() =>
    import('@/tools/calculators/subset/SubsetCalculator').then((mod) => ({
      default: mod.SubsetCalculator,
    })),
  ),
  SubstitutionMethodCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/substitution-method/SubstitutionMethodCalculator'
    ).then((mod) => ({
      default: mod.SubstitutionMethodCalculator,
    })),
  ),
  SystemOfEquationsCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/system-of-equations/SystemOfEquationsCalculator'
    ).then((mod) => ({
      default: mod.SystemOfEquationsCalculator,
    })),
  ),
  UnionAndIntersectionCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/union-and-intersection/UnionIntersectionCalculator'
    ).then((mod) => ({
      default: mod.UnionIntersectionCalculator,
    })),
  ),
  AbsoluteChangeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/absolute-change/AbsoluteChangeCalculator'
    ).then((mod) => ({
      default: mod.AbsoluteChangeCalculator,
    })),
  ),
  AbsoluteValueCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/absolute-value/AbsoluteValueCalculator'
    ).then((mod) => ({
      default: mod.AbsoluteValueCalculator,
    })),
  ),
  AddingSubtractingFractionsCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/adding-and-subtracting-fractions/AddSubFractionsCalculator'
    ).then((mod) => ({
      default: mod.AddSubFractionsCalculator,
    })),
  ),
  AdditionCalculator: lazyTool(() =>
    import('@/tools/calculators/addition/AdditionCalculator').then((mod) => ({
      default: mod.AdditionCalculator,
    })),
  ),
  AssociativePropertyCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/associative-property/AssociativePropertyCalculator'
    ).then((mod) => ({
      default: mod.AssociativePropertyCalculator,
    })),
  ),
  AverageCalculator: lazyTool(() =>
    import('@/tools/calculators/average/AverageCalculator').then((mod) => ({
      default: mod.AverageCalculator,
    })),
  ),
  CeilingFunctionCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/ceiling-function/CeilingFunctionCalculator'
    ).then((mod) => ({
      default: mod.CeilingFunctionCalculator,
    })),
  ),
  ChineseRemainderTheoremCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/chinese-remainder-theorem/ChineseRemainderTheoremCalculator'
    ).then((mod) => ({
      default: mod.ChineseRemainderTheoremCalculator,
    })),
  ),
  CompatibleNumbersCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/compatible-numbers/CompatibleNumbersCalculator'
    ).then((mod) => ({
      default: mod.CompatibleNumbersCalculator,
    })),
  ),
  ConsecutiveIntegersCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/consecutive-integers/ConsecutiveIntegersCalculator'
    ).then((mod) => ({
      default: mod.ConsecutiveIntegersCalculator,
    })),
  ),
  CrossMultiplicationCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/cross-multiplication/CrossMultiplicationCalculator'
    ).then((mod) => ({
      default: mod.CrossMultiplicationCalculator,
    })),
  ),
  CubeRootCalculator: lazyTool(() =>
    import('@/tools/calculators/cube-root/CubeRootCalculator').then((mod) => ({
      default: mod.CubeRootCalculator,
    })),
  ),
  DecimalCalculator: lazyTool(() =>
    import('@/tools/calculators/decimal/DecimalCalculator').then((mod) => ({
      default: mod.DecimalCalculator,
    })),
  ),
  DigitalRootCalculator: lazyTool(() =>
    import('@/tools/calculators/digital-root/DigitalRootCalculator').then(
      (mod) => ({
        default: mod.DigitalRootCalculator,
      }),
    ),
  ),
  DivisibilityTestCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/divisibility-test/DivisibilityTestCalculator'
    ).then((mod) => ({
      default: mod.DivisibilityTestCalculator,
    })),
  ),
  DivisionCalculator: lazyTool(() =>
    import('@/tools/calculators/division/DivisionCalculator').then((mod) => ({
      default: mod.DivisionCalculator,
    })),
  ),
  EgyptianFractionsCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/egyptian-fractions/EgyptianFractionsCalculator'
    ).then((mod) => ({
      default: mod.EgyptianFractionsCalculator,
    })),
  ),
  ExpandedFormCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/expanded-form/ExpandedFormCalculator'
    ).then((mod) => ({
      default: mod.ExpandedFormCalculator,
    })),
  ),
  FactorCalculator: lazyTool(() =>
    import('@/tools/calculators/factor/FactorCalculator').then((mod) => ({
      default: mod.FactorCalculator,
    })),
  ),
  FactorialCalculator: lazyTool(() =>
    import('@/tools/calculators/factorial/FactorialCalculator').then((mod) => ({
      default: mod.FactorialCalculator,
    })),
  ),
  FermatsLittleTheoremCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/fermats-little-theorem/FermatsLittleTheoremCalculator'
    ).then((mod) => ({
      default: mod.FermatsLittleTheoremCalculator,
    })),
  ),
  FloorDivisionCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/floor-division/FloorDivisionCalculator'
    ).then((mod) => ({
      default: mod.FloorDivisionCalculator,
    })),
  ),
  FloorFunctionCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/floor-function/FloorFunctionCalculator'
    ).then((mod) => ({
      default: mod.FloorFunctionCalculator,
    })),
  ),
  FundamentalCountingPrincipleCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/fundamental-counting-principle/FundamentalCountingPrincipleCalculator'
    ).then((mod) => ({
      default: mod.FundamentalCountingPrincipleCalculator,
    })),
  ),
  BaudRateCalculator: lazyTool(() =>
    import('@/tools/calculators/baud-rate/BaudRateCalculator').then((mod) => ({
      default: mod.BaudRateCalculator,
    })),
  ),
  DataTransferCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/data-transfer/DataTransferCalculator'
    ).then((mod) => ({
      default: mod.DataTransferCalculator,
    })),
  ),
  DownloadTimeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/download-time/DownloadTimeCalculator'
    ).then((mod) => ({
      default: mod.DownloadTimeCalculator,
    })),
  ),
  IpAddressConverter: lazyTool(() =>
    import(
      '@/tools/calculators/ip-address-converter/IpAddressConverter'
    ).then((mod) => ({
      default: mod.IpAddressConverter,
    })),
  ),
  IpSubnetCalculator: lazyTool(() =>
    import('@/tools/calculators/ip-subnet/IpSubnetCalculator').then((mod) => ({
      default: mod.IpSubnetCalculator,
    })),
  ),
  StreamingBitrateCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/streaming-bitrate/StreamingBitrateCalculator'
    ).then((mod) => ({
      default: mod.StreamingBitrateCalculator,
    })),
  ),
  UploadTimeCalculator: lazyTool(() =>
    import('@/tools/calculators/upload-time/UploadTimeCalculator').then(
      (mod) => ({
        default: mod.UploadTimeCalculator,
      }),
    ),
  ),
  UptimeCalculator: lazyTool(() =>
    import('@/tools/calculators/uptime/UptimeCalculator').then((mod) => ({
      default: mod.UptimeCalculator,
    })),
  ),
  PrintingCostCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/printing-cost/PrintingCostCalculator'
    ).then((mod) => ({
      default: mod.PrintingCostCalculator,
    })),
  ),
  AmdahlsLawCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/amdahls-law/AmdahlsLawCalculator'
    ).then((mod) => ({
      default: mod.AmdahlsLawCalculator,
    })),
  ),
  AsciiConverter: lazyTool(() =>
    import('@/tools/calculators/ascii/AsciiConverter').then((mod) => ({
      default: mod.AsciiConverter,
    })),
  ),
  BatteryCapacityCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/battery-capacity/BatteryCapacityCalculator'
    ).then((mod) => ({
      default: mod.BatteryCapacityCalculator,
    })),
  ),
  BatteryLifeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/battery-life/BatteryLifeCalculator'
    ).then((mod) => ({
      default: mod.BatteryLifeCalculator,
    })),
  ),
  BatterySizeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/battery-size/BatterySizeCalculator'
    ).then((mod) => ({
      default: mod.BatterySizeCalculator,
    })),
  ),
  BinaryToTextConverter: lazyTool(() =>
    import(
      '@/tools/calculators/binary-to-text/BinaryToTextConverter'
    ).then((mod) => ({
      default: mod.BinaryToTextConverter,
    })),
  ),
  TextToBinaryConverter: lazyTool(() =>
    import(
      '@/tools/calculators/text-to-binary/TextToBinaryConverter'
    ).then((mod) => ({
      default: mod.TextToBinaryConverter,
    })),
  ),
  CableImpedanceCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/cable-impedance/CableImpedanceCalculator'
    ).then((mod) => ({
      default: mod.CableImpedanceCalculator,
    })),
  ),
  CapitalCaseConverter: lazyTool(() =>
    import(
      '@/tools/calculators/capital-case/CapitalCaseConverter'
    ).then((mod) => ({
      default: mod.CapitalCaseConverter,
    })),
  ),
  ChmodCalculator: lazyTool(() =>
    import('@/tools/calculators/chmod/ChmodCalculator').then((mod) => ({
      default: mod.ChmodCalculator,
    })),
  ),
  CidrCalculator: lazyTool(() =>
    import('@/tools/calculators/cidr/CidrCalculator').then((mod) => ({
      default: mod.CidrCalculator,
    })),
  ),
  CrosstalkCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/crosstalk/CrosstalkCalculator'
    ).then((mod) => ({
      default: mod.CrosstalkCalculator,
    })),
  ),
  DroneFlightTimeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/drone-flight-time/DroneFlightTimeCalculator'
    ).then((mod) => ({
      default: mod.DroneFlightTimeCalculator,
    })),
  ),
  DroneMotorCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/drone-motor/DroneMotorCalculator'
    ).then((mod) => ({
      default: mod.DroneMotorCalculator,
    })),
  ),
  DutyCycleCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/duty-cycle/DutyCycleCalculator'
    ).then((mod) => ({
      default: mod.DutyCycleCalculator,
    })),
  ),
  EdpiCalculator: lazyTool(() =>
    import('@/tools/calculators/edpi/EdpiCalculator').then((mod) => ({
      default: mod.EdpiCalculator,
    })),
  ),
  FloatingPointCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/floating-point/FloatingPointCalculator'
    ).then((mod) => ({
      default: mod.FloatingPointCalculator,
    })),
  ),
  FractionToPercentCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/fraction-to-percent/FractionToPercentCalculator'
    ).then((mod) => ({
      default: mod.FractionToPercentCalculator,
    })),
  ),
  GothicFontGenerator: lazyTool(() =>
    import(
      '@/tools/calculators/gothic-font/GothicFontGenerator'
    ).then((mod) => ({
      default: mod.GothicFontGenerator,
    })),
  ),
  GsdCalculator: lazyTool(() =>
    import('@/tools/calculators/gsd/GsdCalculator').then((mod) => ({
      default: mod.GsdCalculator,
    })),
  ),
  HammingCodeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/hamming-code/HammingCodeCalculator'
    ).then((mod) => ({
      default: mod.HammingCodeCalculator,
    })),
  ),
  HashIdentifierCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/hash-identifier/HashIdentifierCalculator'
    ).then((mod) => ({
      default: mod.HashIdentifierCalculator,
    })),
  ),
  HexToTextConverter: lazyTool(() =>
    import(
      '@/tools/calculators/hex-to-text/HexToTextConverter'
    ).then((mod) => ({
      default: mod.HexToTextConverter,
    })),
  ),
  TextToHexadecimalConverter: lazyTool(() =>
    import(
      '@/tools/calculators/text-to-hexadecimal/TextToHexadecimalConverter'
    ).then((mod) => ({
      default: mod.TextToHexadecimalConverter,
    })),
  ),
  ImpedanceMatchingCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/impedance-matching/ImpedanceMatchingCalculator'
    ).then((mod) => ({
      default: mod.ImpedanceMatchingCalculator,
    })),
  ),
  LettersToNumbersConverter: lazyTool(() =>
    import(
      '@/tools/calculators/letters-to-numbers/LettersToNumbersConverter'
    ).then((mod) => ({
      default: mod.LettersToNumbersConverter,
    })),
  ),
  Lm317Calculator: lazyTool(() =>
    import('@/tools/calculators/lm317/Lm317Calculator').then((mod) => ({
      default: mod.Lm317Calculator,
    })),
  ),
  LogicGateCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/logic-gate/LogicGateCalculator'
    ).then((mod) => ({
      default: mod.LogicGateCalculator,
    })),
  ),
  MirrorTextGenerator: lazyTool(() =>
    import(
      '@/tools/calculators/mirror-text/MirrorTextGenerator'
    ).then((mod) => ({
      default: mod.MirrorTextGenerator,
    })),
  ),
  NumbersToLettersConverter: lazyTool(() =>
    import(
      '@/tools/calculators/numbers-to-letters/NumbersToLettersConverter'
    ).then((mod) => ({
      default: mod.NumbersToLettersConverter,
    })),
  ),
  OpAmpGainCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/op-amp-gain/OpAmpGainCalculator'
    ).then((mod) => ({
      default: mod.OpAmpGainCalculator,
    })),
  ),
  OscarMarathonCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/oscar-marathon/OscarMarathonCalculator'
    ).then((mod) => ({
      default: mod.OscarMarathonCalculator,
    })),
  ),
  ParityBitCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/parity-bit/ParityBitCalculator'
    ).then((mod) => ({
      default: mod.ParityBitCalculator,
    })),
  ),
  PasswordEntropyCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/password-entropy/PasswordEntropyCalculator'
    ).then((mod) => ({
      default: mod.PasswordEntropyCalculator,
    })),
  ),
  PcbImpedanceCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/pcb-impedance/PcbImpedanceCalculator'
    ).then((mod) => ({
      default: mod.PcbImpedanceCalculator,
    })),
  ),
  PcbTraceCurrentCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/pcb-trace-current/PcbTraceCurrentCalculator'
    ).then((mod) => ({
      default: mod.PcbTraceCurrentCalculator,
    })),
  ),
  PcbTraceResistanceCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/pcb-trace-resistance/PcbTraceResistanceCalculator'
    ).then((mod) => ({
      default: mod.PcbTraceResistanceCalculator,
    })),
  ),
  PcbTraceWidthCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/pcb-trace-width/PcbTraceWidthCalculator'
    ).then((mod) => ({
      default: mod.PcbTraceWidthCalculator,
    })),
  ),
  PiAttenuatorCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/pi-attenuator/PiAttenuatorCalculator'
    ).then((mod) => ({
      default: mod.PiAttenuatorCalculator,
    })),
  ),
  PropagationDelayCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/propagation-delay/PropagationDelayCalculator'
    ).then((mod) => ({
      default: mod.PropagationDelayCalculator,
    })),
  ),
  RaidCalculator: lazyTool(() =>
    import('@/tools/calculators/raid/RaidCalculator').then((mod) => ({
      default: mod.RaidCalculator,
    })),
  ),
  RamLatencyCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/ram-latency/RamLatencyCalculator'
    ).then((mod) => ({
      default: mod.RamLatencyCalculator,
    })),
  ),
  RfUnitConverter: lazyTool(() =>
    import(
      '@/tools/calculators/rf-unit-converter/RfUnitConverter'
    ).then((mod) => ({
      default: mod.RfUnitConverter,
    })),
  ),
  SentenceCaseConverter: lazyTool(() =>
    import(
      '@/tools/calculators/sentence-case/SentenceCaseConverter'
    ).then((mod) => ({
      default: mod.SentenceCaseConverter,
    })),
  ),
  SmallCapsGenerator: lazyTool(() =>
    import(
      '@/tools/calculators/small-caps/SmallCapsGenerator'
    ).then((mod) => ({
      default: mod.SmallCapsGenerator,
    })),
  ),
  SmallTextGenerator: lazyTool(() =>
    import(
      '@/tools/calculators/small-text/SmallTextGenerator'
    ).then((mod) => ({
      default: mod.SmallTextGenerator,
    })),
  ),
  StrikethroughTextGenerator: lazyTool(() =>
    import(
      '@/tools/calculators/strikethrough-text/StrikethroughTextGenerator'
    ).then((mod) => ({
      default: mod.StrikethroughTextGenerator,
    })),
  ),
  SubscriptGenerator: lazyTool(() =>
    import(
      '@/tools/calculators/subscript/SubscriptGenerator'
    ).then((mod) => ({
      default: mod.SubscriptGenerator,
    })),
  ),
  SuperscriptGenerator: lazyTool(() =>
    import(
      '@/tools/calculators/superscript/SuperscriptGenerator'
    ).then((mod) => ({
      default: mod.SuperscriptGenerator,
    })),
  ),
  T9ToTextConverter: lazyTool(() =>
    import(
      '@/tools/calculators/t9-to-text/T9ToTextConverter'
    ).then((mod) => ({
      default: mod.T9ToTextConverter,
    })),
  ),
  TitleCaseConverter: lazyTool(() =>
    import(
      '@/tools/calculators/title-case/TitleCaseConverter'
    ).then((mod) => ({
      default: mod.TitleCaseConverter,
    })),
  ),
  TotalHarmonicDistortionCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/total-harmonic-distortion/ThdCalculator'
    ).then((mod) => ({
      default: mod.TotalHarmonicDistortionCalculator,
    })),
  ),
  VigenereCipherCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/vigenere-cipher/VigenereCipherCalculator'
    ).then((mod) => ({
      default: mod.VigenereCipherCalculator,
    })),
  ),
  WingdingsTranslator: lazyTool(() =>
    import(
      '@/tools/calculators/wingdings/WingdingsTranslator'
    ).then((mod) => ({
      default: mod.WingdingsTranslator,
    })),
  ),
  AudioFileSizeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/audio-file-size/AudioFileSizeCalculator'
    ).then((mod) => ({
      default: mod.AudioFileSizeCalculator,
    })),
  ),
  BpmCalculator: lazyTool(() =>
    import('@/tools/calculators/bpm/BpmCalculator').then((mod) => ({
      default: mod.BpmCalculator,
    })),
  ),
  ChordCalculator: lazyTool(() =>
    import('@/tools/calculators/chord/ChordCalculator').then((mod) => ({
      default: mod.ChordCalculator,
    })),
  ),
  ChordFinder: lazyTool(() =>
    import('@/tools/calculators/chord-finder/ChordFinder').then((mod) => ({
      default: mod.ChordFinder,
    })),
  ),
  ChordInversionCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/chord-inversion/ChordInversionCalculator'
    ).then((mod) => ({
      default: mod.ChordInversionCalculator,
    })),
  ),
  ChordProgressionGenerator: lazyTool(() =>
    import(
      '@/tools/calculators/chord-progression/ChordProgressionGenerator'
    ).then((mod) => ({
      default: mod.ChordProgressionGenerator,
    })),
  ),
  ChordTransposer: lazyTool(() =>
    import('@/tools/calculators/chord-transposer/ChordTransposer').then(
      (mod) => ({
        default: mod.ChordTransposer,
      }),
    ),
  ),
  DateCalculator: lazyTool(() =>
    import('@/tools/calculators/date/DateCalculator').then((mod) => ({
      default: mod.DateCalculator,
    })),
  ),
  DateToDateCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/date-to-date/DateToDateCalculator'
    ).then((mod) => ({
      default: mod.DateToDateCalculator,
    })),
  ),
  DayCounterCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/day-counter/DayCounterCalculator'
    ).then((mod) => ({
      default: mod.DayCounterCalculator,
    })),
  ),
  DayOfTheWeekCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/day-of-the-week/DayOfTheWeekCalculator'
    ).then((mod) => ({
      default: mod.DayOfTheWeekCalculator,
    })),
  ),
  DayOfTheYearCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/day-of-the-year/DayOfTheYearCalculator'
    ).then((mod) => ({
      default: mod.DayOfTheYearCalculator,
    })),
  ),
  DelayAndReverbCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/delay-reverb/DelayReverbCalculator'
    ).then((mod) => ({
      default: mod.DelayAndReverbCalculator,
    })),
  ),
  EverySecondCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/every-second/EverySecondCalculator'
    ).then((mod) => ({
      default: mod.EverySecondCalculator,
    })),
  ),
  OneTwentyDayCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/one-twenty-day/OneTwentyDayCalculator'
    ).then((mod) => ({
      default: mod.OneTwentyDayCalculator,
    })),
  ),
  OneEightyDayCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/one-eighty-day/OneEightyDayCalculator'
    ).then((mod) => ({
      default: mod.OneEightyDayCalculator,
    })),
  ),
  ThirtyDayCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/thirty-day/ThirtyDayCalculator'
    ).then((mod) => ({
      default: mod.ThirtyDayCalculator,
    })),
  ),
  ThirtyMinCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/thirty-min/ThirtyMinCalculator'
    ).then((mod) => ({
      default: mod.ThirtyMinCalculator,
    })),
  ),
  FortyFiveDayCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/forty-five-day/FortyFiveDayCalculator'
    ).then((mod) => ({
      default: mod.FortyFiveDayCalculator,
    })),
  ),
  SixtyDayCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/sixty-day/SixtyDayCalculator'
    ).then((mod) => ({
      default: mod.SixtyDayCalculator,
    })),
  ),
  SixMonthCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/six-month/SixMonthCalculator'
    ).then((mod) => ({
      default: mod.SixMonthCalculator,
    })),
  ),
  AddDaysCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/add-days/AddDaysCalculator'
    ).then((mod) => ({
      default: mod.AddDaysCalculator,
    })),
  ),
  AddMinutesCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/add-minutes/AddMinutesCalculator'
    ).then((mod) => ({
      default: mod.AddMinutesCalculator,
    })),
  ),
  AddingHoursAndMinutesCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/adding-hours-and-minutes/AddingHoursAndMinutesCalculator'
    ).then((mod) => ({
      default: mod.AddingHoursAndMinutesCalculator,
    })),
  ),
  AddingAndSubtractingPolynomialsCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/adding-subtracting-polynomials/AddingSubtractingPolynomialsCalculator'
    ).then((mod) => ({
      default: mod.AddingAndSubtractingPolynomialsCalculator,
    })),
  ),
  TotalAssetTurnoverCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/total-asset-turnover/TotalAssetTurnoverCalculator'
    ).then((mod) => ({
      default: mod.TotalAssetTurnoverCalculator,
    })),
  ),
  WorkingCapitalCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/working-capital/WorkingCapitalCalculator'
    ).then((mod) => ({
      default: mod.WorkingCapitalCalculator,
    })),
  ),
  WorkingCapitalTurnoverRatioCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/working-capital-turnover-ratio/WorkingCapitalTurnoverRatioCalculator'
    ).then((mod) => ({
      default: mod.WorkingCapitalTurnoverRatioCalculator,
    })),
  ),
  OperatingCashFlowCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/operating-cash-flow/OperatingCashFlowCalculator'
    ).then((mod) => ({
      default: mod.OperatingCashFlowCalculator,
    })),
  ),
  OptionsSpreadCalculator: lazyTool(() =>
    import('@/tools/calculators/options-spread/OptionsSpreadCalculator').then(
      (mod) => ({
        default: mod.OptionsSpreadCalculator,
      }),
    ),
  ),
  OvulationCalculator: lazyTool(() =>
    import('@/tools/calculators/ovulation/OvulationCalculator').then((mod) => ({
      default: mod.OvulationCalculator,
    })),
  ),
  FdCalculator: lazyTool(() =>
    import('@/tools/calculators/fd/FdCalculator').then((mod) => ({
      default: mod.FdCalculator,
    })),
  ),
  FhaLoanCalculator: lazyTool(() =>
    import('@/tools/calculators/fha-loan/FhaLoanCalculator').then((mod) => ({
      default: mod.FhaLoanCalculator,
    })),
  ),
  HelocCalculator: lazyTool(() =>
    import('@/tools/calculators/heloc/HelocCalculator').then((mod) => ({
      default: mod.HelocCalculator,
    })),
  ),
  HomeAffordabilityCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/home-affordability/HomeAffordabilityCalculator'
    ).then((mod) => ({
      default: mod.HomeAffordabilityCalculator,
    })),
  ),
  HomeEquityLoanCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/home-equity-loan/HomeEquityLoanCalculator'
    ).then((mod) => ({
      default: mod.HomeEquityLoanCalculator,
    })),
  ),
  HomeImprovementLoanCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/home-improvement-loan/HomeImprovementLoanCalculator'
    ).then((mod) => ({
      default: mod.HomeImprovementLoanCalculator,
    })),
  ),
  HomeLoanEmiCalculator: lazyTool(() =>
    import('@/tools/calculators/home-loan-emi/HomeLoanEmiCalculator').then((mod) => ({
      default: mod.HomeLoanEmiCalculator,
    })),
  ),
  HomeLoanCalculator: lazyTool(() =>
    import('@/tools/calculators/home-loan/HomeLoanCalculator').then((mod) => ({
      default: mod.HomeLoanCalculator,
    })),
  ),
  HomeValueUsCalculator: lazyTool(() =>
    import('@/tools/calculators/home-value-us/HomeValueUsCalculator').then(
      (mod) => ({
        default: mod.HomeValueUsCalculator,
      })
    )
  ),
  HouseAffordabilityCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/house-affordability/HouseAffordabilityCalculator'
    ).then((mod) => ({
      default: mod.HouseAffordabilityCalculator,
    })),
  ),
  HraExemptionCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/hra-exemption/HraExemptionCalculator'
    ).then((mod) => ({
      default: mod.HraExemptionCalculator,
    })),
  ),
  MortgageTaxesInsuranceCalculator: lazyTool(() =>
    import('@/tools/calculators/mortgage-taxes-insurance/MortgageTaxesInsuranceCalculator').then((mod) => ({
      default: mod.MortgageTaxesInsuranceCalculator,
    })),
  ),
  MortgageComparisonCalculator: lazyTool(() =>
    import('@/tools/calculators/mortgage-comparison/MortgageComparisonCalculator').then((mod) => ({
      default: mod.MortgageComparisonCalculator,
    })),
  ),
  HomeMortgageCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/home-mortgage/HomeMortgageCalculator'
    ).then((mod) => ({
      default: mod.HomeMortgageCalculator,
    })),
  ),
  MortgageAmortizationCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/mortgage-amortization/MortgageAmortizationCalculator'
    ).then((mod) => ({
      default: mod.MortgageAmortizationCalculator,
    })),
  ),
  MortgageAccelerationCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/mortgage-acceleration/MortgageAccelerationCalculator'
    ).then((mod) => ({
      default: mod.MortgageAccelerationCalculator,
    })),
  ),
  MortgagePrepaymentCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/mortgage-prepayment/MortgagePrepaymentCalculator'
    ).then((mod) => ({
      default: mod.MortgagePrepaymentCalculator,
    })),
  ),
  MortgageWithExtraPaymentsCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/mortgage-with-extra-payments/MortgageWithExtraPaymentsCalculator'
    ).then((mod) => ({
      default: mod.MortgageWithExtraPaymentsCalculator,
    })),
  ),
  MortgagePointsCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/mortgage-points/MortgagePointsCalculator'
    ).then((mod) => ({
      default: mod.MortgagePointsCalculator,
    })),
  ),
  FutureValueCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/future-value/FutureValueCalculator'
    ).then((mod) => ({
      default: mod.FutureValueCalculator,
    })),
  ),
  FutureSalaryCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/future-salary/FutureSalaryCalculator'
    ).then((mod) => ({
      default: mod.FutureSalaryCalculator,
    })),
  ),
  HoldingPeriodReturnCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/holding-period-return/HoldingPeriodReturnCalculator'
    ).then((mod) => ({
      default: mod.HoldingPeriodReturnCalculator,
    })),
  ),
  HourlyToAnnualSalaryCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/hourly-to-annual-salary/HourlyToAnnualSalaryCalculator'
    ).then((mod) => ({
      default: mod.HourlyToAnnualSalaryCalculator,
    })),
  ),
  HourlyToSalaryWageCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/hourly-to-salary-wage/HourlyToSalaryWageCalculator'
    ).then((mod) => ({
      default: mod.HourlyToSalaryWageCalculator,
    })),
  ),
  HourlyToSalaryWithOvertimeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/hourly-to-salary-with-overtime/HourlyToSalaryWithOvertimeCalculator'
    ).then((mod) => ({
      default: mod.HourlyToSalaryWithOvertimeCalculator,
    })),
  ),
  HourlyWageCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/hourly-wage/HourlyWageCalculator'
    ).then((mod) => ({
      default: mod.HourlyWageCalculator,
    })),
  ),
  HoursPayCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/hours-pay/HoursPayCalculator'
    ).then((mod) => ({
      default: mod.HoursPayCalculator,
    })),
  ),
  SellingLeaveDaysCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/selling-leave-days/SellingLeaveDaysCalculator'
    ).then((mod) => ({
      default: mod.SellingLeaveDaysCalculator,
    })),
  ),
  MonthlyIncomeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/monthly-income/MonthlyIncomeCalculator'
    ).then((mod) => ({
      default: mod.MonthlyIncomeCalculator,
    })),
  ),
  WageCalculator: lazyTool(() =>
    import('@/tools/calculators/wage/WageCalculator').then((mod) => ({
      default: mod.WageCalculator,
    })),
  ),
  WageToSalaryCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/wage-to-salary/WageToSalaryCalculator'
    ).then((mod) => ({
      default: mod.WageToSalaryCalculator,
    })),
  ),
  YearlyWageCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/yearly-wage/YearlyWageCalculator'
    ).then((mod) => ({
      default: mod.YearlyWageCalculator,
    })),
  ),
  MoneyPerHourCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/money-per-hour/MoneyPerHourCalculator'
    ).then((mod) => ({
      default: mod.MoneyPerHourCalculator,
    })),
  ),
  TimeAndAHalfCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/time-and-a-half/TimeAndAHalfCalculator'
    ).then((mod) => ({
      default: mod.TimeAndAHalfCalculator,
    })),
  ),
  MonthlyIncomeHourlyCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/monthly-income-hourly/MonthlyIncomeHourlyCalculator'
    ).then((mod) => ({
      default: mod.MonthlyIncomeHourlyCalculator,
    })),
  ),
  BillableHoursCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/billable-hours/BillableHoursCalculator'
    ).then((mod) => ({
      default: mod.BillableHoursCalculator,
    })),
  ),
  BillRateCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/bill-rate/BillRateCalculator'
    ).then((mod) => ({
      default: mod.BillRateCalculator,
    })),
  ),

  ImpermanentLossCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/impermanent-loss/ImpermanentLossCalculator'
    ).then((mod) => ({
      default: mod.ImpermanentLossCalculator,
    })),
  ),


  InformationRatioCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/information-ratio/InformationRatioCalculator'
    ).then((mod) => ({
      default: mod.InformationRatioCalculator,
    })),
  ),
  InterestCalculator: lazyTool(() =>
    import('@/tools/calculators/interest/InterestCalculator').then((mod) => ({
      default: mod.InterestCalculator,
    })),
  ),
  InterestCoverageRatioCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/interest-coverage-ratio/InterestCoverageRatioCalculator'
    ).then((mod) => ({
      default: mod.InterestCoverageRatioCalculator,
    })),
  ),
  IntrinsicValueCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/intrinsic-value/IntrinsicValueCalculator'
    ).then((mod) => ({
      default: mod.IntrinsicValueCalculator,
    })),
  ),
  IraCalculator: lazyTool(() =>
    import('@/tools/calculators/ira/IraCalculator').then((mod) => ({
      default: mod.IraCalculator,
    })),
  ),
  IvfDueDateCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/ivf-due-date/IvfDueDateCalculator'
    ).then((mod) => ({
      default: mod.IvfDueDateCalculator,
    })),
  ),
  InterestOnlyMortgageCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/interest-only-mortgage/InterestOnlyMortgageCalculator'
    ).then((mod) => ({
      default: mod.InterestOnlyMortgageCalculator,
    })),
  ),
  InterestPerDayCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/interest-per-day/InterestPerDayCalculator'
    ).then((mod) => ({
      default: mod.InterestPerDayCalculator,
    })),
  ),
  MortgageInterestCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/mortgage-interest/MortgageInterestCalculator'
    ).then((mod) => ({
      default: mod.MortgageInterestCalculator,
    })),
  ),
  MortgageRateCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/mortgage-rate/MortgageRateCalculator'
    ).then((mod) => ({
      default: mod.MortgageRateCalculator,
    })),
  ),
  MortgageRefinanceCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/mortgage-refinance/MortgageRefinanceCalculator'
    ).then((mod) => ({
      default: mod.MortgageRefinanceCalculator,
    })),
  ),
  InterestRateCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/interest-rate/InterestRateCalculator'
    ).then((mod) => ({
      default: mod.InterestRateCalculator,
    })),
  ),
  IrrCalculator: lazyTool(() =>
    import('@/tools/calculators/irr/IrrCalculator').then((mod) => ({
      default: mod.IrrCalculator,
    })),
  ),
  InvestmentCalculator: lazyTool(() =>
    import('@/tools/calculators/investment/InvestmentCalculator').then((mod) => ({
      default: mod.InvestmentCalculator,
    })),
  ),
  InvestmentFeeCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/investment-fee/InvestmentFeeCalculator'
    ).then((mod) => ({
      default: mod.InvestmentFeeCalculator,
    })),
  ),
  JensensAlphaCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/jensens-alpha/JensensAlphaCalculator'
    ).then((mod) => ({
      default: mod.JensensAlphaCalculator,
    })),
  ),
  SalaryCalculator: lazyTool(() =>
    import('@/tools/calculators/salary/SalaryCalculator').then((mod) => ({
      default: mod.SalaryCalculator,
    })),
  ),
  SalaryInflationCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/salary-inflation/SalaryInflationCalculator'
    ).then((mod) => ({
      default: mod.SalaryInflationCalculator,
    })),
  ),
  SalaryToHourlyCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/salary-to-hourly/SalaryToHourlyCalculator'
    ).then((mod) => ({
      default: mod.SalaryToHourlyCalculator,
    })),
  ),
  SavingsCalculator: lazyTool(() =>
    import('@/tools/calculators/savings/SavingsCalculator').then((mod) => ({
      default: mod.SavingsCalculator,
    })),
  ),
  SavingsGoalCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/savings-goal/SavingsGoalCalculator'
    ).then((mod) => ({
      default: mod.SavingsGoalCalculator,
    })),
  ),
  SavingsInterestRateCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/savings-interest-rate/SavingsInterestRateCalculator'
    ).then((mod) => ({
      default: mod.SavingsInterestRateCalculator,
    })),
  ),
  SavingsPlanCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/savings-plan/SavingsPlanCalculator'
    ).then((mod) => ({
      default: mod.SavingsPlanCalculator,
    })),
  ),
  SavingsWithdrawalCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/savings-withdrawal/SavingsWithdrawalCalculator'
    ).then((mod) => ({
      default: mod.SavingsWithdrawalCalculator,
    })),
  ),
  SimpleSavingsCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/simple-savings/SimpleSavingsCalculator'
    ).then((mod) => ({
      default: mod.SimpleSavingsCalculator,
    })),
  ),
  SharpeRatioCalculator: lazyTool(() =>
    import('@/tools/calculators/sharpe-ratio/SharpeRatioCalculator').then((mod) => ({
      default: mod.SharpeRatioCalculator,
    })),
  ),
  VaMortgageCalculator: lazyTool(() =>
    import('@/tools/calculators/va-mortgage/VaMortgageCalculator').then((mod) => ({
      default: mod.VaMortgageCalculator,
    })),
  ),
  ValueAtRiskCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/value-at-risk/ValueAtRiskCalculator'
    ).then((mod) => ({
      default: mod.ValueAtRiskCalculator,
    })),
  ),
  VbacCalculator: lazyTool(() =>
    import('@/tools/calculators/vbac/VbacCalculator').then((mod) => ({
      default: mod.VbacCalculator,
    })),
  ),
  VteRiskScorePregnancyCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/vte-risk-pregnancy/VteRiskPregnancyCalculator'
    ).then((mod) => ({
      default: mod.VteRiskPregnancyCalculator,
    })),
  ),
  EidlCalculator: lazyTool(() =>
    import('@/tools/calculators/eidl/EidlCalculator').then((mod) => ({
      default: mod.EidlCalculator,
    })),
  ),
  HealsActStimulusCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/heals-act-stimulus/HealsActStimulusCalculator'
    ).then((mod) => ({
      default: mod.HealsActStimulusCalculator,
    })),
  ),
  HeroesActStimulusCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/heroes-act-stimulus/HeroesActStimulusCalculator'
    ).then((mod) => ({
      default: mod.HeroesActStimulusCalculator,
    })),
  ),
  CaliforniaStimulusCheckIiCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/california-stimulus-check-ii/CaliforniaStimulusCheckIiCalculator'
    ).then((mod) => ({
      default: mod.CaliforniaStimulusCheckIiCalculator,
    })),
  ),

  StudentLoanRepaymentCovidCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/student-loan-repayment-covid/StudentLoanRepaymentCovidCalculator'
    ).then((mod) => ({
      default: mod.StudentLoanRepaymentCovidCalculator,
    })),
  ),
  StimulusCheck40kCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/stimulus-check-40k/StimulusCheck40kCalculator'
    ).then((mod) => ({
      default: mod.StimulusCheck40kCalculator,
    })),
  ),
  StimulusCheckCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/stimulus-check/StimulusCheckCalculator'
    ).then((mod) => ({
      default: mod.StimulusCheckCalculator,
    })),
  ),
  CaresActUnemploymentBenefitCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/cares-act-unemployment-benefit/CaresActUnemploymentBenefitCalculator'
    ).then((mod) => ({
      default: mod.CaresActUnemploymentBenefitCalculator,
    })),
  ),
  LwaUnemploymentBenefitCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/lwa-unemployment-benefit/LwaUnemploymentBenefitCalculator'
    ).then((mod) => ({
      default: mod.LwaUnemploymentBenefitCalculator,
    })),
  ),
  HealsHeroesUnemploymentBenefitCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/heals-heroes-unemployment-benefit/HealsHeroesUnemploymentBenefitCalculator'
    ).then((mod) => ({
      default: mod.HealsHeroesUnemploymentBenefitCalculator,
    })),
  ),
  AustraliaFederalBudgetTaxCutsCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/australia-federal-budget-tax-cuts/AustraliaFederalBudgetTaxCutsCalculator'
    ).then((mod) => ({
      default: mod.AustraliaFederalBudgetTaxCutsCalculator,
    })),
  ),
  CashActStimulusCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/cash-act-stimulus/CashActStimulusCalculator'
    ).then((mod) => ({
      default: mod.CashActStimulusCalculator,
    })),
  ),
  SecondStimulus900BillionCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/second-stimulus-900-billion/SecondStimulus900BillionCalculator'
    ).then((mod) => ({
      default: mod.SecondStimulus900BillionCalculator,
    })),
  ),
  AmericanRescuePlanStimulusCalculator: lazyTool(() =>
    import(
      '@/tools/calculators/american-rescue-plan-stimulus/AmericanRescuePlanStimulusCalculator'
    ).then((mod) => ({
      default: mod.AmericanRescuePlanStimulusCalculator,
    })),
  ),
};

export function getToolComponent(key: string): LazyExoticComponent<ToolComponent> | null {
  if (!isRegisteredComponentKey(key)) return null;
  return calculators[key] ?? null;
}
