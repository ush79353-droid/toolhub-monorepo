import {
  AI_USAGE_OPTIONS,
  DIMENSION_LABELS,
  DIMENSION_WEIGHTS,
  DISCLAIMER,
  INDUSTRY_MODIFIERS,
  INVERSE_EXPOSURE_DIMENSIONS,
  MODEL_NOTE,
  RESPONSIBILITIES,
  WORK_CHARACTERISTIC_OPTIONS,
  getResponsibility,
  type AiJobRiskInput,
  type AiJobRiskResult,
  type DimensionAssessment,
  type DimensionId,
  type DimensionScores,
  type ExposureBand,
  type ResponsibilityId,
  type TaskAssessment,
} from './types';

export { RESPONSIBILITIES };

export function clampScore(n: number): number {
  if (!Number.isFinite(n)) return 0;
  return Math.max(0, Math.min(100, Math.round(n)));
}

export function classifyExposure(score: number): {
  band: ExposureBand;
  bandLabel: string;
} {
  const s = clampScore(score);
  if (s <= 20) return { band: 'very-low', bandLabel: 'Very Low' };
  if (s <= 40) return { band: 'low', bandLabel: 'Low' };
  if (s <= 60) return { band: 'moderate', bandLabel: 'Moderate' };
  if (s <= 80) return { band: 'high', bandLabel: 'High' };
  return { band: 'very-high', bandLabel: 'Very High' };
}

function emptyDimensions(): DimensionScores {
  return {
    routine: 0,
    digital: 0,
    analytical: 0,
    creative: 0,
    human: 0,
    physical: 0,
    decision: 0,
  };
}

export function averageDimensions(
  ids: readonly ResponsibilityId[]
): DimensionScores {
  const dims = emptyDimensions();
  if (ids.length === 0) return dims;
  const keys = Object.keys(dims) as DimensionId[];
  for (const id of ids) {
    const def = getResponsibility(id);
    for (const key of keys) {
      dims[key] += def.dimensions[key];
    }
  }
  for (const key of keys) {
    dims[key] = dims[key] / ids.length;
  }
  return dims;
}

/** Weighted exposure from dimension profile (inverse dims flip). */
export function scoreFromDimensions(dims: DimensionScores): number {
  let total = 0;
  for (const key of Object.keys(DIMENSION_WEIGHTS) as DimensionId[]) {
    const raw = dims[key];
    const contribution = INVERSE_EXPOSURE_DIMENSIONS.includes(key)
      ? 100 - raw
      : raw;
    total += contribution * DIMENSION_WEIGHTS[key];
  }
  return total;
}

export function responsibilityAverageExposure(
  ids: readonly ResponsibilityId[]
): number {
  if (ids.length === 0) return 0;
  const sum = ids.reduce((acc, id) => acc + getResponsibility(id).exposure, 0);
  return sum / ids.length;
}

/**
 * Overall score = 0.65 × task-exposure average + 0.35 × dimension blend,
 * then + work/industry/AI modifiers, clamped 0–100.
 */
export function calculateOverallScore(input: AiJobRiskInput): number {
  const ids = uniqueResponsibilities(input.responsibilities);
  const taskAvg = responsibilityAverageExposure(ids);
  const dims = averageDimensions(ids);
  const dimScore = scoreFromDimensions(dims);
  let score = taskAvg * 0.65 + dimScore * 0.35;

  const work = WORK_CHARACTERISTIC_OPTIONS.find(
    (o) => o.id === input.workCharacteristic
  );
  if (work) score += work.modifier;

  const industryMod =
    INDUSTRY_MODIFIERS[input.industry.trim()] ?? INDUSTRY_MODIFIERS.Other ?? 0;
  score += industryMod;

  const usage = AI_USAGE_OPTIONS.find((o) => o.id === input.aiUsage);
  if (usage) score += usage.modifier;

  return clampScore(score);
}

export function uniqueResponsibilities(
  ids: readonly ResponsibilityId[]
): ResponsibilityId[] {
  const seen = new Set<ResponsibilityId>();
  const out: ResponsibilityId[] = [];
  for (const id of ids) {
    if (seen.has(id)) continue;
    seen.add(id);
    out.push(id);
  }
  return out;
}

function buildTasks(ids: readonly ResponsibilityId[]): TaskAssessment[] {
  return ids.map((id) => {
    const def = getResponsibility(id);
    const { band, bandLabel } = classifyExposure(def.exposure);
    return {
      id: def.id,
      label: def.label,
      exposure: def.exposure,
      band,
      bandLabel,
      explanation: def.explanation,
      aiApplication: def.aiApplication,
      humanSkills: def.humanSkills,
    };
  });
}

function buildDimensions(dims: DimensionScores): DimensionAssessment[] {
  return (Object.keys(DIMENSION_LABELS) as DimensionId[]).map((id) => {
    const score = clampScore(dims[id]);
    const inverse = INVERSE_EXPOSURE_DIMENSIONS.includes(id);
    return {
      id,
      label: DIMENSION_LABELS[id],
      score,
      note: inverse
        ? 'Higher values here tend to reduce overall automation exposure.'
        : 'Higher values here tend to increase overall automation exposure.',
    };
  });
}

function buildInterpretation(
  score: number,
  bandLabel: string,
  tasks: TaskAssessment[]
): string {
  const high = tasks.filter((t) => t.exposure >= 65).map((t) => t.label);
  const low = tasks.filter((t) => t.exposure <= 40).map((t) => t.label);
  const parts = [
    `AI Exposure Score: ${score}/100 (${bandLabel}).`,
    'This is an indicative calculator band for selected responsibilities—not a forecast of unemployment.',
  ];
  if (high.length) {
    parts.push(
      `Higher exposure among: ${high.join(', ')}.`
    );
  }
  if (low.length) {
    parts.push(
      `More human-anchored among: ${low.join(', ')}.`
    );
  }
  return parts.join(' ');
}

function buildExplanation(
  input: AiJobRiskInput,
  score: number,
  tasks: TaskAssessment[]
): string {
  const high = tasks.filter((t) => t.exposure >= 65);
  const mid = tasks.filter((t) => t.exposure > 40 && t.exposure < 65);
  const low = tasks.filter((t) => t.exposure <= 40);
  const work =
    WORK_CHARACTERISTIC_OPTIONS.find((o) => o.id === input.workCharacteristic)
      ?.label ?? 'your described work style';

  const chunks: string[] = [
    `For ${input.occupation.trim() || 'your role'} in ${input.industry.trim() || 'your industry'}, selected responsibilities indicate a ${classifyExposure(score).bandLabel.toLowerCase()} level of potential AI task exposure (${score}/100).`,
    `Work described as “${work.toLowerCase()}” is reflected in the score.`,
  ];

  if (high.length) {
    chunks.push(
      `Responsibilities with higher automation exposure include ${high.map((t) => t.label).join(', ')}, especially where workflows are repetitive or digitally structured.`
    );
  }
  if (mid.length) {
    chunks.push(
      `AI is more likely to assist than fully own: ${mid.map((t) => t.label).join(', ')}.`
    );
  }
  if (low.length) {
    chunks.push(
      `Human interaction, judgment, or physical context remain central for ${low.map((t) => t.label).join(', ')}.`
    );
  }

  const usage = AI_USAGE_OPTIONS.find((o) => o.id === input.aiUsage);
  if (usage) {
    chunks.push(
      `Current AI usage (“${usage.label.toLowerCase()}”) provides context for adaptation—not a prediction of job loss.`
    );
  }

  return chunks.join(' ');
}

function buildRecommendations(
  input: AiJobRiskInput,
  score: number,
  tasks: TaskAssessment[]
): string[] {
  const recs: string[] = [];
  const { band } = classifyExposure(score);

  if (band === 'high' || band === 'very-high') {
    recs.push(
      'Prioritize AI literacy: practice prompting, reviewing, and validating AI outputs in your workflows.'
    );
    recs.push(
      'Shift toward exception handling, quality control, and stakeholder communication around automated steps.'
    );
  } else if (band === 'moderate') {
    recs.push(
      'Pilot AI on one repetitive workflow while keeping human review as the default.'
    );
  } else {
    recs.push(
      'Stay curious about AI tools that save time on documentation or research without replacing core judgment.'
    );
  }

  if (tasks.some((t) => t.id === 'programming' || t.id === 'data-entry')) {
    recs.push(
      'Learn AI-assisted development or data tooling, and strengthen system design / data-quality skills.'
    );
  }
  if (tasks.some((t) => t.id === 'writing' || t.id === 'creative-work')) {
    recs.push(
      'Develop editorial taste and brand voice skills that guide and correct generative drafts.'
    );
  }
  if (
    tasks.some(
      (t) =>
        t.id === 'managing-people' ||
        t.id === 'teaching' ||
        t.id === 'healthcare' ||
        t.id === 'customer-communication'
    )
  ) {
    recs.push(
      'Double down on empathy, coaching, and complex interpersonal skills that tools amplify rather than replace.'
    );
  }
  if (tasks.some((t) => t.id === 'physical-manual' || t.id === 'equipment')) {
    recs.push(
      'Combine hands-on craft with digital monitoring and safety/analytics tools.'
    );
  }

  recs.push(
    'Build domain-specific expertise and critical thinking so you can challenge incorrect AI suggestions.'
  );
  recs.push(
    'Practice verifying AI-generated work—accuracy, bias, and compliance remain human responsibilities.'
  );

  if (input.aiUsage === 'not-used' || input.aiUsage === 'not-sure') {
    recs.push(
      'Start with low-stakes AI experiments (summaries, outlines) to build comfort before production use.'
    );
  }

  // Deduplicate while preserving order.
  return [...new Set(recs)].slice(0, 8);
}

export function calculateAiJobRisk(input: AiJobRiskInput): AiJobRiskResult {
  const ids = uniqueResponsibilities(input.responsibilities);
  if (ids.length === 0) {
    throw new Error('At least one responsibility required');
  }

  const overallScore = calculateOverallScore(input);
  const { band, bandLabel } = classifyExposure(overallScore);
  const dims = averageDimensions(ids);
  const tasks = buildTasks(ids);
  const dimensions = buildDimensions(dims);

  const highExposureTasks = tasks
    .filter((t) => t.exposure >= 65)
    .map((t) => t.label);
  const assistTasks = tasks
    .filter((t) => t.exposure > 40 && t.exposure < 65)
    .map((t) => t.label);
  const humanSkillHighlights = [
    ...new Set(
      tasks
        .filter((t) => t.exposure <= 45)
        .map((t) => t.humanSkills)
    ),
  ].slice(0, 5);

  return {
    occupation: input.occupation.trim(),
    industry: input.industry.trim(),
    overallScore,
    band,
    bandLabel,
    interpretation: buildInterpretation(overallScore, bandLabel, tasks),
    explanation: buildExplanation(input, overallScore, tasks),
    dimensions,
    tasks,
    highExposureTasks,
    assistTasks,
    humanSkillHighlights,
    recommendations: buildRecommendations(input, overallScore, tasks),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: AiJobRiskResult,
  pageUrl: string
): string {
  return [
    'AI Job Risk Calculator',
    `Occupation: ${result.occupation}`,
    `Industry: ${result.industry}`,
    `AI Exposure Score: ${result.overallScore}/100 (${result.bandLabel})`,
    result.interpretation,
    'Task exposure:',
    ...result.tasks.map((t) => `- ${t.label}: ${t.exposure}/100 (${t.bandLabel})`),
    pageUrl,
  ].join('\n');
}
