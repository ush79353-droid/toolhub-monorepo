import type { ToolPageDetail } from '@/tools/page-detail';
import { ReverseTimeGuideArticle } from './ReverseTimeGuideArticle';
import { RT_FAQS, RT_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate reciprocal time intervals and convert time-based frequency across multiple units.',
  asideAriaLabel: 'Interactive Reverse Time Calculator',
  tocItems: RT_TOC_ITEMS,
  GuideArticle: ReverseTimeGuideArticle,
  faqs: RT_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

