'use client';

interface ManHoursResultsProps {
  hasResult: boolean;
  incomplete: boolean;
  invalid: boolean;
}

export function ManHoursResults({
  hasResult,
  incomplete,
  invalid,
}: ManHoursResultsProps) {
  if (invalid) {
    return (
      <p className="text-sm text-rose-600" role="alert">
        Fix the highlighted fields to see man-hours and cost.
      </p>
    );
  }

  if (!hasResult) {
    return (
      <p className="text-sm text-muted-foreground">
        {incomplete
          ? 'Enter people, hours per person, and hourly pay to calculate.'
          : 'Enter valid inputs to calculate man-hours and cost.'}
      </p>
    );
  }

  return null;
}