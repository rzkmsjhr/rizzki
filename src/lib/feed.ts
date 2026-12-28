/**
 * Bilingual feed entries from Keystatic `feed` collection (src/content/feed/*.json).
 * Drafts are hidden in production builds.
 */
import { reader } from './keystatic';
import { getSiteEnv } from './site';
import { localizedPath, type FeedKind, type Locale } from './i18n';

export interface FeedEntry {
  slug: string;
  kind: FeedKind;
  publishedAt: string;
  tags: string[];
  pinned: boolean;
  draft: boolean;
  externalUrl: string;
  title: string;
  summary: string;
  body: string;
  url: string;
  readingMinutes: number;
}

export type FeedBlock =
  | { type: 'heading'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'paragraph'; text: string };

const showDrafts = () => getSiteEnv() !== 'production';

export function estimateReadingMinutes(text: string): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 210));
}

export function formatFeedDate(date: string | null | undefined, locale: Locale): string {
  if (!date) return '';
  const langTag = locale === 'id' ? 'id-ID' : 'en-US';
  return new Date(`${date}T00:00:00Z`).toLocaleDateString(langTag, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

/**
 * Parse plain-text CMS body into safe structured blocks (headings, bullet lists,
 * paragraphs) so Astro templates escape every character with zero raw HTML injection.
 */
export function parseFeedBlocks(body: string): FeedBlock[] {
  const blocks: FeedBlock[] = [];
  const chunks = body.replace(/\r\n/g, '\n').split(/\n{2,}/);
  for (const raw of chunks) {
    const trimmed = raw.trim();
    if (!trimmed) continue;
    const lines = trimmed.split('\n').map((l) => l.trim()).filter(Boolean);
    if (lines.length === 1 && lines[0].startsWith('## ')) {
      blocks.push({ type: 'heading', text: lines[0].slice(3).trim() });
    } else if (lines.every((l) => l.startsWith('- '))) {
      blocks.push({ type: 'list', items: lines.map((l) => l.slice(2).trim()) });
    } else {
      blocks.push({ type: 'paragraph', text: lines.join(' ') });
    }
  }
  return blocks;
}

function toFeedEntry(
  slug: string,
  entry: NonNullable<Awaited<ReturnType<typeof reader.collections.feed.read>>>,
  locale: Locale
): FeedEntry {
  const localized = locale === 'id' ? entry.id : entry.en;
  const fallback = locale === 'id' ? entry.en : entry.id;
  const title = localized.title || fallback.title || slug;
  const summary = localized.summary || fallback.summary || '';
  const body = localized.body || fallback.body || '';
  const kind = entry.kind as FeedKind;
  return {
    slug,
    kind,
    publishedAt: entry.publishedAt || '',
    tags: [...(entry.tags ?? [])].filter((t): t is string => Boolean(t?.trim())).map((t) => t.trim()),
    pinned: Boolean(entry.pinned),
    draft: Boolean(entry.draft),
    externalUrl: (entry.externalUrl ?? '').trim(),
    title,
    summary,
    body,
    url: localizedPath(`/feed/${slug}/`, locale),
    readingMinutes: estimateReadingMinutes(`${summary} ${body}`),
  };
}

export async function getAllFeedEntries(locale: Locale): Promise<FeedEntry[]> {
  try {
    const entries = await reader.collections.feed.all();
    return entries
      .filter(({ entry }) => showDrafts() || !entry.draft)
      .map(({ slug, entry }) => toFeedEntry(slug, entry, locale))
      .sort((a, b) => {
        if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
        return b.publishedAt.localeCompare(a.publishedAt) || a.title.localeCompare(b.title);
      });
  } catch (error) {
    console.error('Error reading feed entries:', error);
    return [];
  }
}

export async function getFeedEntry(slug: string, locale: Locale): Promise<FeedEntry | null> {
  try {
    const entry = await reader.collections.feed.read(slug);
    if (!entry || (entry.draft && !showDrafts())) return null;
    return toFeedEntry(slug, entry, locale);
  } catch (error) {
    console.error(`Error reading feed entry ${slug}:`, error);
    return null;
  }
}

export function getFeedTags(entries: FeedEntry[]): string[] {
  const set = new Set<string>();
  for (const entry of entries) {
    for (const tag of entry.tags) set.add(tag);
  }
  return [...set].sort((a, b) => a.localeCompare(b));
}
