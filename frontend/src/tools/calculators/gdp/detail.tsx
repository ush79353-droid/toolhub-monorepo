import type { ToolPageDetail } from '@/tools/page-detail';
import { GdpGuideArticle } from './GdpGuideArticle';
import { GDP_FAQS, GDP_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'This is the GDP calculator (Gross Domestic Product), which helps you to calculate the aggregate domestic output produced in a given country in a specific time period.',
  asideAriaLabel: 'Interactive GDP calculator',
  tocItems: GDP_TOC_ITEMS,
  GuideArticle: GdpGuideArticle,
  faqs: GDP_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
