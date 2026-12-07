import type { ToolPageDetail } from '@/tools/page-detail';
import { ContainerLoadingGuideArticle } from './ContainerLoadingGuideArticle';
import { CL_FAQS, CL_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate how many cartons fit in a shipping container using internal dimensions, axis-aligned orientations, optional multi-SKU greedy packing, utilization, and payload checks—planning estimates, not guaranteed optimal loads.',
  asideAriaLabel: 'Interactive Container Loading Calculator',
  tocItems: CL_TOC_ITEMS,
  GuideArticle: ContainerLoadingGuideArticle,
  faqs: CL_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

