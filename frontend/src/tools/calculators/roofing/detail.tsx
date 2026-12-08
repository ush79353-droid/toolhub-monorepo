import type { ToolPageDetail } from '@/tools/page-detail';
import { RoofingGuideArticle } from './RoofingGuideArticle';
import { ROOF_FAQS, ROOF_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'The following tools estimate the area of a roof, as well as the amount of materials necessary to construct a roof of a given area. The House Base Area is the area of land that the house covers, and for more complex shapes, it can be estimated using the Area Calculator.',
  asideAriaLabel: 'Interactive roofing calculator',
  tocItems: ROOF_TOC_ITEMS,
  GuideArticle: RoofingGuideArticle,
  faqs: ROOF_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
