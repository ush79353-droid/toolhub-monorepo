import type { ToolPageDetail } from '@/tools/page-detail';
import { PaperWeightGuideArticle } from './PaperWeightGuideArticle';
import { PAPER_WEIGHT_FAQS, PAPER_WEIGHT_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate the weight of paper sheets and stacks from paper type (GSM or basis weight), sheet size, and quantity.',
  asideAriaLabel: 'Interactive paper weight calculator',
  tocItems: PAPER_WEIGHT_TOC,
  GuideArticle: PaperWeightGuideArticle,
  faqs: PAPER_WEIGHT_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
