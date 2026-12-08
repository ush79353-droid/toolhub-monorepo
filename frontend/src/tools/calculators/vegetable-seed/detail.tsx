import type { ToolPageDetail } from '@/tools/page-detail';
import { VegetableSeedGuideArticle } from './VegetableSeedGuideArticle';
import { VEGETABLE_SEED_FAQS, VEGETABLE_SEED_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate seed and seedling counts from row length and crop spacing.',
  asideAriaLabel: 'Interactive Vegetable Seed Calculator',
  tocItems: VEGETABLE_SEED_TOC,
  GuideArticle: VegetableSeedGuideArticle,
  faqs: VEGETABLE_SEED_FAQS,
  countryRules: null,
};
