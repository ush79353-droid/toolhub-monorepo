/**
 * AI Job Risk Calculator — indicative task-level AI exposure assessment.
 * Scores are educational heuristics, not unemployment probabilities.
 */

export type WorkCharacteristic =
  | 'repetitive'
  | 'analytical'
  | 'creative'
  | 'interpersonal'
  | 'physical'
  | 'combination';

export type AiUsage =
  | 'not-used'
  | 'occasional'
  | 'regular'
  | 'extensive'
  | 'not-sure';

export type ResponsibilityId =
  | 'data-entry'
  | 'administrative'
  | 'writing'
  | 'research'
  | 'customer-communication'
  | 'decision-making'
  | 'creative-work'
  | 'problem-solving'
  | 'programming'
  | 'physical-manual'
  | 'managing-people'
  | 'teaching'
  | 'financial-analysis'
  | 'sales'
  | 'healthcare'
  | 'equipment'
  | 'other';

export type DimensionId =
  | 'routine'
  | 'digital'
  | 'analytical'
  | 'creative'
  | 'human'
  | 'physical'
  | 'decision';

export type ExposureBand =
  | 'very-low'
  | 'low'
  | 'moderate'
  | 'high'
  | 'very-high';

/** Dimension profile 0–100: higher = more AI-exposed for that axis. */
export type DimensionScores = Record<DimensionId, number>;

export interface ResponsibilityDefinition {
  id: ResponsibilityId;
  label: string;
  /** Base task AI-exposure 0–100. */
  exposure: number;
  dimensions: DimensionScores;
  explanation: string;
  aiApplication: string;
  humanSkills: string;
}

export const OCCUPATION_SUGGESTIONS: readonly string[] = [
  'Software Developer',
  'Accountant',
  'Teacher',
  'Graphic Designer',
  'Customer Service Representative',
  'Data Analyst',
  'Marketing Specialist',
  'Administrative Assistant',
  'Healthcare Professional',
  'Engineer',
  'Lawyer',
  'Financial Analyst',
  'Writer',
  'Sales Representative',
];

export const INDUSTRIES: readonly string[] = [
  'Technology',
  'Healthcare',
  'Education',
  'Finance',
  'Manufacturing',
  'Retail',
  'Construction',
  'Transportation',
  'Marketing',
  'Media',
  'Legal Services',
  'Hospitality',
  'Government',
  'Professional Services',
  'Other',
];

export const WORK_CHARACTERISTIC_OPTIONS: readonly {
  id: WorkCharacteristic;
  label: string;
  /** Additive modifier applied after responsibility average (−20…+20). */
  modifier: number;
}[] = [
  {
    id: 'repetitive',
    label: 'Mostly repetitive or routine',
    modifier: 12,
  },
  { id: 'analytical', label: 'Mostly analytical', modifier: 6 },
  { id: 'creative', label: 'Mostly creative', modifier: -8 },
  {
    id: 'interpersonal',
    label: 'Mostly interpersonal',
    modifier: -10,
  },
  { id: 'physical', label: 'Mostly physical', modifier: -12 },
  {
    id: 'combination',
    label: 'A combination of different responsibilities',
    modifier: 0,
  },
];

export const AI_USAGE_OPTIONS: readonly {
  id: AiUsage;
  label: string;
  /** Small contextual modifier — not a job-loss predictor. */
  modifier: number;
}[] = [
  { id: 'not-used', label: 'Not used at all', modifier: 4 },
  { id: 'occasional', label: 'Used occasionally', modifier: 1 },
  { id: 'regular', label: 'Used regularly', modifier: -2 },
  { id: 'extensive', label: 'Used extensively', modifier: -4 },
  { id: 'not-sure', label: 'Not sure', modifier: 2 },
];

/** Industry adoption context (−8…+8). */
export const INDUSTRY_MODIFIERS: Readonly<Record<string, number>> = {
  Technology: 6,
  Finance: 5,
  Media: 4,
  Marketing: 4,
  'Professional Services': 3,
  Retail: 2,
  'Legal Services': 2,
  Manufacturing: 1,
  Transportation: 1,
  Hospitality: 0,
  Government: -1,
  Education: -3,
  Healthcare: -4,
  Construction: -5,
  Other: 0,
};

export const RESPONSIBILITIES: readonly ResponsibilityDefinition[] = [
  {
    id: 'data-entry',
    label: 'Data entry',
    exposure: 90,
    dimensions: {
      routine: 95,
      digital: 92,
      analytical: 15,
      creative: 5,
      human: 8,
      physical: 5,
      decision: 10,
    },
    explanation:
      'Highly structured, repetitive digital input is among the most automatable workflows.',
    aiApplication:
      'Form filling, OCR extraction, spreadsheet population, and validation bots.',
    humanSkills:
      'Exception handling, data quality judgment, and process oversight.',
  },
  {
    id: 'administrative',
    label: 'Administrative work',
    exposure: 78,
    dimensions: {
      routine: 85,
      digital: 80,
      analytical: 25,
      creative: 15,
      human: 30,
      physical: 10,
      decision: 25,
    },
    explanation:
      'Standardized scheduling, filing, and document routing are strong AI/RPA candidates.',
    aiApplication:
      'Calendar agents, email drafting, document templates, and workflow automation.',
    humanSkills:
      'Prioritization, stakeholder coordination, and handling edge cases.',
  },
  {
    id: 'writing',
    label: 'Writing and documentation',
    exposure: 68,
    dimensions: {
      routine: 45,
      digital: 75,
      analytical: 40,
      creative: 55,
      human: 25,
      physical: 5,
      decision: 35,
    },
    explanation:
      'Drafting and formatting are AI-assisted; original voice and accuracy still need humans.',
    aiApplication:
      'First drafts, summaries, style cleanup, and documentation scaffolding.',
    humanSkills:
      'Editorial judgment, domain accuracy, and audience-aware storytelling.',
  },
  {
    id: 'research',
    label: 'Research and analysis',
    exposure: 62,
    dimensions: {
      routine: 35,
      digital: 70,
      analytical: 80,
      creative: 40,
      human: 20,
      physical: 5,
      decision: 55,
    },
    explanation:
      'Information gathering and pattern spotting scale with AI; interpretation remains human-led.',
    aiApplication:
      'Literature search, data summarization, and structured comparison tables.',
    humanSkills:
      'Hypothesis design, source critique, and contextual interpretation.',
  },
  {
    id: 'customer-communication',
    label: 'Customer communication',
    exposure: 58,
    dimensions: {
      routine: 50,
      digital: 55,
      analytical: 25,
      creative: 30,
      human: 75,
      physical: 10,
      decision: 40,
    },
    explanation:
      'Routine inquiries automate easily; nuanced conversations need people.',
    aiApplication:
      'Chatbots for FAQs, suggested replies, and call summarization.',
    humanSkills:
      'Empathy, de-escalation, and relationship recovery.',
  },
  {
    id: 'decision-making',
    label: 'Decision-making',
    exposure: 35,
    dimensions: {
      routine: 15,
      digital: 40,
      analytical: 55,
      creative: 35,
      human: 50,
      physical: 5,
      decision: 90,
    },
    explanation:
      'High-stakes or ambiguous decisions keep accountability with humans.',
    aiApplication:
      'Decision support dashboards, scenario simulation, and risk flags.',
    humanSkills:
      'Accountability, ethics, and trade-off judgment under uncertainty.',
  },
  {
    id: 'creative-work',
    label: 'Creative work',
    exposure: 42,
    dimensions: {
      routine: 15,
      digital: 50,
      analytical: 25,
      creative: 90,
      human: 35,
      physical: 10,
      decision: 45,
    },
    explanation:
      'AI can draft concepts; originality, brand fit, and taste stay human strengths.',
    aiApplication:
      'Mood boards, variations, brainstorming prompts, and asset generation.',
    humanSkills:
      'Creative direction, cultural context, and final aesthetic judgment.',
  },
  {
    id: 'problem-solving',
    label: 'Problem-solving',
    exposure: 40,
    dimensions: {
      routine: 20,
      digital: 45,
      analytical: 70,
      creative: 55,
      human: 40,
      physical: 15,
      decision: 65,
    },
    explanation:
      'Novel problems resist full automation; AI helps explore options faster.',
    aiApplication:
      'Root-cause suggestions, troubleshooting checklists, and option ranking.',
    humanSkills:
      'Systems thinking, improvisation, and cross-domain synthesis.',
  },
  {
    id: 'programming',
    label: 'Programming',
    exposure: 55,
    dimensions: {
      routine: 40,
      digital: 95,
      analytical: 75,
      creative: 50,
      human: 20,
      physical: 5,
      decision: 55,
    },
    explanation:
      'Boilerplate and tests are AI-boosted; architecture and ownership remain human.',
    aiApplication:
      'Code completion, test generation, refactoring hints, and docs.',
    humanSkills:
      'System design, security judgment, and production accountability.',
  },
  {
    id: 'physical-manual',
    label: 'Physical/manual work',
    exposure: 28,
    dimensions: {
      routine: 40,
      digital: 15,
      analytical: 20,
      creative: 15,
      human: 25,
      physical: 95,
      decision: 30,
    },
    explanation:
      'Unstructured physical environments are harder for AI alone; robotics still evolves.',
    aiApplication:
      'Scheduling, safety monitoring, and assisted diagnostics.',
    humanSkills:
      'Dexterity, situational awareness, and on-site improvisation.',
  },
  {
    id: 'managing-people',
    label: 'Managing people',
    exposure: 30,
    dimensions: {
      routine: 20,
      digital: 35,
      analytical: 40,
      creative: 30,
      human: 90,
      physical: 10,
      decision: 75,
    },
    explanation:
      'Leadership, coaching, and conflict resolution rely on human trust.',
    aiApplication:
      'Meeting notes, performance analytics, and scheduling support.',
    humanSkills:
      'Motivation, fairness, and interpersonal trust-building.',
  },
  {
    id: 'teaching',
    label: 'Teaching and training',
    exposure: 38,
    dimensions: {
      routine: 25,
      digital: 40,
      analytical: 35,
      creative: 45,
      human: 85,
      physical: 20,
      decision: 50,
    },
    explanation:
      'Content delivery scales with AI; mentoring and adaptation stay personal.',
    aiApplication:
      'Lesson drafts, personalized practice, and progress analytics.',
    humanSkills:
      'Pedagogy, motivation, and responsive feedback.',
  },
  {
    id: 'financial-analysis',
    label: 'Financial analysis',
    exposure: 60,
    dimensions: {
      routine: 40,
      digital: 80,
      analytical: 85,
      creative: 25,
      human: 25,
      physical: 5,
      decision: 60,
    },
    explanation:
      'Structured modeling and reporting automate well; fiduciary judgment does not.',
    aiApplication:
      'Forecast models, anomaly detection, and report generation.',
    humanSkills:
      'Assumption challenge, ethics, and stakeholder communication.',
  },
  {
    id: 'sales',
    label: 'Sales and negotiation',
    exposure: 45,
    dimensions: {
      routine: 30,
      digital: 45,
      analytical: 40,
      creative: 40,
      human: 85,
      physical: 15,
      decision: 55,
    },
    explanation:
      'Lead scoring and outreach draft well; closing still needs relationship skill.',
    aiApplication:
      'CRM automation, talk tracks, and opportunity scoring.',
    humanSkills:
      'Negotiation, trust, and reading buyer context.',
  },
  {
    id: 'healthcare',
    label: 'Healthcare and patient interaction',
    exposure: 32,
    dimensions: {
      routine: 25,
      digital: 40,
      analytical: 45,
      creative: 20,
      human: 90,
      physical: 55,
      decision: 80,
    },
    explanation:
      'Care, empathy, and clinical accountability remain predominantly human.',
    aiApplication:
      'Documentation, triage suggestions, and imaging decision support.',
    humanSkills:
      'Bedside manner, clinical judgment, and ethical duty of care.',
  },
  {
    id: 'equipment',
    label: 'Equipment operation',
    exposure: 40,
    dimensions: {
      routine: 45,
      digital: 35,
      analytical: 35,
      creative: 15,
      human: 20,
      physical: 80,
      decision: 45,
    },
    explanation:
      'Some operations automate; safety-critical and variable sites need operators.',
    aiApplication:
      'Predictive maintenance, guidance overlays, and monitoring alerts.',
    humanSkills:
      'Safety judgment, mechanical intuition, and emergency response.',
  },
  {
    id: 'other',
    label: 'Other',
    exposure: 50,
    dimensions: {
      routine: 50,
      digital: 50,
      analytical: 50,
      creative: 50,
      human: 50,
      physical: 40,
      decision: 50,
    },
    explanation:
      'Custom responsibilities use a balanced mid-range exposure until you refine details.',
    aiApplication:
      'General productivity assistants for drafting, search, and organization.',
    humanSkills:
      'Domain expertise and quality control of AI-assisted output.',
  },
];

export const DIMENSION_LABELS: Readonly<Record<DimensionId, string>> = {
  routine: 'Routine task exposure',
  digital: 'Digital task exposure',
  analytical: 'Analytical task exposure',
  creative: 'Creative task exposure',
  human: 'Human interaction',
  physical: 'Physical work requirements',
  decision: 'Decision-making and accountability',
};

/**
 * Overall score weights for dimension blend (must sum to 1).
 * Creative/human/physical/decision reduce exposure when high (inverted in calc).
 */
export const DIMENSION_WEIGHTS: Readonly<Record<DimensionId, number>> = {
  routine: 0.22,
  digital: 0.18,
  analytical: 0.12,
  creative: 0.1,
  human: 0.14,
  physical: 0.1,
  decision: 0.14,
};

/** Dimensions where a high score means LOWER automation exposure. */
export const INVERSE_EXPOSURE_DIMENSIONS: readonly DimensionId[] = [
  'creative',
  'human',
  'physical',
  'decision',
];

export const MODEL_NOTE =
  'Indicative Omega heuristic: overall score blends selected task exposures with work-style and industry context modifiers. It estimates relative AI task exposure—not the probability you will lose your job. No external occupational dataset is used.';

export const DISCLAIMER =
  'Educational assessment only. Not career, legal, or employment advice. AI adoption depends on cost, regulation, and organizational choices.';

export const GUIDANCE_NOTE =
  'Select your real responsibilities—job titles alone do not determine exposure. Results are transparent calculator bands, not unemployment forecasts.';

export interface AiJobRiskInput {
  occupation: string;
  industry: string;
  responsibilities: ResponsibilityId[];
  otherResponsibility: string;
  workCharacteristic: WorkCharacteristic | '';
  aiUsage: AiUsage | '';
}

export interface TaskAssessment {
  id: ResponsibilityId;
  label: string;
  exposure: number;
  band: ExposureBand;
  bandLabel: string;
  explanation: string;
  aiApplication: string;
  humanSkills: string;
}

export interface DimensionAssessment {
  id: DimensionId;
  label: string;
  score: number;
  /** Contribution direction for display. */
  note: string;
}

export interface AiJobRiskResult {
  occupation: string;
  industry: string;
  overallScore: number;
  band: ExposureBand;
  bandLabel: string;
  interpretation: string;
  explanation: string;
  dimensions: DimensionAssessment[];
  tasks: TaskAssessment[];
  highExposureTasks: string[];
  assistTasks: string[];
  humanSkillHighlights: string[];
  recommendations: string[];
  modelNote: string;
  disclaimer: string;
}

export type AiJobRiskFieldErrors = {
  form?: string;
  occupation?: string;
  industry?: string;
  responsibilities?: string;
  otherResponsibility?: string;
  workCharacteristic?: string;
  aiUsage?: string;
};

export function createEmptyInput(): AiJobRiskInput {
  return {
    occupation: 'Software Developer',
    industry: 'Technology',
    responsibilities: ['programming', 'problem-solving'],
    otherResponsibility: '',
    workCharacteristic: 'analytical',
    aiUsage: 'occasional',
  };
}

export function createBlankInput(): AiJobRiskInput {
  return {
    occupation: '',
    industry: '',
    responsibilities: [],
    otherResponsibility: '',
    workCharacteristic: '',
    aiUsage: '',
  };
}

export function getResponsibility(id: ResponsibilityId): ResponsibilityDefinition {
  const found = RESPONSIBILITIES.find((r) => r.id === id);
  if (!found) throw new Error(`Unknown responsibility: ${id}`);
  return found;
}
