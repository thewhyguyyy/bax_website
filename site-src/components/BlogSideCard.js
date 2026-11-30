import Image from "next/image";
import Link from "next/link";

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function BlogSideCard({ post }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex gap-4 py-4 transition-colors first:pt-0 last:pb-0"
    >
      <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-xl bg-indigo-900/10 sm:h-24 sm:w-28">
        {post.coverImage && (
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
        )}
      </div>
      <div className="min-w-0">
        <h4 className="font-display text-sm font-bold uppercase leading-snug tracking-wide text-indigo-900 group-hover:text-coral-500">
          {post.title}
        </h4>
        <p className="mt-1 font-body text-xs text-indigo-900/50">{formatDate(post.date)}</p>
        <span className="mt-2 inline-flex items-center gap-1 font-display text-xs font-bold uppercase tracking-widest text-purple-600 group-hover:text-coral-500">
          Read More
          <span aria-hidden="true">→</span>
        </span>
      </div>
    </Link>
  );
}
