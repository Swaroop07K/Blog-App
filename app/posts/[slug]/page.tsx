import { getPostBySlug } from "@/lib/queries/posts";
import PostRenderer from "@/components/blog/post-renderer";
import CommentSection from "@/components/blog/comment-section";
import { notFound } from "next/navigation";
import { format } from "date-fns";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "lucide-react";

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const post = await getPostBySlug(params.slug);
  if (!post) return { title: "Post Not Found" };
  return {
    title: post.title,
    description: post.content.substring(0, 160).replace(/[#*`]/g, ""),
  };
}

export default async function PostPage({ params }: { params: { slug: string } }) {
  const post = await getPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  const { title, content, created_at, profiles, cover_image, tags } = post;

  return (
    <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      {/* Header */}
      <header className="mb-12 space-y-4">
        <div className="flex items-center gap-2 text-sm font-medium text-neutral-500 uppercase tracking-widest">
           {tags?.map(tag => (
             <Link key={tag} href={`/tags/${tag}`} className="hover:text-black transition-colors">{tag}</Link>
           ))}
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-neutral-900 leading-tight">
          {title}
        </h1>
        <div className="flex items-center gap-4 pt-6 border-t border-neutral-100">
          <div className="h-10 w-10 overflow-hidden rounded-full bg-neutral-100">
            {profiles?.avatar_url ? (
              <Image src={profiles.avatar_url} alt={profiles.display_name || ""} width={40} height={40} />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-neutral-900 text-white text-xs">
                {profiles?.display_name?.charAt(0)}
              </div>
            )}
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-neutral-900">{profiles?.display_name}</span>
            <span className="text-xs text-neutral-500">{format(new Date(created_at), "MMMM d, yyyy")}</span>
          </div>
        </div>
      </header>

      {/* Cover Image */}
      {cover_image && (
        <div className="mb-12 overflow-hidden rounded-2xl aspect-video relative">
          <Image 
            src={cover_image} 
            alt={title} 
            fill 
            className="object-cover"
            priority
          />
        </div>
      )}

      {/* Content */}
      <div className="prose prose-neutral max-w-none">
        <PostRenderer content={content} />
      </div>

      <hr className="my-16 border-neutral-100" />

      {/* Comments */}
      <CommentSection postId={post.id} />
    </article>
  );
}
