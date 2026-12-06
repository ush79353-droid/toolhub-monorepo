import type { ToolPageDetail } from '@/tools/page-detail';
import { NoisePollutionGuideArticle } from './NoisePollutionGuideArticle';
import { NOISE_FAQS, NOISE_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate NIOSH recommended maximum continuous noise exposure time from an A-weighted level (dBA). Educational occupational hygiene aid.',
  asideAriaLabel: 'Interactive Noise Pollution Calculator',
  tocItems: NOISE_TOC_ITEMS,
  GuideArticle: NoisePollutionGuideArticle,
  faqs: NOISE_FAQS,
  countryRules: null,
};
