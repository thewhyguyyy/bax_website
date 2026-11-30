import Image from "next/image";
import Link from "next/link";

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function BlogCard({ post }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group block overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-indigo-900/5 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-indigo-900/10">
        {post.coverImage ? (
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
        ) : (
          <div
            className="flex h-full w-full items-center justify-center font-body text-xs text-indigo-900/40"
            aria-hidden="true"
          >
            [PLACEHOLDER: cover image]
          </div>
        )}
      </div>
      <div className="p-5">
        <h3 className="font-display text-base font-bold uppercase leading-snug tracking-wide text-indigo-900">
          {post.title}
        </h3>
        <p className="mt-2 font-body text-xs text-indigo-900/50">{formatDate(post.date)}</p>
        <span className="mt-4 inline-flex items-center gap-1.5 font-display text-xs font-bold uppercase tracking-widest text-purple-600 transition-colors group-hover:text-coral-500">
          Read More
          <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </span>
      </div>
    </Link>
  );
}
