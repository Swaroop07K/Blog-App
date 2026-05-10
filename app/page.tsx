import Link from "next/link";
import { getLatestPosts } from "@/lib/queries/posts";
import PostGrid from "@/components/blog/post-grid";
import { Button } from "@/components/ui/button";

export default async function Home() {
  const latestPosts = await getLatestPosts(4);

  return (
    <div className="flex flex-col flex-1">
      {/* Editorial Hero */}
      <section className="px-6 py-20 border-b border-[#1A1A1A]">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col lg:flex-row gap-16 items-start">
            <div className="flex-1 space-y-8">
              <div className="space-y-4">
                <span className="text-xs font-bold uppercase tracking-[0.3em] opacity-40 block">Foundational Release v4.0</span>
                <h1 className="text-6xl md:text-8xl font-serif italic font-black tracking-tighter leading-[0.9]">
                  THE BRUTALIST <br />REVIVAL.
                </h1>
              </div>
              <p className="text-xl md:text-2xl text-neutral-500 font-serif italic max-w-2xl leading-relaxed">
                Exploring raw digital structures, asymmetric layouts, and the new philosophy of cloud-native 
                publishing in the age of semantic systems.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <Link href="/posts">
                  <Button size="lg" className="px-10">Read Chronicle</Button>
                </Link>
                <Link href="/auth/signup">
                  <Button variant="outline" size="lg" className="px-10">Join Press</Button>
                </Link>
              </div>
            </div>

            {/* Hero Stats */}
            <div className="w-full lg:w-80 grid grid-cols-1 gap-12">
               <div className="border-b border-[#1A1A1A] pb-6">
                <p className="text-[10px] uppercase tracking-widest font-bold opacity-50 mb-2">Monthly Circulation</p>
                <h2 className="text-5xl font-serif italic">142.8k</h2>
                <p className="text-[9px] text-green-600 font-bold mt-2 uppercase tracking-tighter">+12.4% yield</p>
              </div>
              <div className="border-b border-[#1A1A1A] pb-6">
                <p className="text-[10px] uppercase tracking-widest font-bold opacity-50 mb-2">Active Contributors</p>
                <h2 className="text-5xl font-serif italic">24</h2>
                <p className="text-[9px] opacity-60 font-bold mt-2 uppercase tracking-tighter">Certified Authors</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Feed */}
      <section className="px-6 py-20 bg-neutral-50/50">
        <div className="mx-auto max-w-7xl space-y-12">
          <div className="flex items-baseline justify-between border-b border-[#1A1A1A] pb-6">
            <h2 className="text-4xl font-serif italic">Current Chronicle</h2>
            <Link href="/posts" className="text-[10px] font-bold uppercase tracking-widest border-b border-black pb-1 hover:opacity-50 transition-opacity">
              View All Archive
            </Link>
          </div>
          {latestPosts.length > 0 ? (
            <PostGrid posts={latestPosts} />
          ) : (
            <div className="text-center py-24 text-neutral-500 font-serif italic">
              Chronicle pending dispatch.
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
