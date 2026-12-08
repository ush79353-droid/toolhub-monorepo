import type { ToolPageDetail } from '@/tools/page-detail';
import { ReduceYourPlasticGuideArticle } from './ReduceYourPlasticGuideArticle';
import {
  REDUCE_YOUR_PLASTIC_FAQS,
  REDUCE_YOUR_PLASTIC_TOC,
} from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Set current vs goal plastic habits and estimate kilograms saved per year and over a lifetime.',
  asideAriaLabel: 'Interactive Reduce Your Plastic Calculator',
  tocItems: REDUCE_YOUR_PLASTIC_TOC,
  GuideArticle: ReduceYourPlasticGuideArticle,
  faqs: REDUCE_YOUR_PLASTIC_FAQS,
  countryRules: null,
};
