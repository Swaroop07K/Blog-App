import { createClient } from "@/lib/supabase/server";

export async function getCommentsForPost(postId: string) {
  const supabase = createClient();
  const { data, error } = await supabase
    .from('comments')
    .select('*, profiles(*)')
    .eq('post_id', postId)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data;
}

export async function createComment(postId: string, userId: string, body: string) {
  const supabase = createClient();
  const { data, error } = await supabase
    .from('comments')
    .insert([{ post_id: postId, user_id: userId, body }])
    .select()
    .single();

  if (error) throw error;
  return data;
}
