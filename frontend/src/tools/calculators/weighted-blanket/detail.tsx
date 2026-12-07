import type { ToolPageDetail } from '@/tools/page-detail';
import { WeightedBlanketGuideArticle } from './WeightedBlanketGuideArticle';
import {
  WEIGHTED_BLANKET_FAQS,
  WEIGHTED_BLANKET_TOC_ITEMS,
} from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate a starting weighted blanket weight for one person or a couple, compare common retail sizes, and review important safety guidance.',
  asideAriaLabel: 'Interactive Weighted Blanket Calculator',
  tocItems: WEIGHTED_BLANKET_TOC_ITEMS,
  GuideArticle: WeightedBlanketGuideArticle,
  faqs: WEIGHTED_BLANKET_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

