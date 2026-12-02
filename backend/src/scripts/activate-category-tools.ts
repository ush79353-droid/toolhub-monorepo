/**
 * Set isActive on tools in one category, or in one pillar of that category.
 * A pillar includes its sub-pillars unless --no-subpillars is passed.
 * Also turns the matching category, pillar, and sub-pillar nodes on
 * so the public category page can list them. Does not change indexable.
 *
 *   npm run tools:activate -- --category "Finance & Business" --pillar "Loan Calculator"
 *   npm run tools:activate -- --category "Finance & Business" --pillar "Loan Calculator" --apply
 *   npm run tools:activate -- --category "Finance & Business" --apply
 */
import { connectDB, disconnectDB } from '../config/database';
import { Category, type ICategory } from '../modules/categories/category.model';
import { Tool } from '../modules/tools/tool.model';

function option(name: string): string | undefined {
  const index = process.argv.indexOf(name);
  if (index === -1) return undefined;
  const value = process.argv[index + 1];
  if (!value || value.startsWith('--')) return undefined;
  return value;
}

function norm(value: string): string {
  return value.trim().toLowerCase().replace(/\s+/g, ' ');
}

function findByName(nodes: ICategory[], name: string): ICategory | undefined {
  const key = norm(name);
  return nodes.find((node) => norm(node.name) === key);
}

async function run(): Promise<void> {
  const categoryName = option('--category');
  const pillarName = option('--pillar');
  const apply = process.argv.includes('--apply');
  const includeSubPillars = !process.argv.includes('--no-subpillars');
  const developedOnly = process.argv.includes('--developed-only');
  if (!categoryName) {
    throw new Error(
      'Pass --category "Finance & Business". Optional --pillar "Loan Calculator". Add --apply to write.'
    );
  }

  const connected = await connectDB();
  if (!connected) throw new Error('Failed to connect to MongoDB.');

  try {
    const categories = await Category.find({ kind: 'category' });
    const category = findByName(categories, categoryName);
    if (!category) {
      const names = categories.map((node) => node.name).sort();
      throw new Error(`No category "${categoryName}". Categories: ${names.join(' | ')}`);
    }

    const categoryPillars = await Category.find({ kind: 'pillar', parent: category._id }).sort({ name: 1 });
    let pillar: ICategory | null = null;
    if (pillarName) {
      pillar = findByName(categoryPillars, pillarName) ?? null;
      if (!pillar) {
        throw new Error(
          `No pillar "${pillarName}" under ${category.name}. Pillars: ${categoryPillars.map((node) => node.name).join(' | ')}`
        );
      }
    }

    const subPillars = includeSubPillars
      ? await Category.find({
          kind: 'sub_pillar',
          parent: pillar ? pillar._id : { $in: categoryPillars.map((node) => node._id) },
        }).sort({ name: 1 })
      : [];

    const filter: Record<string, unknown> = {};
    if (pillar && includeSubPillars) {
      filter.$or = [
        { pillar: pillar._id },
        ...(subPillars.length > 0 ? [{ subPillar: { $in: subPillars.map((node) => node._id) } }] : []),
      ];
    } else if (pillar) {
      filter.pillar = pillar._id;
      filter.subPillar = null;
    } else {
      filter.category = category._id;
      if (!includeSubPillars) filter.subPillar = null;
    }
    if (developedOnly) filter.componentKey = { $gt: '' };

    const tools = await Tool.find(filter).select('name isActive componentKey subPillar').sort({ name: 1 });
    const turningOn = tools.filter((tool) => !tool.isActive);
    const withoutComponent = turningOn.filter((tool) => !tool.componentKey);
    const subName = new Map(subPillars.map((node) => [String(node._id), node.name]));
    const bySub = new Map<string, number>();
    for (const tool of turningOn) {
      const label = tool.subPillar ? (subName.get(String(tool.subPillar)) ?? '(sub-pillar)') : '(pillar or category)';
      bySub.set(label, (bySub.get(label) ?? 0) + 1);
    }

    const nodes = [...(pillar ? [pillar] : categoryPillars), ...subPillars, category];
    const nodesOff = nodes.filter((node) => !node.isActive);

    const scope = pillar ? `${category.name} / ${pillar.name}` : category.name;
    console.log(
      `${scope}: ${tools.length} tools in scope, ${tools.length - turningOn.length} already active, ${turningOn.length} to activate.`
    );
    console.log(
      includeSubPillars
        ? `Sub-pillars included (${subPillars.length}): ${subPillars.map((node) => node.name).join(', ') || 'none'}.`
        : 'Sub-pillars excluded.'
    );
    for (const [label, count] of [...bySub.entries()].sort((a, b) => a[0].localeCompare(b[0]))) {
      console.log(`  ${count} tools → ${label}`);
    }
    if (withoutComponent.length > 0) {
      console.log(
        `${withoutComponent.length} of the tools turning on have no componentKey. Their detail page stays 404 until a calculator is registered.`
      );
    }
    if (nodesOff.length > 0) {
      console.log(`Taxonomy nodes to turn on: ${nodesOff.map((node) => `${node.kind} ${node.name}`).join(', ')}.`);
    }
    if (developedOnly) console.log('Limited to tools that already have a componentKey.');

    if (!apply) {
      console.log(turningOn.length > 0 || nodesOff.length > 0 ? 'Dry run. Re-run with --apply to set isActive.' : 'Nothing to update.');
      return;
    }
    if (turningOn.length === 0 && nodesOff.length === 0) {
      console.log('Nothing to update.');
      return;
    }

    if (turningOn.length > 0) {
      await Tool.updateMany({ _id: { $in: turningOn.map((tool) => tool._id) } }, { $set: { isActive: true } });
    }
    if (nodesOff.length > 0) {
      await Category.updateMany({ _id: { $in: nodesOff.map((node) => node._id) } }, { $set: { isActive: true } });
    }
    console.log(
      `Set isActive on ${turningOn.length} tools and ${nodesOff.length} taxonomy nodes. indexable was left unchanged.`
    );
  } finally {
    await disconnectDB();
  }
}

run().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
