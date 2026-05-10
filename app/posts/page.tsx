import { getLatestPosts } from "@/lib/queries/posts";
import PostGrid from "@/components/blog/post-grid";
import SearchBar from "@/components/blog/search-bar";

export const metadata = {
  title: "Blog",
  description: "Explore our latest articles on cloud computing and software engineering.",
};

export default async function PostsPage() {
  const posts = await getLatestPosts(20);

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 space-y-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#1A1A1A] pb-12">
        <div className="space-y-4">
          <h1 className="text-6xl font-serif italic font-black tracking-tighter text-[#1A1A1A]">
            CHRONICLE.
          </h1>
          <p className="text-xl text-neutral-500 font-serif italic max-w-xl leading-relaxed">
            A comprehensive collection of technical deep dives, system design patterns, and case studies.
          </p>
        </div>
        <div className="w-full max-w-sm">
          <SearchBar />
        </div>
      </div>

      {posts.length > 0 ? (
        <PostGrid posts={posts} />
      ) : (
        <div className="text-center py-24 text-neutral-500">
          No posts found yet. Check back soon!
        </div>
      )}
    </div>
  );
}
