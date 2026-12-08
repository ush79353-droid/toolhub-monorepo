export interface AiModelFactors {
  id: string;
  name: string;
  /** Omni water consumption per prompt (mL). */
  waterMlPerPrompt: number;
  /** Omni energy consumption per prompt (Wh). */
  energyWhPerPrompt: number;
  note: string;
}

/** Omni ecology/ai-water-footprint models dataset. */
export const AI_MODELS: readonly AiModelFactors[] = [
  {
    id: 'chatgpt',
    name: 'ChatGPT (OpenAI)',
    waterMlPerPrompt: 37.81,
    energyWhPerPrompt: 10.24,
    note: 'GPT-5 (medium)',
  },
  {
    id: 'gemini',
    name: 'Gemini (Google)',
    waterMlPerPrompt: 3.61,
    energyWhPerPrompt: 2.62,
    note: 'Gemini 2.5 Pro (AI Studio)',
  },
  {
    id: 'claude-sonnet',
    name: 'Claude Sonnet (Anthropic)',
    waterMlPerPrompt: 22.54,
    energyWhPerPrompt: 4.27,
    note: '4.5',
  },
  {
    id: 'claude-opus',
    name: 'Claude Opus (Anthropic)',
    waterMlPerPrompt: 27.83,
    energyWhPerPrompt: 5.27,
    note: '4.1',
  },
  {
    id: 'deepseek-v3',
    name: 'DeepSeek V3',
    waterMlPerPrompt: 72.11,
    energyWhPerPrompt: 12.05,
    note: 'DeepSeek V3 (DeepSeek) [128k]',
  },
  {
    id: 'deepseek-r1',
    name: 'DeepSeek R1',
    waterMlPerPrompt: 197.73,
    energyWhPerPrompt: 28.41,
    note: 'DeepSeek R1 (DeepSeek) [128k]',
  },
  {
    id: 'llama',
    name: 'Llama (Meta)',
    waterMlPerPrompt: 16.25,
    energyWhPerPrompt: 4.38,
    note: 'Llama 3.1 70B Standard',
  },
  {
    id: 'grok',
    name: 'Grok (xAI)',
    waterMlPerPrompt: 38.73,
    energyWhPerPrompt: 11.45,
    note: 'Grok 4',
  },
] as const;

export type UserScale = 'you' | 'small' | 'corp' | 'all';

export const USER_SCALES: {
  id: UserScale;
  label: string;
  users: number;
}[] = [
  { id: 'you', label: 'just you (1 user)', users: 1 },
  { id: 'small', label: 'a small business (10 users)', users: 10 },
  { id: 'corp', label: 'a corporation (4000 users)', users: 4000 },
  {
    id: 'all',
    label: 'all AI users (500,000,000 users)',
    users: 500_000_000,
  },
];

export function findModel(id: string): AiModelFactors | undefined {
  return AI_MODELS.find((m) => m.id === id);
}

export function findScale(id: UserScale): (typeof USER_SCALES)[number] | undefined {
  return USER_SCALES.find((s) => s.id === id);
}
