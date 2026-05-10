import { Card } from "@/components/ui/card";
import { createClient } from "@/lib/supabase/server";
import { format } from "date-fns";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default async function RecentPosts({ userId }: { userId: string }) {
  const supabase = createClient();
  const { data: posts } = await supabase
    .from('posts')
    .select('id, title, status, created_at, slug')
    .eq('author_id', userId)
    .order('created_at', { ascending: false })
    .limit(5);

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-neutral-900">Recent Posts</h3>
        <Link href="/dashboard/posts" className="text-sm font-medium text-neutral-500 hover:text-neutral-900 transition-colors">
          View all
        </Link>
      </div>

      <div className="space-y-4">
        {posts && posts.length > 0 ? (
          posts.map((post) => (
            <div key={post.id} className="group flex items-center justify-between border-b border-neutral-50 pb-4 last:border-0 last:pb-0">
              <div className="space-y-1">
                <Link href={`/posts/${post.slug}`} className="text-sm font-semibold text-neutral-900 group-hover:underline">
                  {post.title}
                </Link>
                <p className="text-xs text-neutral-500">{format(new Date(post.created_at), "MMM d, yyyy")}</p>
              </div>
              <ArrowUpRight className="h-4 w-4 text-neutral-300 group-hover:text-neutral-900 transition-colors" />
            </div>
          ))
        ) : (
          <p className="text-sm text-neutral-500 text-center py-4 italic">No posts yet.</p>
        )}
      </div>
    </Card>
  );
}
