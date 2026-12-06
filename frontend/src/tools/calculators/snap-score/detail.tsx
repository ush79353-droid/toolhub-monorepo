import type { ToolPageDetail } from '@/tools/page-detail';
import { SnapScoreGuideArticle } from './SnapScoreGuideArticle';
import { SNAP_SCORE_FAQS, SNAP_SCORE_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Score the 26-item SNAP-IV parent/teacher ADHD and opposition checklist (Swanson, Nolan, and Pelham) with 0–3 item ratings, three subscale sums, severity bands, and teaching symptom-count screens. Educational screening — not a diagnosis.',
  asideAriaLabel: 'Interactive SNAP-IV ADHD screening calculator',
  tocItems: SNAP_SCORE_TOC_ITEMS,
  GuideArticle: SnapScoreGuideArticle,
  faqs: SNAP_SCORE_FAQS,
  countryRules: null,
};