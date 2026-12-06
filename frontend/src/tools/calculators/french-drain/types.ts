export type FabricMode = 'none' | 'entire' | 'around_pipe' | 'top';
export type PipeSchedule = 'sch40' | 'sdr35';

export interface FrenchDrainInput {
  withPerforatedPipe: boolean;
  fabric: FabricMode;
  trenchWidthCm: string;
  trenchDepthCm: string;
  trenchLengthM: string;
  pipeSchedule: PipeSchedule;
  /** Outside diameter override (cm); blank uses schedule 4″ table. */
  outsideDiameterCm: string;
  standardPipeLengthM: string;
  gravelWastePercent: string;
  fabricOverlapCm: string;
}

export interface FrenchDrainResult {
  trenchVolumeM3: number;
  gravelVolumeM3: number;
  pipeLengthM: number;
  pipesNeeded: number | null;
  fabricAreaM2: number;
  outsideDiameterCm: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type FrenchDrainFieldErrors = Partial<
  Record<keyof FrenchDrainInput | 'form', string>
>;

/** Schedule 40 PVC 4″ OD (Omni table) = 11.43 cm. */
export const SCH40_4IN_OD_CM = 11.43;
/** SDR35 PVC 4″ OD (Omni table) = 10.706 cm. */
export const SDR35_4IN_OD_CM = 10.706;

export function defaultOdCm(schedule: PipeSchedule): number {
  return schedule === 'sch40' ? SCH40_4IN_OD_CM : SDR35_4IN_OD_CM;
}

export function createDefaultInput(): FrenchDrainInput {
  return {
    withPerforatedPipe: true,
    fabric: 'none',
    trenchWidthCm: '25.4',
    trenchDepthCm: '30.48',
    trenchLengthM: '6.096',
    pipeSchedule: 'sch40',
    outsideDiameterCm: String(SCH40_4IN_OD_CM),
    standardPipeLengthM: '3',
    gravelWastePercent: '5',
    fabricOverlapCm: '30',
  };
}

export function createEmptyInput(): FrenchDrainInput {
  return {
    withPerforatedPipe: true,
    fabric: 'none',
    trenchWidthCm: '',
    trenchDepthCm: '',
    trenchLengthM: '',
    pipeSchedule: 'sch40',
    outsideDiameterCm: String(SCH40_4IN_OD_CM),
    standardPipeLengthM: '3',
    gravelWastePercent: '5',
    fabricOverlapCm: '30',
  };
}

export function inputsEqual(a: FrenchDrainInput, b: FrenchDrainInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
