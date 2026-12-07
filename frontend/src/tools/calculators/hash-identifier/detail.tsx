import type { ToolPageDetail } from '@/tools/page-detail';
import { HashIdentifierGuideArticle } from './HashIdentifierGuideArticle';
import { HI_FAQS, HI_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Identify possible hash algorithms from digest length and structured formats—and optionally generate MD5 or SHA digests locally.',
  asideAriaLabel: 'Interactive Hash Identifier',
  tocItems: HI_TOC_ITEMS,
  GuideArticle: HashIdentifierGuideArticle,
  faqs: HI_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

