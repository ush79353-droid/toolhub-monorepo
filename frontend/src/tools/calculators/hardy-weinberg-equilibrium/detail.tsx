import type { ToolPageDetail } from '@/tools/page-detail';
import { HardyWeinbergEquilibriumGuideArticle } from './HardyWeinbergEquilibriumGuideArticle';
import { HWE_FAQS, HWE_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Hardy–Weinberg genotype frequencies and recessive carrier estimates.',
  asideAriaLabel: 'Interactive Hardy-Weinberg Equilibrium Calculator',
  tocItems: HWE_TOC,
  GuideArticle: HardyWeinbergEquilibriumGuideArticle,
  faqs: HWE_FAQS,
  countryRules: null,
};
