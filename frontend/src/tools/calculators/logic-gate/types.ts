/**
 * Logic Gate Calculator — AND/OR/NOT/NAND/NOR/XOR/XNOR/BUFFER.
 */

export const MODEL_NOTE =
  'Outputs are computed from Boolean operations on binary inputs (0/1). Single-input gates (NOT, BUFFER) ignore B. Truth tables list every input combination for the selected gate.';

export const DISCLAIMER =
  'Ideal digital logic model (no propagation delay, voltage levels, or noise margins). Educational Boolean algebra only.';

export const GUIDANCE_NOTE =
  'Select a gate, set A (and B when needed) to 0 or 1. Output, expression, diagram, and truth table update instantly. Default: AND · A=0 · B=0.';

export type GateType =
  | 'AND'
  | 'OR'
  | 'NOT'
  | 'NAND'
  | 'NOR'
  | 'XOR'
  | 'XNOR'
  | 'BUFFER';

export type Bit = 0 | 1;

export const GATE_OPTIONS: readonly { value: GateType; label: string }[] = [
  { value: 'AND', label: 'AND' },
  { value: 'OR', label: 'OR' },
  { value: 'NOT', label: 'NOT' },
  { value: 'NAND', label: 'NAND' },
  { value: 'NOR', label: 'NOR' },
  { value: 'XOR', label: 'XOR' },
  { value: 'XNOR', label: 'XNOR' },
  { value: 'BUFFER', label: 'BUFFER' },
];

export interface TruthRow {
  a: Bit;
  b: Bit | null;
  y: Bit;
}

export interface LogicGateInput {
  gate: GateType;
  a: Bit;
  b: Bit;
}

export interface LogicGateResult {
  gate: GateType;
  a: Bit;
  b: Bit | null;
  y: Bit;
  expression: string;
  inputCount: 1 | 2;
  truthTable: TruthRow[];
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type LgFieldErrors = {
  form?: string;
};

export function createEmptyInput(): LogicGateInput {
  return { gate: 'AND', a: 0, b: 0 };
}

export function createBlankInput(): LogicGateInput {
  return createEmptyInput();
}
