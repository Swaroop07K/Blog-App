import { Card } from "@/components/ui/card";
import StatsCard from "@/components/dashboard/stats-card";
import RecentPosts from "@/components/dashboard/recent-posts";
import { createClient } from "@/lib/supabase/server";
import { FileText, MessageSquare, Users, Eye } from "lucide-react";

export default async function DashboardPage() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();

  // In a real app, these would be fetched from Supabase
  const stats = [
    { name: 'Total Posts', value: '12', icon: FileText, change: '+2', changeType: 'increase' },
    { name: 'Total Views', value: '2.4k', icon: Eye, change: '+18%', changeType: 'increase' },
    { name: 'Comments', value: '48', icon: MessageSquare, change: '+12', changeType: 'increase' },
    { name: 'Followers', value: '156', icon: Users, change: '+4', changeType: 'increase' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-neutral-900">Dashboard</h1>
        <p className="text-neutral-500">Welcome back, {user?.user_metadata?.display_name || user?.email}</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((item) => (
          <StatsCard key={item.name} item={item} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
         <RecentPosts userId={user?.id || ""} />
         <Card className="p-6">
            <h3 className="text-lg font-bold text-neutral-900 mb-4">Quick Insights</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-neutral-500">Post performance last 7 days</span>
                <span className="font-medium text-green-600">+14%</span>
              </div>
              <div className="h-2 w-full bg-neutral-100 rounded-full overflow-hidden">
                <div className="h-full bg-neutral-900 w-[65%]" />
              </div>
              <p className="text-xs text-neutral-500 leading-relaxed">
                Your most popular post this week was "Mastering Next.js 14". Consider writing more tutorials on React internals.
              </p>
            </div>
         </Card>
      </div>
    </div>
  );
}
