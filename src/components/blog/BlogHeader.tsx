import Image from 'next/image';
import type { BlogPost } from '@/data/blogs/types';
import { getBlogWordCount } from '@/data/blogs';

export default function BlogHeader({ post }: { post: BlogPost }) {
  const wordCount = getBlogWordCount(post);
  const readingTime = Math.max(1, Math.ceil(wordCount / 200));
  const publishedDate = new Date(post.publishedAt).toLocaleDateString('en-US', {
    dateStyle: 'long',
    timeZone: 'UTC',
  });

  return (
    <header className="mx-auto max-w-4xl">
      <div className="mb-6 text-center">
        <p className="font-logo-sub text-[10px] font-bold uppercase tracking-[0.24em] text-dark-pink sm:text-xs">
          {post.category}
        </p>
        <h1 className="mt-3 text-3xl font-normal leading-tight text-neutral-900 sm:text-4xl lg:text-5xl">
          {post.title}
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-neutral-600 sm:text-base">
          {post.excerpt}
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-xs text-neutral-600">
          <span className="inline-flex items-center gap-2">
            <span className="relative h-9 w-9 overflow-hidden rounded-full border border-pink-color/40 bg-light-color">
              <Image
                src={post.authorAvatar}
                alt=""
                fill
                sizes="36px"
                className="object-cover object-top"
              />
            </span>
            <span className="font-bold uppercase tracking-[0.08em] text-neutral-700">
              {post.authorName}
            </span>
          </span>
          <time dateTime={post.publishedAt}>{publishedDate}</time>
          <span>{readingTime} min read</span>
          <span>{wordCount.toLocaleString()} words</span>
        </div>
      </div>

      <div className="relative mb-9 aspect-[16/9] overflow-hidden rounded-[24px] border border-pink-color/30 bg-light-color shadow-[0_20px_55px_rgba(190,64,142,0.14)] sm:mb-12 sm:rounded-[32px]">
        <Image
          src={post.image}
          alt={post.imageAlt}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 896px"
          className="object-cover"
        />
      </div>
    </header>
  );
}
