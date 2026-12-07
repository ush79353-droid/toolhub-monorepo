import type { ToolPageDetail } from '@/tools/page-detail';
import { NinetyMinuteSleepCycleGuideArticle } from './NinetyMinuteSleepCycleGuideArticle';
import {
  NINETY_MINUTE_SLEEP_CYCLE_FAQS,
  NINETY_MINUTE_SLEEP_CYCLE_TOC_ITEMS,
} from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Plan bedtimes and wake-up times around complete ~90-minute sleep cycles, with optional custom cycle lengths and an educational mortality association panel from published meta-analysis — not medical advice.',
  asideAriaLabel: 'Interactive 90 Minute Sleep Cycle Calculator',
  tocItems: NINETY_MINUTE_SLEEP_CYCLE_TOC_ITEMS,
  GuideArticle: NinetyMinuteSleepCycleGuideArticle,
  faqs: NINETY_MINUTE_SLEEP_CYCLE_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

