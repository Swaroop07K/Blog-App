import { getPostsByTag } from "@/lib/queries/posts";
import PostGrid from "@/components/blog/post-grid";
import { EmptyState } from "@/components/ui/error-message";

export async function generateMetadata({ params }: { params: { tag: string } }) {
  return {
    title: `Posts tagged as #${params.tag}`,
    description: `Browse all articles tagged with ${params.tag}`,
  };
}

export default async function TagPage({ params }: { params: { tag: string } }) {
  const posts = await getPostsByTag(params.tag);

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 space-y-12">
      <div className="space-y-4">
        <div className="text-sm font-bold uppercase tracking-widest text-neutral-400">Tag Archive</div>
        <h1 className="text-4xl font-extrabold tracking-tight text-neutral-900">
          #{params.tag}
        </h1>
      </div>

      {posts.length > 0 ? (
        <PostGrid posts={posts} />
      ) : (
        <EmptyState 
          title="No posts found" 
          description={`We haven't published any articles tagged as #${params.tag} yet.`} 
          actionLabel="Browse all posts"
          actionHref="/posts"
        />
      )}
    </div>
  );
}
