import type { ToolPageDetail } from '@/tools/page-detail';
import { TrihybridCrossGuideArticle } from './TrihybridCrossGuideArticle';
import { TRIHYBRID_CROSS_FAQS, TRIHYBRID_CROSS_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    '8×8 Punnett square for three independent Mendelian traits (A, B, C).',
  asideAriaLabel: 'Interactive Trihybrid Cross Punnett Square Calculator',
  tocItems: TRIHYBRID_CROSS_TOC,
  GuideArticle: TrihybridCrossGuideArticle,
  faqs: TRIHYBRID_CROSS_FAQS,
  countryRules: null,
};
