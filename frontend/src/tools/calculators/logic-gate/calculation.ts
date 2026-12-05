/**
 * Logic gate Boolean engine — pure (no React / HTTP / Mongo).
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  type Bit,
  type GateType,
  type LogicGateResult,
  type TruthRow,
} from './types';

export function asBit(n: number): Bit {
  return n ? 1 : 0;
}

export function getGateInputCount(gate: GateType): 1 | 2 {
  return gate === 'NOT' || gate === 'BUFFER' ? 1 : 2;
}

export function calculateAnd(a: Bit, b: Bit): Bit {
  return asBit(a & b);
}
export function calculateOr(a: Bit, b: Bit): Bit {
  return asBit(a | b);
}
export function calculateNot(a: Bit): Bit {
  return asBit(a ^ 1);
}
export function calculateNand(a: Bit, b: Bit): Bit {
  return calculateNot(calculateAnd(a, b));
}
export function calculateNor(a: Bit, b: Bit): Bit {
  return calculateNot(calculateOr(a, b));
}
export function calculateXor(a: Bit, b: Bit): Bit {
  return asBit(a ^ b);
}
export function calculateXnor(a: Bit, b: Bit): Bit {
  return calculateNot(calculateXor(a, b));
}
export function calculateBuffer(a: Bit): Bit {
  return a;
}

export function calculateGateOutput(
  gate: GateType,
  a: Bit,
  b: Bit
): Bit {
  switch (gate) {
    case 'AND':
      return calculateAnd(a, b);
    case 'OR':
      return calculateOr(a, b);
    case 'NOT':
      return calculateNot(a);
    case 'NAND':
      return calculateNand(a, b);
    case 'NOR':
      return calculateNor(a, b);
    case 'XOR':
      return calculateXor(a, b);
    case 'XNOR':
      return calculateXnor(a, b);
    case 'BUFFER':
      return calculateBuffer(a);
  }
}

export function getBooleanExpression(gate: GateType): string {
  switch (gate) {
    case 'AND':
      return 'Y = A · B';
    case 'OR':
      return 'Y = A + B';
    case 'NOT':
      return 'Y = ¬A';
    case 'NAND':
      return 'Y = ¬(A · B)';
    case 'NOR':
      return 'Y = ¬(A + B)';
    case 'XOR':
      return 'Y = A ⊕ B';
    case 'XNOR':
      return 'Y = ¬(A ⊕ B)';
    case 'BUFFER':
      return 'Y = A';
  }
}

export function generateTruthTable(gate: GateType): TruthRow[] {
  const count = getGateInputCount(gate);
  if (count === 1) {
    return ([0, 1] as Bit[]).map((a) => ({
      a,
      b: null,
      y: calculateGateOutput(gate, a, 0),
    }));
  }
  const rows: TruthRow[] = [];
  for (const a of [0, 1] as Bit[]) {
    for (const b of [0, 1] as Bit[]) {
      rows.push({ a, b, y: calculateGateOutput(gate, a, b) });
    }
  }
  return rows;
}

export function convertLogicGate(
  gate: GateType,
  a: Bit,
  b: Bit
): LogicGateResult {
  const inputCount = getGateInputCount(gate);
  const bUsed = inputCount === 2 ? b : null;
  const y = calculateGateOutput(gate, a, b);
  const expression = getBooleanExpression(gate);
  const truthTable = generateTruthTable(gate);

  return {
    gate,
    a,
    b: bUsed,
    y,
    expression,
    inputCount,
    truthTable,
    summaryText: [
      'Logic Gate Calculator',
      `Gate: ${gate}`,
      `A = ${a}`,
      inputCount === 2 ? `B = ${b}` : '',
      expression,
      `Y = ${y}`,
    ]
      .filter(Boolean)
      .join('\n'),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: LogicGateResult,
  pageUrl: string
): string {
  return [result.summaryText, pageUrl].join('\n');
}
