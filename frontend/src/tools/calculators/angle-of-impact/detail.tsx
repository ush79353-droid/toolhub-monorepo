import type { ToolPageDetail } from '@/tools/page-detail';
import { AngleOfImpactGuideArticle } from './AngleOfImpactGuideArticle';
import { AOI_FAQS, AOI_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate bloodstain impact angle from elliptical width and length using α = arcsin(w / l)—educational forensic math, not scene reconstruction.',
  asideAriaLabel: 'Interactive Angle of Impact Calculator',
  tocItems: AOI_TOC_ITEMS,
  GuideArticle: AngleOfImpactGuideArticle,
  faqs: AOI_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

