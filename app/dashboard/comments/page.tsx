import { createClient } from "@/lib/supabase/server";
import { format } from "date-fns";
import { Card } from "@/components/ui/card";
import { MessageSquare, Calendar } from "lucide-react";

export default async function CommentsDashboardPage() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  
  const { data: comments } = await supabase
    .from('comments')
    .select('*, posts(title, slug), profiles(*)')
    .eq('user_id', user?.id)
    .order('created_at', { ascending: false });

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-neutral-900">My Comments</h1>
        <p className="text-neutral-500">Track your discussions across the platform.</p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {comments && comments.length > 0 ? (
          comments.map((comment: any) => (
            <Card key={comment.id} className="p-6">
              <div className="flex flex-col gap-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2 text-sm text-neutral-500">
                    <Calendar className="h-4 w-4" />
                    {format(new Date(comment.created_at), "MMMM d, yyyy")}
                  </div>
                  <div className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-neutral-400">
                    On <span className="text-neutral-900">{comment.posts?.title}</span>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="h-8 w-8 rounded-full bg-neutral-900 flex items-center justify-center text-white text-[10px] shrink-0">
                    {comment.profiles?.display_name?.charAt(0)}
                  </div>
                  <div className="bg-neutral-50 rounded-xl p-4 flex-grow border border-neutral-100">
                    <p className="text-sm text-neutral-700 leading-relaxed italic">&quot;{comment.body}&quot;</p>
                  </div>
                </div>
              </div>
            </Card>
          ))
        ) : (
          <div className="py-24 text-center">
             <MessageSquare className="h-12 w-12 text-neutral-200 mx-auto mb-4" />
             <p className="text-neutral-500 italic">You haven't left any comments yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}
