import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { getBlogPostBySlug } from '@/lib/sanity';

interface PageProps {
  params: { slug: string };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  try {
    const post = await getBlogPostBySlug(params.slug);
    if (!post) return {};
    return { title: `${post.title} | BF Suma Blog`, description: post.excerpt };
  } catch {
    return {};
  }
}

export default async function BlogPostPage({ params }: PageProps) {
  let post;
  try {
    post = await getBlogPostBySlug(params.slug);
  } catch {
    post = null;
  }

  if (!post) notFound();

  return (
    <article className="mx-auto max-w-2xl px-6 py-12">
      <span className="mb-3 inline-block rounded-full bg-teal/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-teal">
        {post.category}
      </span>
      <h1 className="mb-4 font-display text-3xl font-black leading-tight">{post.title}</h1>
      <p className="mb-8 text-xs text-white/40">{post.readTime} min read</p>
      <p className="text-sm leading-relaxed text-white/60">{post.excerpt}</p>
      {/* In production: render post.body (Sanity Portable Text) using @portabletext/react */}
    </article>
  );
}
