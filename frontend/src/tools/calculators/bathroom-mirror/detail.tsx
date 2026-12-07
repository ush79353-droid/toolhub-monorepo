import type { ToolPageDetail } from '@/tools/page-detail';
import { BathroomMirrorGuideArticle } from './BathroomMirrorGuideArticle';
import { BATHROOM_MIRROR_FAQS, BATHROOM_MIRROR_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate bathroom mirror width, height, or diameter and mounting heights from vanity and ceiling measurements.',
  asideAriaLabel: 'Interactive Bathroom Mirror Size Calculator',
  tocItems: BATHROOM_MIRROR_TOC_ITEMS,
  GuideArticle: BathroomMirrorGuideArticle,
  faqs: BATHROOM_MIRROR_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

