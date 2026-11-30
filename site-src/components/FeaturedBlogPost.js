import Image from "next/image";
import Link from "next/link";

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function FeaturedBlogPost({ post }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group relative block h-full min-h-[420px] overflow-hidden rounded-3xl bg-indigo-900/10"
    >
      {post.coverImage && (
        <Image
          src={post.coverImage}
          alt={post.title}
          fill
          priority
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      )}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-indigo-950/90 via-indigo-950/30 to-transparent"
      />
      <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
        <p className="font-display text-xs font-bold uppercase tracking-widest text-coral-500">
          {formatDate(post.date)}
        </p>
        <h3 className="mt-2 font-display text-2xl font-bold uppercase leading-tight tracking-tight text-white sm:text-3xl">
          {post.title}
        </h3>
        <p className="mt-3 max-w-xl font-body text-sm text-white/70 sm:text-base">{post.excerpt}</p>
        <span className="mt-4 inline-flex items-center gap-1.5 font-display text-xs font-bold uppercase tracking-widest text-white transition-colors group-hover:text-coral-500">
          Read More
          <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </span>
      </div>
    </Link>
  );
}
