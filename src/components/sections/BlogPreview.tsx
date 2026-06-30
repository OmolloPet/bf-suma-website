import Link from 'next/link';
import type { BlogPost } from '@/lib/sanity';

export default function BlogPreview({ posts }: { posts: BlogPost[] }) {
  if (!posts.length) return null;

  return (
    <section className="px-6 py-16">
      <div className="mx-auto max-w-7xl">
        <p className="mb-2 font-accent text-xs font-bold uppercase tracking-widest text-teal">
          From the Blog
        </p>
        <h2 className="mb-10 font-display text-3xl font-bold md:text-4xl">Health & Wellness</h2>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {posts.slice(0, 3).map((post) => (
            <Link
              key={post._id}
              href={`/blog/${post.slug.current}`}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-teal/30"
            >
              <span className="mb-2 inline-block rounded-full bg-teal/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-teal">
                {post.category}
              </span>
              <h3 className="mb-2 font-display text-base font-bold leading-snug">{post.title}</h3>
              <p className="mb-3 line-clamp-2 text-xs text-white/50">{post.excerpt}</p>
              <span className="text-[11px] text-white/40">{post.readTime} min read</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
