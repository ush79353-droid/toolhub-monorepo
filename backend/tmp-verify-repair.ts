import path from 'node:path';
import dotenv from 'dotenv';
dotenv.config({ path: path.resolve(__dirname, '../.env') });

import { connectDB, disconnectDB } from './src/config/database';
import { Tool } from './src/modules/tools/tool.model';
import { ToolAudit } from './src/modules/tools/tool-audit.model';

async function main() {
  await connectDB();
  const ids = [
    '6af46f12a27d8d1d4e990340',
    '6af46f12a27d8d1d4e990339',
    '6af46f12a27d8d1d4e990316',
    '6af46f12a27d8d1d4e99032c',
  ];
  const docs = await Tool.find({ _id: { $in: ids } })
    .select('slug componentKey isDeveloped isActive indexable updatedAt')
    .lean();
  const latest = await ToolAudit.findOne({ kind: 'latest' })
    .select('rows warning source ranAt updatedCount')
    .lean();
  const sampleSlugs = [
    'apache-ii-calculator',
    'infectious-disease-and-epidemic-calculator-sir-model',
    '2020-vision-calculator-for-2020',
  ];
  type Row = { slug: string; status: string; issue?: string; issueCode?: string; component?: string };
  const rows = ((latest as { rows?: Row[] } | null)?.rows || []).filter((r) =>
    sampleSlugs.includes(r.slug),
  );
  const falseCount = await Tool.countDocuments({
    _id: {
      $in: [
        '6af46f12a27d8d1d4e990340',
        '6af46f12a27d8d1d4e990325',
        '6af46f12a27d8d1d4e990315',
        '6af46f12a27d8d1d4e990316',
        '6af46f12a27d8d1d4e990326',
        '6af46f12a27d8d1d4e990327',
        '6af46f12a27d8d1d4e990328',
        '6af46f12a27d8d1d4e990329',
        '6af46f12a27d8d1d4e990305',
        '6af46f12a27d8d1d4e990333',
        '6af46f12a27d8d1d4e990334',
        '6af46f12a27d8d1d4e990306',
        '6af46f12a27d8d1d4e990335',
        '6af46f12a27d8d1d4e9902fc',
        '6af46f12a27d8d1d4e9902fd',
        '6af46f12a27d8d1d4e990336',
        '6af46f12a27d8d1d4e99032a',
        '6af46f12a27d8d1d4e9902fe',
        '6af46f12a27d8d1d4e9902ff',
        '6af46f12a27d8d1d4e990317',
        '6af46f12a27d8d1d4e99032b',
        '6af46f12a27d8d1d4e990337',
        '6af46f12a27d8d1d4e990300',
        '6af46f12a27d8d1d4e990318',
        '6af46f12a27d8d1d4e990338',
        '6af46f12a27d8d1d4e990339',
        '6af46f12a27d8d1d4e990319',
        '6af46f12a27d8d1d4e99031a',
        '6af46f12a27d8d1d4e99032c',
      ],
    },
    isDeveloped: false,
  });
  console.log(
    JSON.stringify(
      {
        docs,
        remainingFalseAmong29: falseCount,
        sampleAuditRows: rows,
        warning: (latest as { warning?: string } | null)?.warning,
        source: (latest as { source?: string } | null)?.source,
      },
      null,
      2,
    ),
  );
  await disconnectDB();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
