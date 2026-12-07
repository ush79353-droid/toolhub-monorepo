import type { ToolPageDetail } from '@/tools/page-detail';
import { WindChillGuideArticle } from './WindChillGuideArticle';
import { WC_FAQS, WC_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate how cold air feels on exposed skin from air temperature and wind speed using the North American wind chill model.',
  asideAriaLabel: 'Interactive Wind Chill Calculator',
  tocItems: WC_TOC_ITEMS,
  GuideArticle: WindChillGuideArticle,
  faqs: WC_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

