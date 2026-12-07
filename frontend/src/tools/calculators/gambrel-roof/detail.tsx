import type { ToolPageDetail } from '@/tools/page-detail';
import { GambrelRoofGuideArticle } from './GambrelRoofGuideArticle';
import { GAMBREL_ROOF_FAQS, GAMBREL_ROOF_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Size gambrel rafters, pitches, roof area, and attic volume with Omni half-circle or two-pitch methods.',
  asideAriaLabel: 'Interactive Gambrel Roof Calculator',
  tocItems: GAMBREL_ROOF_TOC,
  GuideArticle: GambrelRoofGuideArticle,
  faqs: GAMBREL_ROOF_FAQS,
  countryRules: null,
};
