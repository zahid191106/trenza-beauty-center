import Link from 'next/link';
import { ArrowLeft, BookOpen } from 'lucide-react';

export default function BlogNotFound() {
  return (
    <main className="relative isolate flex min-h-[calc(100vh-18rem)] items-center justify-center overflow-hidden px-4 py-16 sm:px-6">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.85),transparent_38%),radial-gradient(circle_at_bottom_right,rgba(201,65,140,0.12),transparent_34%)]"
      />
      <section className="w-full max-w-xl rounded-[28px] border border-white/70 bg-white/70 px-6 py-12 text-center shadow-[0_24px_70px_rgba(190,64,142,0.14)] sm:px-12">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-pink-color/50 bg-light-color/80 text-dark-pink">
          <BookOpen className="h-7 w-7" />
        </div>
        <p className="font-logo-sub text-[10px] font-bold uppercase tracking-[0.24em] text-dark-pink">
          Story not found
        </p>
        <h1 className="mt-3 font-logo text-3xl font-normal text-neutral-900 sm:text-4xl">
          This page has turned.
        </h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-neutral-600">
          That article may have moved or is not published yet. Browse the
          journal to find another story.
        </p>
        <Link
          href="/blog"
          className="mt-7 inline-flex items-center gap-2 rounded-tl-[18px] rounded-br-[18px] rounded-tr-[4px] rounded-bl-[4px] bg-dark-pink px-6 py-3.5 text-xs font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-dark-pink-hover"
        >
          <ArrowLeft className="h-4 w-4" />
          Explore the journal
        </Link>
      </section>
    </main>
  );
}
