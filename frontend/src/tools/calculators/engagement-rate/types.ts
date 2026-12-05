/**
 * Engagement Rate Calculator — social ER by reach/impressions/followers/views
 * plus multi-post arithmetic average and weighted aggregate.
 */

export type EngagementMode =
  | 'reach'
  | 'impressions'
  | 'followers'
  | 'views'
  | 'average';

export const MODE_OPTIONS: readonly {
  value: EngagementMode;
  label: string;
  description: string;
}[] = [
  {
    value: 'reach',
    label: 'ER by reach',
    description: 'Engagements ÷ reach × 100 for a single post.',
  },
  {
    value: 'impressions',
    label: 'ER by impressions',
    description: 'Engagements ÷ impressions × 100 for a single post.',
  },
  {
    value: 'followers',
    label: 'ER by followers',
    description: 'Engagements ÷ followers × 100 for a single post.',
  },
  {
    value: 'views',
    label: 'ER by views',
    description: 'Engagements ÷ views × 100 for a single post.',
  },
  {
    value: 'average',
    label: 'Average ER for a number of posts',
    description:
      'Per-post reach ER, arithmetic average of rates, and weighted aggregate ER.',
  },
];

export const MODEL_NOTE =
  'Engagement rate = (engagements ÷ chosen denominator) × 100. Reach, impressions, followers, and views are different denominators and are not interchangeable. Average mode reports both the arithmetic mean of per-post rates and the weighted aggregate (total engagements ÷ total reach). Rates are not capped at 100%.';

export const DISCLAIMER =
  'Educational social-media metric helper—platform definitions of engagement, reach, and impressions vary. Not marketing performance advice.';

export const GUIDANCE_NOTE =
  'Choose a method, enter engagements and the matching audience metric, and the percentage updates automatically. For multiple posts, add each post’s engagements and reach.';

export const MIN_POSTS = 1;
export const MAX_POSTS = 20;

export interface PostEntry {
  id: string;
  engagements: string;
  reach: string;
}

export interface EngagementInput {
  mode: EngagementMode;
  engagements: string;
  denominator: string;
  posts: PostEntry[];
}

export interface SingleErResult {
  kind: 'single';
  mode: Exclude<EngagementMode, 'average'>;
  modeLabel: string;
  engagements: number;
  denominator: number;
  denominatorLabel: string;
  ratePercent: number;
  formula: string;
  breakdown: string;
}

export interface AverageErResult {
  kind: 'average';
  mode: 'average';
  modeLabel: string;
  postCount: number;
  totalEngagements: number;
  totalReach: number;
  /** Arithmetic mean of individual post ERs. */
  averageRatePercent: number;
  /** Weighted: total engagements / total reach × 100. */
  weightedRatePercent: number;
  postRates: number[];
  formula: string;
  breakdown: string;
}

export type EngagementResult = SingleErResult | AverageErResult;

export type EngagementFieldErrors = {
  form?: string;
  engagements?: string;
  denominator?: string;
} & Record<string, string | undefined>;

let seq = 0;

export function createPost(
  engagements = '',
  reach = ''
): PostEntry {
  seq += 1;
  return { id: `er-post-${Date.now()}-${seq}`, engagements, reach };
}

export function createEmptyInput(): EngagementInput {
  return {
    mode: 'reach',
    engagements: '250',
    denominator: '5000',
    posts: [
      createPost('250', '5000'),
      createPost('300', '10000'),
    ],
  };
}

export function createBlankInput(): EngagementInput {
  return {
    mode: 'reach',
    engagements: '',
    denominator: '',
    posts: [createPost('', '')],
  };
}

export function denominatorLabel(mode: Exclude<EngagementMode, 'average'>): string {
  switch (mode) {
    case 'reach':
      return 'Reach';
    case 'impressions':
      return 'Impressions';
    case 'followers':
      return 'Followers';
    case 'views':
      return 'Views';
  }
}
