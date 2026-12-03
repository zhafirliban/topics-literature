/**
 * Content gate for the Literary Hub.
 * Validates cross-references, enums, dates and coordinate ranges before the
 * Astro build runs. Exits non-zero so a broken reference blocks deployment.
 */
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { parse } from 'yaml';

const root = new URL('..', import.meta.url).pathname;
const contentDir = join(root, 'src/content/publications');
const dataDir = join(root, 'src/data');

const readJson = async (file) => JSON.parse(await readFile(join(dataDir, file), 'utf8'));
const [authors, categories, locations] = await Promise.all([
  readJson('authors.json'),
  readJson('categories.json'),
  readJson('locations.json'),
]);

const TYPES = new Set([
  'critical-analysis',
  'academic-reflection',
  'literary-encounter',
  'editorial',
  'final-conclusion',
]);
const authorIds = new Set(authors.map((a) => a.id));
const categoryIds = new Set(categories.map((c) => c.id));
const locationIds = new Set(locations.map((l) => l.id));
const slugs = new Set();
const errors = [];
const warnings = [];
const today = new Date();

const files = (await readdir(contentDir)).filter((f) => f.endsWith('.md'));

for (const file of files) {
  const raw = await readFile(join(contentDir, file), 'utf8');
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) {
    errors.push(`${file}: missing frontmatter block`);
    continue;
  }
  let data;
  try {
    data = parse(match[1]);
  } catch (error) {
    errors.push(`${file}: invalid YAML (${error.message})`);
    continue;
  }

  const slug = file.replace(/\.md$/, '');
  if (slugs.has(slug)) errors.push(`${file}: duplicate slug “${slug}”`);
  slugs.add(slug);

  if (!TYPES.has(data.contentType)) errors.push(`${file}: unknown contentType “${data.contentType}”`);
  if (!data.title || !data.description) errors.push(`${file}: title and description are required`);

  for (const id of data.authors ?? []) {
    if (!authorIds.has(id)) errors.push(`${file}: unknown author id “${id}”`);
  }
  if (!Array.isArray(data.authors) || data.authors.length === 0) errors.push(`${file}: at least one author is required`);
  if (['academic-reflection', 'literary-encounter'].includes(data.contentType) && data.authors?.length !== 1) {
    errors.push(`${file}: individual pieces must have exactly one author`);
  }

  if (data.category && !categoryIds.has(data.category)) {
    errors.push(`${file}: unknown category id “${data.category}”`);
  }
  if (data.contentType === 'critical-analysis' && !data.category) {
    errors.push(`${file}: critical analyses require a category`);
  }
  if (data.contentType === 'critical-analysis' && !(data.courseModules ?? []).length) {
    errors.push(`${file}: critical analyses require at least one course module`);
  }
  for (const id of data.courseModules ?? []) {
    if (!categoryIds.has(id)) errors.push(`${file}: unknown course module “${id}”`);
  }

  for (const id of data.locations ?? []) {
    if (!locationIds.has(id)) errors.push(`${file}: unknown location id “${id}”`);
  }
  if (new Set(data.locations ?? []).size !== (data.locations ?? []).length) {
    errors.push(`${file}: duplicate location reference`);
  }

  if (data.contentType === 'literary-encounter' && !['A', 'B'].includes(data.encounterOption)) {
    errors.push(`${file}: literary encounters require encounterOption A or B`);
  }

  const published = data.publishedAt ? new Date(data.publishedAt) : null;
  if (!published || Number.isNaN(published.valueOf())) errors.push(`${file}: invalid publishedAt`);
  if (published && data.updatedAt && new Date(data.updatedAt) < published) {
    errors.push(`${file}: updatedAt is earlier than publishedAt`);
  }
  if (!data.draft && published > today) errors.push(`${file}: publishedAt is in the future; keep it draft`);
  if (data.coverImage && !data.alt) warnings.push(`${file}: coverImage without alt text`);
}

for (const loc of locations) {
  if (!(loc.lat >= -90 && loc.lat <= 90)) errors.push(`locations: ${loc.id} latitude out of range`);
  if (!(loc.lng >= -180 && loc.lng <= 180)) errors.push(`locations: ${loc.id} longitude out of range`);
  if (!loc.context || !loc.source) errors.push(`locations: ${loc.id} needs context and source`);
}

const featured = [];
for (const file of files) {
  const raw = await readFile(join(contentDir, file), 'utf8');
  const data = parse(raw.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '');
  if (data?.featured) featured.push({ file, type: data.contentType });
}
if (featured.length !== 1) errors.push(`exactly one publication must be featured (found ${featured.length})`);
for (const item of featured) {
  if (item.type !== 'editorial') errors.push(`${item.file}: only an editorial may be featured`);
}

for (const warning of warnings) console.warn(`warn  ${warning}`);
if (errors.length) {
  for (const error of errors) console.error(`error ${error}`);
  console.error(`\n${errors.length} content error(s). Build blocked.`);
  process.exit(1);
}
console.log(`Content OK: ${files.length} publications, ${authors.length} authors, ${categories.length} categories, ${locations.length} locations.`);
