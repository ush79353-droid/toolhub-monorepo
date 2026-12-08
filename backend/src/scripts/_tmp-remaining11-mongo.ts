import path from 'node:path';
import dotenv from 'dotenv';
dotenv.config({ path: path.resolve(__dirname, '../../.env') });
import { connectDB, disconnectDB } from '../config/database';
import { Tool } from '../modules/tools/tool.model';

async function main() {
  await connectDB();
  const queries = [
    /plants?/i,
    /plant.?spacing/i,
    /covid/i,
    /pandemic/i,
    /co.?2.?breathing|breathing.?emission/i,
  ];
  for (const q of queries) {
    const rows = await Tool.find({
      $or: [{ name: q }, { slug: q }, { componentKey: q }],
    })
      .select('name slug componentKey isActive isDeveloped indexable _id')
      .limit(12)
      .lean();
    console.log('\n##', String(q));
    for (const r of rows) {
      console.log(
        '-',
        r._id,
        '|',
        r.name,
        '|',
        r.slug,
        '|',
        r.componentKey,
        '|',
        'dev',
        r.isDeveloped,
        'act',
        r.isActive,
        'idx',
        r.indexable,
      );
    }
  }

  const eight = [
    'cat-chocolate-toxicity-calculator',
    'cat-quality-of-life-calculator',
    'catculator',
    'dihybrid-cross-calculator-punnett-square',
    'dog-life-expectancy-calculator',
    'protein-molecular-weight-calculator',
    'olympic-games-sustainability-calculator',
    'reduce-your-plastic-calculator',
    'co-breathing-emission-calculator',
  ];
  const rows = await Tool.find({ slug: { $in: eight } })
    .select('name slug componentKey isActive isDeveloped indexable _id')
    .lean();
  console.log('\n## eight+co2');
  console.log(JSON.stringify(rows, null, 2));
  await disconnectDB();
}

main().catch(async (e) => {
  console.error(e);
  try {
    await disconnectDB();
  } catch {}
  process.exit(1);
});
