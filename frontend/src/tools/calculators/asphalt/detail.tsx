import type { ToolPageDetail } from '@/tools/page-detail';
import { AsphaltGuideArticle } from './AsphaltGuideArticle';
import { ASPHALT_FAQS, ASPHALT_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate asphalt volume, tonnage, and material cost from pavement size and density.',
  asideAriaLabel: 'Interactive Asphalt Calculator',
  tocItems: ASPHALT_TOC,
  GuideArticle: AsphaltGuideArticle,
  faqs: ASPHALT_FAQS,
  countryRules: null,
};
