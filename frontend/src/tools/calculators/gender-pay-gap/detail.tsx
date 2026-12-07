import type { ToolPageDetail } from '@/tools/page-detail';
import { GenderPayGapGuideArticle } from './GenderPayGapGuideArticle';
import { GPG_FAQS, GPG_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Compare your salary with an illustrative other-gender equivalent using OECD country gender wage gap statistics—or a manual percentage.',
  asideAriaLabel: 'Interactive Gender Pay Gap Calculator',
  tocItems: GPG_TOC_ITEMS,
  GuideArticle: GenderPayGapGuideArticle,
  faqs: GPG_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

