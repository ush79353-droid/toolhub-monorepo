import type { ToolPageDetail } from '@/tools/page-detail';
import { RaisedBedSoilGuideArticle } from './RaisedBedSoilGuideArticle';
import { RAISED_BED_FAQS, RAISED_BED_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate raised-bed soil volume and optional mix component amounts.',
  asideAriaLabel: 'Interactive Raised Bed Soil Calculator',
  tocItems: RAISED_BED_TOC,
  GuideArticle: RaisedBedSoilGuideArticle,
  faqs: RAISED_BED_FAQS,
  countryRules: null,
};
