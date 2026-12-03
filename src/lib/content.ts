import { getCollection, type CollectionEntry } from 'astro:content';
import authors from '../data/authors.json';
import categories from '../data/categories.json';
import locations from '../data/locations.json';
import { SITE } from '../data/site';

export type Publication = CollectionEntry<'publications'>;
export type Author = (typeof authors)[number];
export type Category = (typeof categories)[number];
export type Location = (typeof locations)[number];

export const site = SITE;
export const allAuthors = authors;
export const allCategories = categories;
export const allLocations = locations;

export const authorById = new Map(authors.map((author) => [author.id, author]));
export const categoryById = new Map(categories.map((category) => [category.id, category]));
export const locationById = new Map(locations.map((location) => [location.id, location]));

const now = new Date();

export function isPublished(entry: Publication): boolean {
  return !entry.data.draft && entry.data.publishedAt <= now;
}

export async function getPublished(): Promise<Publication[]> {
  const entries = await getCollection('publications');
  return entries
    .filter(isPublished)
    .sort(
      (a, b) =>
        b.data.publishedAt.valueOf() - a.data.publishedAt.valueOf() || a.id.localeCompare(b.id),
    );
}

export function ofType(entries: Publication[], type: Publication['data']['contentType']) {
  return entries.filter((entry) => entry.data.contentType === type);
}

export function authorsOf(entry: Publication): Author[] {
  return entry.data.authors
    .map((id) => authorById.get(id))
    .filter((author): author is Author => Boolean(author));
}

export function categoryOf(entry: Publication): Category | undefined {
  return entry.data.category ? categoryById.get(entry.data.category) : undefined;
}

export function locationsOf(entry: Publication): Location[] {
  return entry.data.locations
    .map((id) => locationById.get(id))
    .filter((location): location is Location => Boolean(location));
}

export function entriesAtLocation(entries: Publication[], locationId: string): Publication[] {
  return entries.filter((entry) => entry.data.locations.includes(locationId));
}

export function publicationUrl(entry: Publication): string {
  if (entry.data.contentType === 'final-conclusion') return '/about#conclusion';
  if (entry.data.contentType === 'critical-analysis' || entry.data.contentType === 'editorial') {
    return `/articles/${entry.id}`;
  }
  return `/reflections/${entry.id}`;
}

export function authorUrl(author: Author): string {
  return `/authors/${author.id}`;
}

export function categoryUrl(category: Category): string {
  return `/articles/category/${category.id}`;
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

export function formatIso(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export function byline(entry: Publication): string {
  const names = authorsOf(entry).map((author) => author.name);
  if (names.length <= 1) return names[0] ?? 'Staff';
  return `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`;
}

export function contentLabel(entry: Publication): string {
  switch (entry.data.contentType) {
    case 'critical-analysis':
      return categoryOf(entry)?.label ?? 'Critical analysis';
    case 'editorial':
      return 'Group editorial';
    case 'academic-reflection':
      return 'Academic reflection';
    case 'literary-encounter':
      return `Literary encounter · Option ${entry.data.encounterOption}`;
    case 'final-conclusion':
      return 'Final conclusion';
  }
}
