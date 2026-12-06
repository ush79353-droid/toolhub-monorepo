import type { ToolPageDetail } from '@/tools/page-detail';
import { ClearanceHoleGuideArticle } from './ClearanceHoleGuideArticle';
import { CLEARANCE_HOLE_FAQS, CLEARANCE_HOLE_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Find ASME clearance-hole drill sizes for metric fasteners, or estimate custom holes with Omni’s average formula.',
  asideAriaLabel: 'Interactive Clearance Hole Calculator',
  tocItems: CLEARANCE_HOLE_TOC,
  GuideArticle: ClearanceHoleGuideArticle,
  faqs: CLEARANCE_HOLE_FAQS,
  countryRules: null,
};
