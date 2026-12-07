import type { ToolPageDetail } from '@/tools/page-detail';
import { RainToSnowGuideArticle } from './RainToSnowGuideArticle';
import { RTS_FAQS, RTS_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate snowfall depth from liquid-equivalent precipitation and a snow-to-liquid ratio—illustrative, not a forecast.',
  asideAriaLabel: 'Interactive Rain to Snow Calculator',
  tocItems: RTS_TOC_ITEMS,
  GuideArticle: RainToSnowGuideArticle,
  faqs: RTS_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

