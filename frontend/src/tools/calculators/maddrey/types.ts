export type BilirubinUnit = 'mg/dL' | 'umol/L';

export interface MaddreyInput {
  patientPtSec: string;
  controlPtSec: string;
  bilirubin: string;
  bilirubinUnit: BilirubinUnit;
}

export interface MaddreyResult {
  mdf: number;
  formattedMdf: string;
  aboveThreshold: boolean;
  interpretation: string;
  disclaimer: string;
}

export type MaddreyFieldErrors = {
  form?: string;
  patientPtSec?: string;
  controlPtSec?: string;
  bilirubin?: string;
};

export function createDefaultInput(): MaddreyInput {
  return {
    patientPtSec: '',
    controlPtSec: '12',
    bilirubin: '',
    bilirubinUnit: 'mg/dL',
  };
}

export function createEmptyInput(): MaddreyInput {
  return {
    patientPtSec: '',
    controlPtSec: '',
    bilirubin: '',
    bilirubinUnit: 'mg/dL',
  };
}

export function inputsEqual(a: MaddreyInput, b: MaddreyInput): boolean {
  return (
    a.patientPtSec === b.patientPtSec &&
    a.controlPtSec === b.controlPtSec &&
    a.bilirubin === b.bilirubin &&
    a.bilirubinUnit === b.bilirubinUnit
  );
}
