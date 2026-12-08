import type { ToolPageDetail } from '@/tools/page-detail';
import { WastewaterGuideArticle } from './WastewaterGuideArticle';
import { WASTEWATER_FAQS, WASTEWATER_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate F/M, MLVSS, HRT, MCRT, sludge age, and SVI for wastewater plants.',
  asideAriaLabel: 'Interactive Wastewater Calculator',
  tocItems: WASTEWATER_TOC,
  GuideArticle: WastewaterGuideArticle,
  faqs: WASTEWATER_FAQS,
  countryRules: null,
};
