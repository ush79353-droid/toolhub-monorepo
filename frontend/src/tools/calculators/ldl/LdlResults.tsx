import type { LdlResult } from './types';

interface Props {
  result: LdlResult | null;
}

export function LdlResults({ result }: Props) {
  if (!result) {
    return (
      <p className="text-xs text-muted-foreground">
        Enter total cholesterol, HDL, and triglycerides to estimate LDL.
      </p>
    );
  }

  return (
    <div className="space-y-2">
      <p className="text-xs text-muted-foreground">{result.methodLabel}</p>
      {result.novelFactor !== null ? (
        <p className="text-xs text-muted-foreground">
          Novel factor (TG:VLDL-C ratio): {result.novelFactor}
        </p>
      ) : null}
      <p className="text-xs leading-relaxed text-muted-foreground">
        {result.formulaCitation}
      </p>
      {result.teachingNote ? (
        <p className="text-xs text-muted-foreground">{result.teachingNote}</p>
      ) : null}
      {result.warnings.map((w) => (
        <p
          key={w}
          className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900"
        >
          {w}
        </p>
      ))}
      <p className="text-xs leading-relaxed text-muted-foreground">
        {result.disclaimer} Assumes a fasting lipid panel unless your lab
        states otherwise.
      </p>
    </div>
  );
}