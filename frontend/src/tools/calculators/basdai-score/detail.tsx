import type { ToolPageDetail } from '@/tools/page-detail';
import { BasdaiGuideArticle } from './BasdaiGuideArticle';
import { BASDAI_FAQS, BASDAI_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Compute the Bath Ankylosing Spondylitis Disease Activity Index from six 0–10 past-week ratings. Educational screening score — not a diagnosis.',
  asideAriaLabel: 'Interactive BASDAI Score Calculator',
  tocItems: BASDAI_TOC_ITEMS,
  GuideArticle: BasdaiGuideArticle,
  faqs: BASDAI_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

