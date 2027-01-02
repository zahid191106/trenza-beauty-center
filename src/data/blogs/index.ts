import beautyIsNatural from './posts/beauty-is-natural';
import ultimateSkincareRoutine from './posts/ultimate-skincare-routine';
import ladiesSalonAlNahyanZone1 from './posts/ladies-salon-al-nahyan-zone-1-abu-dhabi';
import beautySalonNearAlWahdaMall from './posts/beauty-salon-near-al-wahda-mall-abu-dhabi';
import type { BlogPost } from './types';

export type { BlogContentBlock, BlogPost } from './types';

const POSTS: BlogPost[] = [beautyIsNatural, ultimateSkincareRoutine, ladiesSalonAlNahyanZone1, beautySalonNearAlWahdaMall];
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const WORD_PATTERN = /[\p{L}\p{N}]+(?:[’'-][\p{L}\p{N}]+)*/gu;

export function getBlogWordCount(post: BlogPost): number {
  const words: string[] = [];

  for (const block of post.content) {
    switch (block.type) {
      case 'heading':
      case 'paragraph':
      case 'quote':
        words.push(block.text);
        break;
      case 'bulletList':
      case 'numberList':
        words.push(...block.items);
        break;
      case 'table':
        words.push(...block.headers, ...block.rows.flat());
        break;
    }
  }

  return words.join(' ').match(WORD_PATTERN)?.length ?? 0;
}

export function getBlogReadTime(post: BlogPost): number {
  return Math.max(1, Math.ceil(getBlogWordCount(post) / 200));
}

function validatePosts(): void {
  const seenSlugs = new Set<string>();

  for (const post of POSTS) {
    if (!SLUG_PATTERN.test(post.slug)) {
      throw new Error(`Blog slug "${post.slug}" must use lowercase kebab-case.`);
    }
    if (seenSlugs.has(post.slug)) {
      throw new Error(`Duplicate blog slug "${post.slug}".`);
    }
    seenSlugs.add(post.slug);

    if (!Number.isFinite(Date.parse(post.publishedAt))) {
      throw new Error(`Blog "${post.slug}" has an invalid publishedAt date.`);
    }

    for (const block of post.content) {
      if (
        block.type === 'table' &&
        block.rows.some((row) => row.length !== block.headers.length)
      ) {
        throw new Error(`Blog "${post.slug}" has a table row with a mismatched column count.`);
      }
    }

  }
}

export function getAllBlogs(): BlogPost[] {
  validatePosts();

  return POSTS.filter((post) => post.published).sort((first, second) =>
    second.publishedAt.localeCompare(first.publishedAt)
  );
}

export function getBlogBySlug(slug: string): BlogPost | null {
  validatePosts();
  return POSTS.find((post) => post.published && post.slug === slug) ?? null;
}
