import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";
import { LogOut, LayoutDashboard } from "lucide-react";

export default async function Navbar() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();

  return (
    <nav className="w-full border-b border-[#1A1A1A] bg-[#FDFCFB]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          <div className="flex items-center gap-12">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-3xl font-serif italic font-black tracking-tighter leading-none uppercase">Archive.</span>
            </Link>
            <div className="hidden md:flex items-center gap-8 text-[11px] font-bold uppercase tracking-widest text-[#1A1A1A]">
              <Link href="/posts" className="hover:opacity-50 transition-opacity">Chronicle</Link>
              <Link href="/about" className="hover:opacity-50 transition-opacity">Manifesto</Link>
              <Link href="/contact" className="hover:opacity-50 transition-opacity">Inquiry</Link>
            </div>
          </div>

          <div className="flex items-center gap-6">
            {user ? (
              <>
                <Link href="/dashboard" className="text-[11px] font-bold uppercase tracking-widest hover:opacity-50 transition-opacity">
                  Console
                </Link>
                <form action="/auth/logout" method="post">
                  <button type="submit" className="text-[11px] font-bold uppercase tracking-widest text-neutral-400 hover:text-[#1A1A1A] transition-colors">
                    Sign out
                  </button>
                </form>
              </>
            ) : (
              <>
                <Link href="/auth/login" className="text-[11px] font-bold uppercase tracking-widest hover:opacity-50 transition-opacity">
                  Login
                </Link>
                <Link href="/auth/signup">
                  <Button size="sm">Register</Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
