import type { ToolPageDetail } from '@/tools/page-detail';
import { DiscriminantGuideArticle } from './DiscriminantGuideArticle';
import { DI_FAQS, DI_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Compute D = b² − 4ac for ax² + bx + c = 0 — with root nature, roots, vertex, and axis of symmetry.',
  asideAriaLabel: 'Interactive Discriminant Calculator',
  tocItems: DI_TOC_ITEMS,
  GuideArticle: DiscriminantGuideArticle,
  faqs: DI_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
