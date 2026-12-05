import type { ToolPageDetail } from '@/tools/page-detail';
import { WarsawMethodGuideArticle } from './WarsawMethodGuideArticle';
import { WM_FAQS, WM_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate fat/protein carb-equivalent, FPU, insulin units, and sourced extended-bolus duration. Educational math — not a treatment recommendation.',
  asideAriaLabel: 'Interactive Warsaw Method Calculator',
  tocItems: WM_TOC_ITEMS,
  GuideArticle: WarsawMethodGuideArticle,
  faqs: WM_FAQS,
  countryRules: null,
};
