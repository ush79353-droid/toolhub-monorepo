import type { ToolPageDetail } from '@/tools/page-detail';
import { ConcreteTubeGuideArticle } from './ConcreteTubeGuideArticle';
import { CONCRETE_TUBE_FAQS, CONCRETE_TUBE_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate hollow concrete tube volume, premix bags, and optional PKR costs.',
  asideAriaLabel: 'Interactive Concrete Tube Calculator',
  tocItems: CONCRETE_TUBE_TOC,
  GuideArticle: ConcreteTubeGuideArticle,
  faqs: CONCRETE_TUBE_FAQS,
  countryRules: null,
};
