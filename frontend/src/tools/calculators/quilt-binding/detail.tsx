import type { ToolPageDetail } from '@/tools/page-detail';
import { QuiltBindingGuideArticle } from './QuiltBindingGuideArticle';
import { QUILT_BINDING_FAQS, QUILT_BINDING_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate quilt binding length, straight-grain strip count, bias fabric estimates, and yardage from perimeter and strip width.',
  asideAriaLabel: 'Interactive Quilt Binding Calculator',
  tocItems: QUILT_BINDING_TOC_ITEMS,
  GuideArticle: QuiltBindingGuideArticle,
  faqs: QUILT_BINDING_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

