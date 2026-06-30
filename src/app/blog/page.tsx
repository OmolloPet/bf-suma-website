import Link from 'next/link';
import { Metadata } from 'next';
import { getBlogPosts } from '@/lib/sanity';

export const metadata: Metadata = {
  title: 'Blog | BF Suma Supplements',
  description: 'Health and wellness articles from the BF Suma team.',
};

export default async function BlogPage() {
  let posts: Awaited<ReturnType<typeof getBlogPosts>> = [];
  try {
    posts = await getBlogPosts();
  } catch {
    posts = [];
  }

  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <h1 className="mb-2 font-display text-3xl font-black">Health &amp; Wellness</h1>
      <p className="mb-10 text-sm text-white/50">
        Tips, science, and stories to support your health journey.
      </p>

      {posts.length === 0 ? (
        <p className="text-sm text-white/40">
          No articles yet — connect Sanity CMS to start publishing.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {posts.map((post) => (
            <Link
              key={post._id}
              href={`/blog/${post.slug.current}`}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-teal/30"
            >
              <span className="mb-2 inline-block rounded-full bg-teal/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-teal">
                {post.category}
              </span>
              <h2 className="mb-2 font-display text-base font-bold leading-snug">{post.title}</h2>
              <p className="mb-3 line-clamp-2 text-xs text-white/50">{post.excerpt}</p>
              <span className="text-[11px] text-white/40">{post.readTime} min read</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
