import type { ToolPageDetail } from '@/tools/page-detail';
import { PrintingCostGuideArticle } from './PrintingCostGuideArticle';
import { PC_FAQS, PC_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate 3D print material and labor costs from filament geometry or manual weight, then apply markup for a final selling price—with clear ABS–TPU density defaults.',
  asideAriaLabel: 'Interactive 3D Printing Cost Calculator',
  tocItems: PC_TOC_ITEMS,
  GuideArticle: PrintingCostGuideArticle,
  faqs: PC_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

