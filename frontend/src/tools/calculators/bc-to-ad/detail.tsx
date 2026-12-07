import type { ToolPageDetail } from '@/tools/page-detail';
import { BcToAdGuideArticle } from './BcToAdGuideArticle';
import { BCAD_FAQS, BCAD_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate the time difference between BC (Before Christ) and AD (Anno Domini) dates. Understand historical timelines and how many years separate two historical years.',
  asideAriaLabel: 'Interactive BC to AD Calculator',
  tocItems: BCAD_TOC_ITEMS,
  GuideArticle: BcToAdGuideArticle,
  faqs: BCAD_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

