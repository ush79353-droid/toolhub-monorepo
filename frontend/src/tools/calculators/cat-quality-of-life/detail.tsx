import type { ToolPageDetail } from '@/tools/page-detail';
import { CatQualityOfLifeGuideArticle } from './CatQualityOfLifeGuideArticle';
import { CAT_QOL_FAQS, CAT_QOL_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Villalobos HHHHHMM quality-of-life screen for cats — educational only; ask a veterinarian.',
  asideAriaLabel: 'Interactive Cat Quality of Life Calculator',
  tocItems: CAT_QOL_TOC,
  GuideArticle: CatQualityOfLifeGuideArticle,
  faqs: CAT_QOL_FAQS,
  countryRules: null,
};
