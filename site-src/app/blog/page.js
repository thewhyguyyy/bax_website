import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import FeaturedBlogPost from "@/components/FeaturedBlogPost";
import BlogSideCard from "@/components/BlogSideCard";
import BlogCard from "@/components/BlogCard";
import { blogPosts } from "@/content/site";

export const metadata = {
  title: "Blog",
  description:
    "Stories from the field — athlete journeys, event recaps, and updates from Beyond Ability X.",
};

export default function BlogPage() {
  const posts = [...blogPosts].sort((a, b) => new Date(b.date) - new Date(a.date));
  const [featured, ...rest] = posts;
  const sidePosts = rest.slice(0, 3);
  const gridPosts = rest.slice(3);

  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="From The Field"
            heading="The BAX Blog"
            intro="Athlete journeys, event recaps, and updates from Beyond Ability X — new stories every weekend."
          />
        </Reveal>

        {!featured ? (
          <p className="mt-12 text-center font-body text-base text-indigo-900/60">
            No posts yet — check back soon.
          </p>
        ) : (
          <>
            <div className="mt-14 grid gap-8 lg:grid-cols-3">
              <Reveal className={sidePosts.length > 0 ? "lg:col-span-2" : "lg:col-span-3"}>
                <FeaturedBlogPost post={featured} />
              </Reveal>
              {sidePosts.length > 0 && (
                <Reveal delay={0.1} className="lg:col-span-1">
                  <div className="flex h-full flex-col divide-y divide-indigo-900/10">
                    {sidePosts.map((post) => (
                      <BlogSideCard key={post.slug} post={post} />
                    ))}
                  </div>
                </Reveal>
              )}
            </div>

            {gridPosts.length > 0 && (
              <div className="mt-20">
                <Reveal>
                  <h2 className="font-display text-2xl font-bold uppercase tracking-tight text-indigo-900 sm:text-3xl">
                    Explore Our Latest <span className="text-coral-500">Articles</span>
                  </h2>
                </Reveal>
                <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {gridPosts.map((post, i) => (
                    <Reveal key={post.slug} delay={i * 0.08}>
                      <BlogCard post={post} />
                    </Reveal>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
