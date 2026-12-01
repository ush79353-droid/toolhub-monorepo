import type { ToolPageDetail } from '@/tools/page-detail';
import { buildVaccineQueueDetail } from '../vaccine-queue-archive/createRegionModule';
import { VaccineQueueScotlandGuideArticle } from './GuideArticle';

export const toolPageDetail: ToolPageDetail = buildVaccineQueueDetail(
  'scotland',
  VaccineQueueScotlandGuideArticle,
);
