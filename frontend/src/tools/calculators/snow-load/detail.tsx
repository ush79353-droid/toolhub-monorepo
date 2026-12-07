import type { ToolPageDetail } from '@/tools/page-detail';
import { SnowLoadGuideArticle } from './SnowLoadGuideArticle';
import { SNOW_LOAD_FAQS, SNOW_LOAD_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Compare roof snow weight from cover thickness with NBC Part 9 permissible load for Canadian cities.',
  asideAriaLabel: 'Interactive Snow Load Calculator',
  tocItems: SNOW_LOAD_TOC,
  GuideArticle: SnowLoadGuideArticle,
  faqs: SNOW_LOAD_FAQS,
  countryRules: null,
};
