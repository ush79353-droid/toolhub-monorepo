import type { ToolPageDetail } from '@/tools/page-detail';
import { MetabolicSyndromeGuideArticle } from './MetabolicSyndromeGuideArticle';
import {
  METABOLIC_SYNDROME_FAQS,
  METABOLIC_SYNDROME_TOC_ITEMS,
} from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Check NCEP ATP III / AHA–NHLBI metabolic syndrome factors and count how many of five criteria apply — educational screening only, not a diagnosis.',
  asideAriaLabel: 'Interactive Metabolic Syndrome Calculator',
  tocItems: METABOLIC_SYNDROME_TOC_ITEMS,
  GuideArticle: MetabolicSyndromeGuideArticle,
  faqs: METABOLIC_SYNDROME_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
