import type { ToolPageDetail } from '@/tools/page-detail';
import { BenzoapyreneGuideArticle } from './BenzoapyreneGuideArticle';
import { BENZOAPYRENE_FAQS, BENZOAPYRENE_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate yearly inhaled B[a]P from city air and outdoor time (exposure comparison).',
  asideAriaLabel: 'Interactive Benzoapyrene Calculator',
  tocItems: BENZOAPYRENE_TOC,
  GuideArticle: BenzoapyreneGuideArticle,
  faqs: BENZOAPYRENE_FAQS,
  countryRules: null,
};
