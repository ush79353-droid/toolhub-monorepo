import type { ToolPageDetail } from '@/tools/page-detail';
import { ChristmasTreeGuideArticle } from './ChristmasTreeGuideArticle';
import { CT_FAQS, CT_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Plan lights, ribbons, and baubles from foliage height and diameter using a conical wrapping model—estimates for decorating, not exact purchase orders.',
  asideAriaLabel: 'Interactive Christmas Tree Calculator',
  tocItems: CT_TOC_ITEMS,
  GuideArticle: ChristmasTreeGuideArticle,
  faqs: CT_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

