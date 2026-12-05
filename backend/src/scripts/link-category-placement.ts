/**
 * Point existing catalog rows at the category / pillar / sub-pillar from
 * data/tools-catalog.json. Does not create tools and does not change
 * isActive, indexable, copy, or componentKey (unlike tools:seed).
 *
 * Pillar counts must match data/tools-directory-hierarchy.json before any write.
 * Everyday Life's former Other topics sit on one pillar named Other. Each topic is a sub-pillar.
 *
 *   npm run categories:link -- --category "Everyday Life & Others"
 *   npm run categories:link -- --category "Everyday Life & Others" --apply
 *
 * The live category is "Everyday Life & Others". The directory and catalog
 * still call that same group "Everyday Life & Other Calculators".
 */
import fs from 'node:fs';
import path from 'node:path';
import { connectDB, disconnectDB } from '../config/database';
import { Types } from 'mongoose';
import { Category, type ICategory } from '../modules/categories/category.model';
import { slugify } from '../utils/helpers';
import { toolNameKey } from '../modules/tools/tool.key';
import { Tool } from '../modules/tools/tool.model';

interface CatalogTool {
  name: string;
  category: string;
  pillar: string | null;
  subPillar: string | null;
}

interface SourcePillar {
  pillar: string;
  declared_cluster_tool_count?: number;
  sub_pillars?: { name: string }[];
}

interface SourceCategory {
  declared_tool_count?: number;
  pillars?: SourcePillar[];
  other_topics?: { topic: string; declared_tool_count?: number }[];
}

interface SourceFile {
  categories: Record<string, SourceCategory>;
}

/** Live Mongo name → directory / tools-catalog.json name. */
const CATALOG_NAME_BY_MONGO: Record<string, string> = {
  'Everyday Life & Others': 'Everyday Life & Other Calculators',
};

const MONGO_NAME_BY_CATALOG: Record<string, string> = Object.fromEntries(
  Object.entries(CATALOG_NAME_BY_MONGO).map(([mongoName, catalogName]) => [catalogName, mongoName])
);

function option(name: string): string | undefined {
  const index = process.argv.indexOf(name);
  if (index === -1) return undefined;
  const value = process.argv[index + 1];
  if (!value || value.startsWith('--')) return undefined;
  return value;
}

/** Hyphen, en dash, and em dash are the same tool name. */
function looseKey(name: string): string {
  return toolNameKey(name).replace(/[\u2010\u2011\u2012\u2013\u2014\u2015\u2212]/g, '-');
}

function norm(value: string): string {
  return value.trim().toLowerCase().replace(/\s+/g, ' ');
}

function placeKey(kind: string, parentId: string | null, name: string): string {
  return `${kind}|${parentId ?? ''}|${norm(name)}`;
}

async function ensureNode(input: {
  name: string;
  kind: 'pillar' | 'sub_pillar';
  parent: ICategory;
  nodes: Map<string, ICategory>;
}): Promise<ICategory> {
  const found = input.nodes.get(placeKey(input.kind, input.parent.id, input.name));
  if (found) return found;

  const base = slugify(input.name) || input.kind;
  const seedKey = `${input.kind === 'pillar' ? 'pillar' : 'sub'}:${input.parent.slug}:${base}`;
  const seeded = await Category.findOne({ seedKey });
  if (seeded) {
    input.nodes.set(placeKey(input.kind, input.parent.id, input.name), seeded);
    return seeded;
  }

  let slug = base;
  let suffix = 2;
  while (await Category.exists({ slug })) {
    slug = `${base}-${suffix}`;
    suffix += 1;
  }
  const sortOrder = await Category.countDocuments({ parent: input.parent._id });
  const created = await Category.create({
    name: input.name,
    slug,
    seedKey,
    kind: input.kind,
    parent: input.parent._id,
    sortOrder,
    description: '',
    isActive: true,
  });
  input.nodes.set(placeKey(input.kind, input.parent.id, input.name), created);
  return created;
}

function readJson<T>(fileName: string): T {
  const filePath = path.join(process.cwd(), 'data', fileName);
  return JSON.parse(fs.readFileSync(filePath, 'utf8')) as T;
}

/** Throws when the catalog slice disagrees with the directory hierarchy. */
function assertCatalogMatchesDirectory(categoryName: string, tools: CatalogTool[]): void {
  const source = readJson<SourceFile>('tools-directory-hierarchy.json');
  const directory = source.categories[categoryName];
  if (!directory) throw new Error(`Hierarchy has no category "${categoryName}".`);

  if (tools.length !== directory.declared_tool_count) {
    throw new Error(
      `Catalog has ${tools.length} tools; directory declares ${directory.declared_tool_count}.`
    );
  }

  const seen = new Set<string>();
  for (const tool of tools) {
    const key = toolNameKey(tool.name);
    if (seen.has(key)) throw new Error(`Duplicate catalog name: ${tool.name}`);
    seen.add(key);
  }

  const byPillar = new Map<string, number>();
  let ungrouped = 0;
  for (const tool of tools) {
    if (!tool.pillar) {
      if (tool.subPillar) throw new Error(`Sub-pillar without pillar: ${tool.name}`);
      ungrouped += 1;
      continue;
    }
    byPillar.set(tool.pillar, (byPillar.get(tool.pillar) ?? 0) + 1);
  }

  const declared = directory.pillars ?? [];
  if (byPillar.size !== declared.length) {
    throw new Error(`Catalog pillars ${byPillar.size}; directory pillars ${declared.length}.`);
  }

  for (const pillar of declared) {
    const actual = byPillar.get(pillar.pillar);
    if (actual == null) throw new Error(`Catalog is missing pillar "${pillar.pillar}".`);
    if (actual !== pillar.declared_cluster_tool_count) {
      throw new Error(
        `"${pillar.pillar}" has ${actual} tools; directory declares ${pillar.declared_cluster_tool_count}.`
      );
    }
    if ((pillar.sub_pillars?.length ?? 0) > 0) {
      const withSub = tools.filter((tool) => tool.pillar === pillar.pillar && tool.subPillar).length;
      if (withSub === 0) {
        throw new Error(`"${pillar.pillar}" declares sub-pillars but the catalog assigns none.`);
      }
    }
  }

  const otherDeclared = (directory.other_topics ?? []).reduce(
    (sum, topic) => sum + (topic.declared_tool_count ?? 0),
    0
  );
  if (ungrouped !== otherDeclared) {
    throw new Error(
      `Catalog leaves ${ungrouped} tools off a pillar; Other topics declare ${otherDeclared}.`
    );
  }
}

async function run(): Promise<void> {
  const categoryName = option('--category');
  const apply = process.argv.includes('--apply');
  if (!categoryName) {
    throw new Error('Pass --category "Everyday Life & Others". Add --apply to write.');
  }

  const catalogName = CATALOG_NAME_BY_MONGO[categoryName] ?? categoryName;
  const mongoName = MONGO_NAME_BY_CATALOG[categoryName] ?? categoryName;
  const catalog = readJson<CatalogTool[]>('tools-catalog.json');
  const tools = catalog.filter((tool) => tool.category === catalogName);
  if (tools.length === 0) throw new Error(`Catalog has no tools in "${catalogName}".`);
  assertCatalogMatchesDirectory(catalogName, tools);

  const connected = await connectDB();
  if (!connected) throw new Error('Failed to connect to MongoDB.');

  try {
    const nodes = new Map<string, ICategory>();
    for (const doc of await Category.find()) {
      nodes.set(placeKey(doc.kind, doc.parent ? String(doc.parent) : null, doc.name), doc);
    }

    const category =
      nodes.get(placeKey('category', null, mongoName)) ??
      nodes.get(placeKey('category', null, categoryName));
    if (!category) {
      const names = [...nodes.values()]
        .filter((node) => node.kind === 'category')
        .map((node) => node.name)
        .sort();
      throw new Error(
        `Mongo has no category "${mongoName}". Categories: ${names.join(' | ')}`
      );
    }

    const pillarNames = [...new Set(tools.map((tool) => tool.pillar).filter((name): name is string => Boolean(name)))];
    const createdNodes: string[] = [];
    for (const name of pillarNames) {
      if (nodes.get(placeKey('pillar', category.id, name))) continue;
      if (!apply) {
        createdNodes.push(`pillar ${name}`);
        continue;
      }
      await ensureNode({ name, kind: 'pillar', parent: category, nodes });
      createdNodes.push(`pillar ${name}`);
    }

    const wanted = [];
    for (const tool of tools) {
      let pillar: ICategory | null = null;
      if (tool.pillar) {
        pillar = nodes.get(placeKey('pillar', category.id, tool.pillar)) ?? null;
        if (!pillar && apply) throw new Error(`Mongo is missing pillar "${tool.pillar}".`);
      }
      let sub: ICategory | null = null;
      if (tool.subPillar) {
        if (!tool.pillar) throw new Error(`Sub-pillar without pillar: ${tool.name}`);
        if (pillar) {
          sub = nodes.get(placeKey('sub_pillar', pillar.id, tool.subPillar)) ?? null;
          if (!sub && apply) {
            sub = await ensureNode({ name: tool.subPillar, kind: 'sub_pillar', parent: pillar, nodes });
            createdNodes.push(`sub-pillar ${tool.subPillar}`);
          } else if (!sub) {
            createdNodes.push(`sub-pillar ${tool.subPillar}`);
          }
        } else if (!apply) {
          createdNodes.push(`sub-pillar ${tool.subPillar}`);
        }
      }
      wanted.push({
        name: tool.name,
        nameKey: toolNameKey(tool.name),
        pillarName: tool.pillar,
        subName: tool.subPillar,
        categoryId: String(category._id),
        pillarId: pillar ? String(pillar._id) : null,
        subPillarId: sub ? String(sub._id) : null,
        pillarRef: (pillar?._id ?? null) as Types.ObjectId | null,
        subRef: (sub?._id ?? null) as Types.ObjectId | null,
      });
    }

    const exactKeys = wanted.map((tool) => tool.nameKey);
    const existing = await Tool.find({
      $or: [{ nameKey: { $in: exactKeys } }, { category: category._id }],
    })
      .select('name nameKey category pillar subPillar')
      .lean();
    const byKey = new Map(existing.map((tool) => [tool.nameKey, tool]));
    const byLoose = new Map<string, typeof existing>();
    for (const row of existing) {
      const key = looseKey(row.name);
      const list = byLoose.get(key) ?? [];
      list.push(row);
      byLoose.set(key, list);
    }
    const claimed = new Set<string>();

    const missing: string[] = [];
    const ops: {
      updateOne: {
        filter: { nameKey: string };
        update: {
          $set: {
            category: Types.ObjectId;
            pillar: Types.ObjectId | null;
            subPillar: Types.ObjectId | null;
          };
        };
      };
    }[] = [];
    let already = 0;
    let pending = 0;
    let categoryMoves = 0;
    const pillarChanges = new Map<string, number>();
    const samples: string[] = [];

    for (const tool of wanted) {
      let row = byKey.get(tool.nameKey) ?? null;
      if (!row) {
        const candidates = (byLoose.get(looseKey(tool.name)) ?? []).filter(
          (candidate) => !claimed.has(candidate.nameKey)
        );
        row = candidates.length === 1 ? candidates[0] : null;
      }
      if (!row) {
        missing.push(tool.name);
        continue;
      }
      claimed.add(row.nameKey);
      const categoryId = row.category ? String(row.category) : null;
      const pillarId = row.pillar ? String(row.pillar) : null;
      const subPillarId = row.subPillar ? String(row.subPillar) : null;
      const placed =
        (!tool.pillarName || tool.pillarId !== null) &&
        (!tool.subName || tool.subPillarId !== null) &&
        categoryId === tool.categoryId &&
        pillarId === tool.pillarId &&
        subPillarId === tool.subPillarId;
      if (placed) {
        already += 1;
        continue;
      }
      if (categoryId !== tool.categoryId) categoryMoves += 1;
      if (samples.length < 12) {
        const next = [tool.pillarName, tool.subName].filter(Boolean).join(' / ') || 'category only';
        samples.push(`${tool.name} → ${next}`);
      }
      if ((tool.pillarName && !tool.pillarRef) || (tool.subName && !tool.subRef)) {
        pending += 1;
        const label = [tool.pillarName, tool.subName].filter(Boolean).join(' / ') || '(category only)';
        pillarChanges.set(label, (pillarChanges.get(label) ?? 0) + 1);
        continue;
      }
      const label = tool.pillarName ?? '(category only)';
      pillarChanges.set(label, (pillarChanges.get(label) ?? 0) + 1);
      ops.push({
        updateOne: {
          filter: { nameKey: row.nameKey },
          update: {
            $set: {
              category: category._id,
              pillar: tool.pillarRef,
              subPillar: tool.subRef,
            },
          },
        },
      });
    }

    const nodeList = [...new Set(createdNodes)];
    if (nodeList.length) {
      console.log(`${apply ? 'Created' : 'Will create'} ${nodeList.length} taxonomy nodes.`);
    }
    console.log(
      `${category.name} ← ${catalogName}: ${tools.length} catalog tools, ${already} already linked, ${ops.length + pending} to update, ${missing.length} missing in Mongo.`
    );
    if (categoryMoves) console.log(`${categoryMoves} of the updates also move the category.`);
    for (const line of samples) console.log(`  ${line}`);
    for (const [label, count] of [...pillarChanges.entries()].sort((a, b) => a[0].localeCompare(b[0]))) {
      console.log(`  ${count} → ${label}`);
    }
    const linkedByPillar = new Map<string, number>();
    for (const tool of wanted) {
      if (missing.includes(tool.name)) continue;
      const label = tool.pillarName ?? '(category only)';
      linkedByPillar.set(label, (linkedByPillar.get(label) ?? 0) + 1);
    }
    const declaredByPillar = new Map<string, number>();
    for (const tool of tools) {
      const label = tool.pillar ?? '(category only)';
      declaredByPillar.set(label, (declaredByPillar.get(label) ?? 0) + 1);
    }
    console.log('Pillar check (linked / directory):');
    for (const [label, declared] of [...declaredByPillar.entries()].sort((a, b) => a[0].localeCompare(b[0]))) {
      const linked = linkedByPillar.get(label) ?? 0;
      console.log(`  ${linked === declared ? 'OK' : 'SHORT'} ${linked}/${declared} ${label}`);
    }
    if (missing.length) {
      console.log('Not in Mongo, so they were not created:');
      for (const name of missing) console.log(`  ${name}`);
    }
    if (!apply) {
      if (ops.length > 0 || pending > 0) {
        console.log('Dry run. Re-run with --apply to write category, pillar, and subPillar only.');
      } else {
        console.log('Nothing to update.');
      }
      return;
    }
    if (ops.length === 0) {
      console.log('Nothing to update.');
      return;
    }

    for (let index = 0; index < ops.length; index += 400) {
      await Tool.bulkWrite(ops.slice(index, index + 400), { ordered: false, timestamps: false });
    }
    console.log(`Linked ${ops.length} tools. isActive, indexable, and copy were left unchanged.`);
  } finally {
    await disconnectDB();
  }
}

run().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
