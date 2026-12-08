import type { ToolPageDetail } from '@/tools/page-detail';
import { CigaretteButtsGuideArticle } from './CigaretteButtsGuideArticle';
import { CIGARETTE_BUTTS_FAQS, CIGARETTE_BUTTS_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate cigarette-butt cleanup yield and Omni environmental impact proxies.',
  asideAriaLabel: 'Interactive Cigarette Butts Cleanup Calculator',
  tocItems: CIGARETTE_BUTTS_TOC,
  GuideArticle: CigaretteButtsGuideArticle,
  faqs: CIGARETTE_BUTTS_FAQS,
  countryRules: null,
};
