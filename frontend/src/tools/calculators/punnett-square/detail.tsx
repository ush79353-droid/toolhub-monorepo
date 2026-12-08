import type { ToolPageDetail } from '@/tools/page-detail';
import { PunnettSquareGuideArticle } from './PunnettSquareGuideArticle';
import { PUNNETT_FAQS, PUNNETT_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Monohybrid Punnett square for AA, Aa, and aa genotype probabilities.',
  asideAriaLabel: 'Interactive Punnett Square Calculator',
  tocItems: PUNNETT_TOC,
  GuideArticle: PunnettSquareGuideArticle,
  faqs: PUNNETT_FAQS,
  countryRules: null,
};
