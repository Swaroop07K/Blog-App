import { createClient } from "@/lib/supabase/server";
import { getLatestPosts } from "@/lib/queries/posts";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Plus, Edit, Trash2, Eye } from "lucide-react";
import { format } from "date-fns";

export default async function MyPostsPage() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  
  const { data: posts } = await supabase
    .from('posts')
    .select('*')
    .eq('author_id', user?.id)
    .order('created_at', { ascending: false });

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-neutral-900">My Posts</h1>
          <p className="text-neutral-500">Manage your articles and drafts.</p>
        </div>
        <Link href="/dashboard/posts/create">
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            New Post
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {posts && posts.length > 0 ? (
          posts.map((post) => (
            <Card key={post.id} className="p-6">
              <div className="flex items-center justify-between grow">
                <div className="space-y-1">
                  <div className="flex items-center gap-3">
                    <h3 className="text-lg font-bold text-neutral-900">{post.title}</h3>
                    <span className={`text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded ${post.published ? 'bg-green-50 text-green-700' : 'bg-neutral-100 text-neutral-500'}`}>
                      {post.published ? 'Published' : 'Draft'}
                    </span>
                  </div>
                  <p className="text-xs text-neutral-500">
                    Created on {format(new Date(post.created_at), "MMM d, yyyy")} • {post.tags?.join(', ')}
                  </p>
                </div>
                
                <div className="flex items-center gap-2">
                  <Link href={`/posts/${post.slug}`}>
                    <Button variant="ghost" size="icon">
                      <Eye className="h-4 w-4" />
                    </Button>
                  </Link>
                  <Link href={`/dashboard/posts/${post.id}/edit`}>
                    <Button variant="ghost" size="icon">
                      <Edit className="h-4 w-4" />
                    </Button>
                  </Link>
                  <Button variant="ghost" size="icon" className="text-red-500 hover:text-red-600 hover:bg-red-50">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </Card>
          ))
        ) : (
          <Card className="p-12 border-dashed flex flex-col items-center justify-center text-center">
            <FileText className="h-12 w-12 text-neutral-200 mb-4" />
            <h3 className="text-lg font-semibold text-neutral-900">No posts yet</h3>
            <p className="text-sm text-neutral-500 max-w-xs mb-6">Start your journey by creating your first article.</p>
            <Link href="/dashboard/posts/create">
              <Button variant="outline">Create Post</Button>
            </Link>
          </Card>
        )}
      </div>
    </div>
  );
}

function FileText(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
      <path d="M14 2v4a2 2 0 0 0 2 2h4" />
      <path d="M10 9H8" />
      <path d="M16 13H8" />
      <path d="M16 17H8" />
    </svg>
  )
}
