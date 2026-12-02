import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";
import { blogPosts } from "@/content/site";

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) notFound();

  return (
    <article className="bg-white py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <Link
            href="/blog"
            className="font-display text-sm font-bold uppercase tracking-widest text-purple-600 underline-offset-4 transition-colors hover:text-coral-500 hover:underline"
          >
            ← Back to Blog
          </Link>
        </Reveal>

        <Reveal delay={0.05} className="mt-6">
          <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-coral-500">
            {formatDate(post.date)}
          </p>
          <h1 className="mt-3 font-display text-3xl font-bold uppercase leading-tight tracking-tight text-indigo-900 sm:text-4xl lg:text-5xl">
            {post.title}
          </h1>
        </Reveal>

        {post.coverImage && (
          <Reveal delay={0.1} className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-3xl">
            <Image src={post.coverImage} alt={post.title} fill className="object-cover" priority />
          </Reveal>
        )}

        <div className="mt-10 space-y-6">
          {post.body.map((block, i) => (
            <Reveal key={i} delay={0.05 + i * 0.02}>
              {block.type === "heading" && (
                <h2 className="pt-2 font-display text-xl font-bold uppercase tracking-wide text-indigo-900 sm:text-2xl">
                  {block.text}
                </h2>
              )}

              {block.type === "paragraph" && (
                <p className="font-body text-base leading-relaxed text-indigo-900/80 sm:text-lg">
                  {block.text}
                </p>
              )}

              {block.type === "list" && (
                <ul className="space-y-2.5">
                  {block.items.map((item, j) => (
                    <li key={j} className="flex gap-3 font-body text-base leading-relaxed text-indigo-900/80 sm:text-lg">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-coral-500" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              {block.type === "image" && (
                <figure>
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl">
                    <Image src={block.src} alt={block.alt ?? ""} fill className="object-cover" />
                  </div>
                  {block.caption && (
                    <figcaption className="mt-2 text-center font-body text-xs text-indigo-900/50">
                      {block.caption}
                    </figcaption>
                  )}
                </figure>
              )}

              {block.type === "faq" && (
                <div className="space-y-6 rounded-2xl bg-lavender-50 p-6 sm:p-8">
                  <h2 className="font-display text-xl font-bold uppercase tracking-wide text-indigo-900 sm:text-2xl">
                    FAQs
                  </h2>
                  {block.items.map((faq, j) => (
                    <div key={j}>
                      <h3 className="font-display text-sm font-bold uppercase tracking-wide text-indigo-900">
                        {faq.q}
                      </h3>
                      <p className="mt-2 font-body text-base leading-relaxed text-indigo-900/70">{faq.a}</p>
                    </div>
                  ))}
                </div>
              )}
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="mt-14 border-t border-indigo-900/10 pt-8">
          <Link
            href="/blog"
            className="font-display text-sm font-bold uppercase tracking-widest text-purple-600 underline-offset-4 transition-colors hover:text-coral-500 hover:underline"
          >
            ← Back to Blog
          </Link>
        </Reveal>
      </div>
    </article>
  );
}
