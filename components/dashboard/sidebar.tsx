import Link from "next/link";
import { 
  LayoutDashboard, 
  FileText, 
  MessageSquare, 
  Users, 
  Settings, 
  LogOut,
  PlusCircle,
  Home
} from "lucide-react";
import { cn } from "@/lib/utils";

const navigation = [
  { name: 'Overview', href: '/dashboard', icon: LayoutDashboard },
  { name: 'My Posts', href: '/dashboard/posts', icon: FileText },
  { name: 'Comments', href: '/dashboard/comments', icon: MessageSquare },
  { name: 'Profile', href: '/dashboard/profile', icon: Settings },
];

export default function Sidebar({ user }: { user: any }) {
  return (
    <div className="hidden lg:fixed lg:inset-y-0 lg:flex lg:w-64 lg:flex-col border-r border-[#1A1A1A] bg-[#FDFCFB]">
      <div className="flex flex-grow flex-col overflow-y-auto px-8 pb-4 pt-12">
        <div className="mb-12">
          <h1 className="text-3xl font-serif italic font-black tracking-tighter leading-none">ARCHIVE.</h1>
          <p className="text-[10px] uppercase tracking-widest mt-2 opacity-40 font-bold">Press System v4.0</p>
        </div>
        
        <nav className="flex flex-1 flex-col">
          <ul role="list" className="flex flex-1 flex-col gap-y-7">
            <li>
              <div className="text-[11px] uppercase tracking-widest mb-4 opacity-40 font-bold">Management</div>
              <ul role="list" className="space-y-4">
                {navigation.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="flex items-center gap-3 text-lg font-serif italic hover:underline decoration-1 underline-offset-4 group transition-all"
                    >
                      <item.icon className="h-4 w-4 opacity-40 group-hover:opacity-100 transition-opacity" />
                      <span>{item.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </li>

            <li className="mt-auto pt-8 border-t border-[#1A1A1A]">
              <Link href="/dashboard/posts/create">
                <div className="flex items-center justify-center gap-2 bg-[#1A1A1A] text-[#FDFCFB] px-4 py-3 text-[10px] font-bold uppercase tracking-widest hover:bg-neutral-800 transition-all mb-6">
                  <PlusCircle className="h-4 w-4" />
                  Manifest Detail
                </div>
              </Link>
              
              <Link
                href="/"
                className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest opacity-40 hover:opacity-100 mb-4 transition-opacity"
              >
                <Home className="h-3 w-3" />
                Return to Site
              </Link>
              
              <form action="/auth/logout" method="post">
                <button
                  type="submit"
                  className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-red-600 hover:opacity-70 transition-opacity"
                >
                  <LogOut className="h-3 w-3" />
                  Disconnect
                </button>
              </form>
            </li>
          </ul>
        </nav>

        <div className="mt-8 flex items-center gap-3 py-6">
          <div className="w-8 h-8 rounded-full bg-[#1A1A1A] flex items-center justify-center text-white text-[10px] font-serif italic">
            {user?.email?.[0].toUpperCase() || "A"}
          </div>
          <div>
            <p className="text-[10px] font-bold leading-none">{user?.email?.split('@')[0]}</p>
            <p className="text-[9px] opacity-40 uppercase tracking-tighter mt-1 leading-none">Chief Editor</p>
          </div>
        </div>
      </div>
    </div>
  );
}
