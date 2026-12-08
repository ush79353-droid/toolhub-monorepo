import type { TurbineType, WindTurbineResult } from './types';

const DISCLAIMER =
  'Idealized wind-power model (½ρAv³) with Omni loss stack. Real turbines need site wind distributions and manufacturer curves.';

function round4(n: number): number {
  return Math.round(n * 10000) / 10000;
}

function pctToFrac(pct: number): number {
  return pct / 100;
}

export function calculateWindTurbine(nums: {
  turbineType: TurbineType;
  bladeLengthM: number;
  vawtDiameterM: number;
  vawtHeightM: number;
  windSpeedMs: number;
  turbineEfficiencyPct: number;
  wakeLossesPct: number;
  mechanicalLossesPct: number;
  electricalTurbineLossesPct: number;
  electricalTransmissionLossesPct: number;
  timeOutOfOrderPct: number;
  tipSpeedRatio: number;
  pricePerKwhPkr: number | null;
  airDensity: number;
}): WindTurbineResult {
  const areaHawt = nums.bladeLengthM ** 2 * Math.PI;
  const areaVawt = nums.vawtDiameterM * nums.vawtHeightM;
  const isVawt = nums.turbineType === 'vawt';
  const sweepAreaM2 = isVawt ? areaVawt : areaHawt;

  const kineticPowerW =
    0.5 *
    nums.airDensity *
    nums.windSpeedMs ** 3 *
    sweepAreaM2;
  const kineticPowerKw = kineticPowerW / 1000;

  const turbineEff = pctToFrac(nums.turbineEfficiencyPct);
  const wake = pctToFrac(nums.wakeLossesPct);
  const mech = pctToFrac(nums.mechanicalLossesPct);
  const elecT = pctToFrac(nums.electricalTurbineLossesPct);
  const elecX = pctToFrac(nums.electricalTransmissionLossesPct);
  const outage = pctToFrac(nums.timeOutOfOrderPct);

  const realEfficiency =
    (1 - elecT) *
    (1 - elecX) *
    (1 - mech) *
    (1 - outage) *
    (1 - wake) *
    turbineEff;

  const powerBeforeLossesKw = turbineEff * kineticPowerKw * (1 - wake);
  const powerWithLossesKw = realEfficiency * kineticPowerKw;

  const rpm = isVawt
    ? (60 * nums.windSpeedMs * nums.tipSpeedRatio) /
      (Math.PI * nums.vawtDiameterM)
    : (60 * nums.windSpeedMs * nums.tipSpeedRatio) /
      (Math.PI * 2 * nums.bladeLengthM);

  const torqueNm =
    rpm > 0 ? (powerWithLossesKw * 1000) / rpm * (30 / Math.PI) : 0;

  const revenuePkrPerHour =
    nums.pricePerKwhPkr != null
      ? nums.pricePerKwhPkr * powerWithLossesKw
      : null;

  return {
    sweepAreaM2: round4(sweepAreaM2),
    availableWindPowerKw: round4(kineticPowerKw),
    powerBeforeLossesKw: round4(powerBeforeLossesKw),
    realEfficiencyPct: round4(realEfficiency * 100),
    powerWithLossesKw: round4(powerWithLossesKw),
    rpm: round4(rpm),
    torqueNm: round4(torqueNm),
    revenuePkrPerHour:
      revenuePkrPerHour == null ? null : round4(revenuePkrPerHour),
    interpretation: `~${round4(powerWithLossesKw)} kW with losses (real efficiency ~${round4(realEfficiency * 100)}%).`,
    disclaimer: DISCLAIMER,
  };
}
