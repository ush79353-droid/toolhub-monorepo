import type { ToolPageDetail } from '@/tools/page-detail';
import { buildVaccineQueueDetail } from '../vaccine-queue-archive/createRegionModule';
import { VaccineQueueNorthernIrelandGuideArticle } from './GuideArticle';

export const toolPageDetail: ToolPageDetail = buildVaccineQueueDetail(
  'northern_ireland',
  VaccineQueueNorthernIrelandGuideArticle,
);
