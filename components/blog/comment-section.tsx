import { getCommentsForPost } from "@/lib/queries/comments";
import CommentForm from "./comment-form";
import { format } from "date-fns";
import Image from "next/image";
import { createClient } from "@/lib/supabase/server";

export default async function CommentSection({ postId }: { postId: string }) {
  const comments = await getCommentsForPost(postId);
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();

  return (
    <div className="space-y-12">
      <div className="space-y-4">
        <h3 className="text-xl font-bold text-neutral-900 border-b border-neutral-100 pb-4">
          Comments ({comments.length})
        </h3>
        {user ? (
          <CommentForm postId={postId} user={user} />
        ) : (
          <div className="rounded-lg bg-neutral-50 p-4 text-center text-sm text-neutral-500 border border-neutral-100">
            Please <a href="/auth/login" className="text-neutral-900 font-medium hover:underline">sign in</a> to leave a comment.
          </div>
        )}
      </div>

      <div className="space-y-8">
        {comments.length > 0 ? (
          comments.map((comment: any) => (
            <div key={comment.id} className="flex gap-4">
              <div className="h-10 w-10 overflow-hidden rounded-full bg-neutral-100 flex-shrink-0">
                {comment.profiles?.avatar_url ? (
                  <Image src={comment.profiles.avatar_url} alt={comment.profiles.display_name} width={40} height={40} />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-neutral-200 text-neutral-500 text-xs">
                    {comment.profiles?.display_name?.charAt(0)}
                  </div>
                )}
              </div>
              <div className="flex flex-col space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-neutral-900">{comment.profiles?.display_name}</span>
                  <span className="text-[10px] text-neutral-400 uppercase tracking-wider">
                    {format(new Date(comment.created_at), "MMM d, yyyy")}
                  </span>
                </div>
                <p className="text-neutral-700 leading-relaxed text-sm">
                  {comment.body}
                </p>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-neutral-500 italic py-8">Be the first to share your thoughts!</p>
        )}
      </div>
    </div>
  );
}
