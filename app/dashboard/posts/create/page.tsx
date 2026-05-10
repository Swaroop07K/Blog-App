import CreatePostForm from "@/components/dashboard/editor/create-post-form";
import { createClient } from "@/lib/supabase/server";

export default async function CreatePostPage() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-neutral-900">Create New Post</h1>
        <p className="text-neutral-500">Share your latest technical insights with the world.</p>
      </div>

      <div className="bg-white rounded-2xl border border-neutral-200 p-8 shadow-sm">
        <CreatePostForm userId={user?.id || ""} />
      </div>
    </div>
  );
}
