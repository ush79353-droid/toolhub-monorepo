import type { ToolPageDetail } from '@/tools/page-detail';
import { DilutionRatioGuideArticle } from './DilutionRatioGuideArticle';
import { DILUTION_RATIO_FAQS, DILUTION_RATIO_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate concentrate, solvent, and final solution volumes from dilution ratios—or reverse from known volumes—with clear concentrate-to-solvent vs. concentrate-to-final conventions.',
  asideAriaLabel: 'Interactive Dilution Ratio Calculator',
  tocItems: DILUTION_RATIO_TOC_ITEMS,
  GuideArticle: DilutionRatioGuideArticle,
  faqs: DILUTION_RATIO_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

