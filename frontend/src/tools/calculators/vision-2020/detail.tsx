import type { ToolPageDetail } from '@/tools/page-detail';
import { Vision2020GuideArticle } from './Vision2020GuideArticle';
import { VISION_2020_FAQS, VISION_2020_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Educational CONSTANCES lifestyle worksheet for vision-impairment risk factors — not an acuity test or diagnosis.',
  asideAriaLabel: 'Interactive 20/20 Vision Calculator for 2020',
  tocItems: VISION_2020_TOC_ITEMS,
  GuideArticle: Vision2020GuideArticle,
  faqs: VISION_2020_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

