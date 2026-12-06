import type { ToolPageDetail } from '@/tools/page-detail';
import { EpoxyGuideArticle } from './EpoxyGuideArticle';
import { EPOXY_FAQS, EPOXY_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate epoxy coating volume for rectangular or circular surfaces from thickness and size. Educational estimate only.',
  asideAriaLabel: 'Interactive Epoxy Calculator',
  tocItems: EPOXY_TOC,
  GuideArticle: EpoxyGuideArticle,
  faqs: EPOXY_FAQS,
  countryRules: null,
};
