import type { ToolPageDetail } from '@/tools/page-detail';
import { PropagationDelayGuideArticle } from './PropagationDelayGuideArticle';
import { PD_FAQS, PD_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate one-way electromagnetic propagation delay from distance and dielectric velocity factor—t = d / (c × VF).',
  asideAriaLabel: 'Interactive Propagation Delay Calculator',
  tocItems: PD_TOC_ITEMS,
  GuideArticle: PropagationDelayGuideArticle,
  faqs: PD_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

