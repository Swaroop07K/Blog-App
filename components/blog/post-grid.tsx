import PostCard from "./post-card";
import { type PostWithAuthor } from "@/lib/queries/posts";

export default function PostGrid({ posts }: { posts: PostWithAuthor[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-px bg-[#1A1A1A] border border-[#1A1A1A] overflow-hidden rounded-sm">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}
