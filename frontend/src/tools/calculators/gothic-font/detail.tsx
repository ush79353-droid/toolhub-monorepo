import type { ToolPageDetail } from '@/tools/page-detail';
import { GothicFontGuideArticle } from './GothicFontGuideArticle';
import { GF_FAQS, GF_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert plain text into Gothic / Fraktur Unicode letters—optional bold—then copy and paste into social apps and captions.',
  asideAriaLabel: 'Interactive Gothic Font Generator',
  tocItems: GF_TOC_ITEMS,
  GuideArticle: GothicFontGuideArticle,
  faqs: GF_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

