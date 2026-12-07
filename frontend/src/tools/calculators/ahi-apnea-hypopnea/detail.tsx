import type { ToolPageDetail } from '@/tools/page-detail';
import { AhiGuideArticle } from './AhiGuideArticle';
import { AHI_FAQS, AHI_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Compute the Apnea-Hypopnea Index from apnea and hypopnea counts and sleep duration, then view adult educational severity bands — a sleep-study metric, not a diagnosis.',
  asideAriaLabel: 'Interactive AHI Calculator',
  tocItems: AHI_TOC_ITEMS,
  GuideArticle: AhiGuideArticle,
  faqs: AHI_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

