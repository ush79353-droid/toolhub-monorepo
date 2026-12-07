import type { ToolPageDetail } from '@/tools/page-detail';
import { ConcreteBlockFillGuideArticle } from './ConcreteBlockFillGuideArticle';
import {
  CONCRETE_BLOCK_FILL_FAQS,
  CONCRETE_BLOCK_FILL_TOC,
} from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate grout or concrete volume to fill hollow-block cores in a wall.',
  asideAriaLabel: 'Interactive Concrete Block Fill Calculator',
  tocItems: CONCRETE_BLOCK_FILL_TOC,
  GuideArticle: ConcreteBlockFillGuideArticle,
  faqs: CONCRETE_BLOCK_FILL_FAQS,
  countryRules: null,
};
