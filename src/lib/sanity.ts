import { createClient } from '@sanity/client';

export const sanityClient = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2024-01-01',
  useCdn: true,
});

export interface BlogPost {
  _id: string;
  title: string;
  slug: { current: string };
  excerpt: string;
  category: string;
  readTime: number;
  publishedAt: string;
  mainImage?: { asset: { url: string } };
  body?: unknown;
}

const postsQuery = `*[_type == "post"] | order(publishedAt desc) {
  _id, title, slug, excerpt, category, readTime, publishedAt, mainImage { asset->{url} }
}`;

const postBySlugQuery = `*[_type == "post" && slug.current == $slug][0] {
  _id, title, slug, excerpt, category, readTime, publishedAt, mainImage { asset->{url} }, body
}`;

export async function getBlogPosts(limit = 20): Promise<BlogPost[]> {
  return sanityClient.fetch(`${postsQuery}[0...${limit}]`);
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  return sanityClient.fetch(postBySlugQuery, { slug });
}
