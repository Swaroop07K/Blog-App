import { createClient } from "@/lib/supabase/server";
import { getLatestPosts } from "@/lib/queries/posts";
import PostGrid from "@/components/blog/post-grid";
import { EmptyState } from "@/components/ui/error-message";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: { q: string };
}) {
  const query = searchParams.q;
  const supabase = createClient();

  const { data: posts, error } = await supabase
    .from('posts')
    .select('*, profiles(*)')
    .eq('published', true)
    .or(`title.ilike.%${query}%,content.ilike.%${query}%`)
    .order('created_at', { ascending: false });

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 space-y-12">
      <div className="space-y-4">
        <h1 className="text-4xl font-extrabold tracking-tight text-neutral-900">
          Search Results
        </h1>
        <p className="text-xl text-neutral-500">
          Showing results for <span className="text-neutral-900 font-semibold">&quot;{query}&quot;</span>
        </p>
      </div>

      {posts && posts.length > 0 ? (
        <PostGrid posts={posts as any} />
      ) : (
        <EmptyState 
          title="No results found" 
          description="Try searching for something else or browse our latest posts." 
          actionLabel="Browse all posts"
          actionHref="/posts"
        />
      )}
    </div>
  );
}
