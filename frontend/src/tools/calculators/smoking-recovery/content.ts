import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const SMOKING_RECOVERY_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'overview', label: 'What this calculator shows' },
  { id: 'withdrawal', label: 'The first month after quitting' },
  { id: 'years', label: 'Years after quitting' },
  { id: 'life-gain', label: 'Life expectancy gain' },
  { id: 'sr-faq', label: 'FAQs' },
];

export const SMOKING_RECOVERY_FAQS: readonly FAQItem[] = [
  {
    question: 'Why do I need to select a country for life gain?',
    answer:
      'Life-years regained use age-band estimates from population studies (Jha et al., NEJM 2013) scaled by pack-years and capped by remaining life expectancy for the selected jurisdiction (UN DESA WPP 2024 e0). Without a country, only the date-based recovery panels are shown.',
  },
  {
    question: 'Do the milestone dates depend on how much I smoked?',
    answer:
      'Withdrawal and disease-risk year panels follow published population intervals from the quit date (and sex for diabetes). Pack-years influence the life-gain estimate intensity, not the calendar milestone offsets.',
  },
];
