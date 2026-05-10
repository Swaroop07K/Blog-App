import { createClient } from "@/lib/supabase/server";
import { type Database } from "@/lib/types/database";

export type PostWithAuthor = Database['public']['Tables']['posts']['Row'] & {
  profiles: Database['public']['Tables']['profiles']['Row']
};

export async function getLatestPosts(limit = 6) {
  const supabase = createClient();
  const { data, error } = await supabase
    .from('posts')
    .select('*, profiles(*)')
    .eq('published', true)
    .order('created_at', { ascending: false })
    .limit(limit);

  if (error) throw error;
  return data as PostWithAuthor[];
}

export async function getPostBySlug(slug: string) {
  const supabase = createClient();
  const { data, error } = await supabase
    .from('posts')
    .select('*, profiles(*)')
    .eq('slug', slug)
    .single();

  if (error) return null;
  return data as PostWithAuthor;
}

export async function getPostsByTag(tag: string) {
  const supabase = createClient();
  const { data, error } = await supabase
    .from('posts')
    .select('*, profiles(*)')
    .eq('published', true)
    .contains('tags', [tag])
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data as PostWithAuthor[];
}
