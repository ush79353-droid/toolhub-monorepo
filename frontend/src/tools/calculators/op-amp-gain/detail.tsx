import type { ToolPageDetail } from '@/tools/page-detail';
import { OpAmpGainGuideArticle } from './OpAmpGainGuideArticle';
import { OA_FAQS, OA_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate ideal closed-loop voltage gain for inverting and non-inverting op-amp circuits from Rin and Rf—with live formulas and phase notes.',
  asideAriaLabel: 'Interactive Op-Amp Gain Calculator',
  tocItems: OA_TOC_ITEMS,
  GuideArticle: OpAmpGainGuideArticle,
  faqs: OA_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

