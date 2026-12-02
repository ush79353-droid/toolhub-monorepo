/**
 * Stores one creator and one or two reviewers on every tool in Health & Fitness,
 * Conversion & Units, or Everyday Life & Others.
 *
 * People come from that category's spreadsheet and are matched by designation.
 * A second run writes the same rows because the reviewer count is fixed from the slug.
 *
 * Usage (from backend/):
 *   npm run tools:seed-health-contributors -- --self-check
 *   npm run tools:seed-health-contributors -- --dry-run
 *   npm run tools:seed-conversion-contributors -- --dry-run
 *   npm run tools:seed-everyday-contributors -- --dry-run
 */
import fs from 'node:fs';
import path from 'node:path';
import { connectDB, disconnectDB } from '../config/database';
import { Category } from '../modules/categories/category.model';
import { Tool } from '../modules/tools/tool.model';
import { assignContributors, readPeople, type Person, type ToolRow, type TopicRule } from './contributor-seed';

interface Profile {
  id: string;
  categoryName: string;
  fileName: string;
  topics: readonly TopicRule[];
  general: RegExp;
}

const PROFILES: Record<string, Profile> = {
  health: {
    id: 'health',
    categoryName: 'Health & Fitness',
    fileName: 'Health & Fitness.xlsx',
    general: /\b(dietitian|nutrition|trainer|fitness|coach|therap|health|exercise)\b/i,
    topics: [
      {
        id: 'pregnancy',
        tool: /\b(pregnan|due date|ovulation|conception|fertil|gestation)\b/i,
        person: /\b(dietitian|nutrition|wellness coach|health)\b/i,
      },
      {
        id: 'dosage',
        tool: /\b(dosage|dose|medication|drug|pill|mg|mcg)\b/i,
        person: /\b(dietitian|nutrition|health|wellness)\b/i,
      },
      {
        id: 'nutrition',
        tool: /\b(calorie|bmr|tdee|macro|protein|diet|vitamin|nutrition|food)\b/i,
        person: /\b(dietitian|nutrition)\b/i,
      },
      {
        id: 'rehab',
        tool: /\b(injur|pain|rehab|physical therapy|range of motion|orthopedic)\b/i,
        person: /\b(physical therapy|dpt|sports medicine|orthopedic)\b/i,
      },
      {
        id: 'fitness',
        tool: /\b(bmi|body fat|weight|lean|workout|exercise|pace|running|heart rate|one rep|calorie burn)\b/i,
        person: /\b(trainer|fitness|strength|exercise physiologist|conditioning)\b/i,
      },
    ],
  },
  conversion: {
    id: 'conversion',
    categoryName: 'Conversion & Units',
    fileName: 'Conversion Units.xlsx',
    general: /\b(engineer|surveyor|physics|metrology|calibration|mathematics|math)\b/i,
    topics: [
      {
        id: 'auto',
        tool: /\b(car|vehicle|mpg|fuel|tire|engine|horsepower|automotive|mileage)\b/i,
        person: /\b(automotive|mechanical)\b/i,
      },
      {
        id: 'electrical',
        tool: /\b(watt|amp|volt|ohm|electric|kilowatt|power)\b/i,
        person: /\b(electrical|power systems)\b/i,
      },
      {
        id: 'pressure',
        tool: /\b(psi|atm|pascal|pressure|bar|torr)\b/i,
        person: /\b(metrology|calibration|instrumentation|measurement)\b/i,
      },
      {
        id: 'physics',
        tool: /\b(temperature|celsius|fahrenheit|kelvin|joule|newton|force|speed|energy)\b/i,
        person: /\b(physics|mathematics|math)\b/i,
      },
      {
        id: 'construction',
        tool: /\b(concrete|lumber|board|drywall|paint|roof|acre|square|cubic|gallon|feet|meter|yard|inch|mile|area|volume|length)\b/i,
        person: /\b(civil|quantity surveyor|building surveyor|estimator)\b/i,
      },
    ],
  },
  everyday: {
    id: 'everyday',
    categoryName: 'Everyday Life & Others',
    fileName: 'Everyday Life Others.xlsx',
    general: /\b(designer|travel|writer|author|blogger|recruiter|human resources|content)\b/i,
    topics: [
      {
        id: 'home',
        tool: /\b(room|paint|furniture|curtain|rug|floor|wallpaper|interior|sewing|fabric|clothing|shoe|ring|home)\b/i,
        person: /\b(interior designer)\b/i,
      },
      {
        id: 'travel',
        tool: /\b(trip|travel|flight|hotel|vacation|timezone|mileage|distance|gas)\b/i,
        person: /\b(travel|tour|hospitality)\b/i,
      },
      {
        id: 'writing',
        tool: /\b(gpa|grade|book|reading|school|essay|word)\b/i,
        person: /\b(writer|author|blogger|journalist|content)\b/i,
      },
      {
        id: 'work',
        tool: /\b(salary|resume|job|overtime|office|productivity|tip)\b/i,
        person: /\b(recruiter|human resources|talent|hr)\b/i,
      },
    ],
  },
};

function arg(flag: string): string | undefined {
  const index = process.argv.indexOf(flag);
  if (index === -1) return undefined;
  return process.argv[index + 1];
}

function hasFlag(flag: string): boolean {
  return process.argv.includes(flag);
}

function profileFromArgs(): Profile {
  const id = arg('--profile');
  const profile = id ? PROFILES[id] : undefined;
  if (!profile) throw new Error('Pass --profile health, --profile conversion, or --profile everyday.');
  return profile;
}

function selfCheck(): void {
  const health = PROFILES.health;
  const conversion = PROFILES.conversion;
  const everyday = PROFILES.everyday;
  if (!health || !conversion || !everyday) throw new Error('profiles');

  const healthPeople: Person[] = [
    { name: 'Diet Person', linkedInUrl: 'https://www.linkedin.com/in/diet', designation: 'Registered Dietitian', about: 'Nutrition.' },
    { name: 'Trainer', linkedInUrl: 'https://www.linkedin.com/in/trainer', designation: 'Certified Personal Trainer', about: 'Fitness coaching.' },
    { name: 'Therapist', linkedInUrl: 'https://www.linkedin.com/in/pt', designation: 'Doctor of Physical Therapy', about: 'Sports rehab.' },
  ];
  const healthRows = assignContributors(
    [
      { name: 'Calorie Calculator', slug: 'calorie-calculator' },
      { name: 'BMI Calculator', slug: 'bmi-calculator' },
      { name: 'Injury Rehab Calculator', slug: 'injury-rehab-calculator' },
    ],
    healthPeople,
    health.topics,
    health.general
  );
  const bySlug = new Map(healthRows.map((row) => [row.slug, row]));
  if (!/dietitian/i.test(bySlug.get('calorie-calculator')?.creator.designation ?? '')) throw new Error('calorie creator');
  if (!/trainer/i.test(bySlug.get('bmi-calculator')?.creator.designation ?? '')) throw new Error('bmi creator');
  if (!/physical therapy/i.test(bySlug.get('injury-rehab-calculator')?.creator.designation ?? '')) throw new Error('rehab creator');

  const conversionPeople: Person[] = [
    { name: 'Auto', linkedInUrl: 'https://www.linkedin.com/in/auto', designation: 'Automotive Engineer', about: 'Vehicles.' },
    { name: 'Civil', linkedInUrl: 'https://www.linkedin.com/in/civil', designation: 'Civil Engineer; Quantity Surveyor', about: 'Construction.' },
    { name: 'Physics', linkedInUrl: 'https://www.linkedin.com/in/physics', designation: 'Physics Lecturer', about: 'Temperature and energy.' },
  ];
  const conversionRows = assignContributors(
    [
      { name: 'MPG Calculator', slug: 'mpg-calculator' },
      { name: 'Concrete Calculator', slug: 'concrete-calculator' },
      { name: 'Celsius Converter', slug: 'celsius-converter' },
    ],
    conversionPeople,
    conversion.topics,
    conversion.general
  );
  const conversionBySlug = new Map(conversionRows.map((row) => [row.slug, row]));
  if (!/automotive/i.test(conversionBySlug.get('mpg-calculator')?.creator.designation ?? '')) throw new Error('mpg creator');
  if (!/civil/i.test(conversionBySlug.get('concrete-calculator')?.creator.designation ?? '')) throw new Error('concrete creator');
  if (!/physics/i.test(conversionBySlug.get('celsius-converter')?.creator.designation ?? '')) throw new Error('celsius creator');

  const lifePeople: Person[] = [
    { name: 'Designer', linkedInUrl: 'https://www.linkedin.com/in/designer', designation: 'Interior Designer', about: 'Rooms.' },
    { name: 'Traveler', linkedInUrl: 'https://www.linkedin.com/in/travel', designation: 'Travel Consultant', about: 'Trips.' },
    { name: 'Recruiter', linkedInUrl: 'https://www.linkedin.com/in/hr', designation: 'Human Resources Professional', about: 'Hiring.' },
  ];
  const lifeRows = assignContributors(
    [
      { name: 'Room Paint Calculator', slug: 'room-paint-calculator' },
      { name: 'Trip Cost Calculator', slug: 'trip-cost-calculator' },
      { name: 'Overtime Calculator', slug: 'overtime-calculator' },
    ],
    lifePeople,
    everyday.topics,
    everyday.general
  );
  const lifeBySlug = new Map(lifeRows.map((row) => [row.slug, row]));
  if (!/interior/i.test(lifeBySlug.get('room-paint-calculator')?.creator.designation ?? '')) throw new Error('paint creator');
  if (!/travel/i.test(lifeBySlug.get('trip-cost-calculator')?.creator.designation ?? '')) throw new Error('trip creator');
  if (!/human resources/i.test(lifeBySlug.get('overtime-calculator')?.creator.designation ?? '')) throw new Error('overtime creator');

  for (const row of [...healthRows, ...conversionRows, ...lifeRows]) {
    if (row.reviewers.length < 1 || row.reviewers.length > 2) throw new Error('reviewer count');
    if (row.reviewers.some((person) => person.linkedInUrl === row.creator.linkedInUrl)) throw new Error('creator is reviewer');
  }

  for (const profile of [health, conversion, everyday]) {
    const filePath = path.join(process.cwd(), '..', profile.fileName);
    if (!fs.existsSync(filePath)) continue;
    const people = readPeople(filePath);
    if (people.length < 10) throw new Error(`${profile.fileName} has too few people.`);
  }
  console.log('category contributor seed self-check ok');
}

async function run(): Promise<void> {
  if (hasFlag('--self-check')) {
    selfCheck();
    return;
  }

  const profile = profileFromArgs();
  const filePath = path.resolve(arg('--file') || path.join(process.cwd(), '..', profile.fileName));
  const dryRun = hasFlag('--dry-run');
  const people = readPeople(filePath);

  const connected = await connectDB();
  if (!connected) {
    console.error('Failed to connect to MongoDB.');
    process.exit(1);
  }

  try {
    const categoryName = arg('--category') || profile.categoryName;
    const category = await Category.findOne({ kind: 'category', name: categoryName }).select('name slug');
    if (!category) throw new Error(`Category "${categoryName}" was not found.`);

    const tools = await Tool.find({ category: category._id }).select('name slug').sort({ slug: 1 }).lean<ToolRow[]>();
    if (tools.length === 0) throw new Error(`No tools found in ${category.name}.`);

    const assignments = assignContributors(tools, people, profile.topics, profile.general);
    const bad = assignments.filter(
      (row) =>
        row.reviewers.length < 1 ||
        row.reviewers.length > 2 ||
        row.reviewers.some((person) => person.linkedInUrl === row.creator.linkedInUrl)
    );
    if (bad.length > 0) throw new Error('Assignment failed the one-creator and one-or-two-reviewer rule.');

    const oneReviewer = assignments.filter((row) => row.reviewers.length === 1).length;
    const topics = new Map<string, number>();
    for (const row of assignments) topics.set(row.topic, (topics.get(row.topic) ?? 0) + 1);

    console.log(`${category.name}: ${assignments.length} tools, ${people.length} people.`);
    console.log(`Reviewers: ${oneReviewer} tools with 1, ${assignments.length - oneReviewer} tools with 2.`);
    console.log(`Topics: ${[...topics.entries()].map(([id, count]) => `${id} ${count}`).join(', ')}`);

    if (dryRun) {
      console.log('Dry run. No documents were updated.');
      return;
    }

    const result = await Tool.bulkWrite(
      assignments.map((row) => ({
        updateOne: {
          filter: { slug: row.slug, category: category._id },
          update: { $set: { creator: row.creator, reviewers: row.reviewers } },
        },
      }))
    );
    console.log(`Updated ${result.modifiedCount} tools (${result.matchedCount} matched).`);
  } finally {
    await disconnectDB();
  }
}

run().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
