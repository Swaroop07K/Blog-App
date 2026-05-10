import Link from "next/link";
import Image from "next/image";
import { format } from "date-fns";
import { type PostWithAuthor } from "@/lib/queries/posts";

export default function PostCard({ post }: { post: PostWithAuthor }) {
  const { title, slug, created_at, profiles, cover_image, tags } = post;

  return (
    <div className="bg-[#FDFCFB] p-8 flex flex-col justify-between group h-full">
      <div className="space-y-6">
        <div className="flex gap-2">
          {tags?.slice(0, 2).map(tag => (
            <span key={tag} className="px-2 py-0.5 border border-[#1A1A1A] text-[9px] font-bold uppercase tracking-wider">
              {tag}
            </span>
          ))}
          <span className="px-2 py-0.5 bg-[#1A1A1A] text-[#FDFCFB] text-[9px] font-bold uppercase tracking-wider">
            Issue No. {format(new Date(created_at), "yy")}.04
          </span>
        </div>
        
        <Link href={`/posts/${slug}`} className="block group-hover:opacity-60 transition-opacity">
          <h3 className="text-3xl font-serif leading-tight italic">
            {title}
          </h3>
        </Link>
        
        <p className="text-sm opacity-60 leading-relaxed italic line-clamp-3">
          Exploring the deep intersections of architecture, technology, and the evolving digital landscape 
          in the modern era of cloud development.
        </p>
      </div>

      <div className="mt-12 flex justify-between items-end pt-6 border-t border-[#1A1A1A]/10">
        <div className="flex flex-col">
          <span className="text-[10px] font-bold uppercase tracking-widest opacity-40">Published</span>
          <span className="text-[10px] font-bold uppercase tracking-wider">{format(new Date(created_at), "MMMM d, yyyy")}</span>
        </div>
        <div className="text-right">
          <span className="text-[10px] font-bold uppercase tracking-widest opacity-40 block mb-1">Author</span>
          <span className="text-xs font-serif italic">{profiles?.display_name}</span>
        </div>
      </div>
    </div>
  );
}
