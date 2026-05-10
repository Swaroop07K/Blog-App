export default function Footer() {
  return (
    <footer className="h-10 border-t border-[#1A1A1A] px-4 sm:px-10 flex items-center justify-between bg-[#FDFCFB] text-[9px] font-bold uppercase tracking-widest">
      <div className="flex gap-6">
        <span className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span> 
          System: Active
        </span>
        <span className="hidden sm:inline opacity-40">Supabase: Connected v16.1</span>
      </div>
      <div className="hidden sm:block">
        © {new Date().getFullYear()} Archive Press // Build 4F2A9B
      </div>
      <div className="sm:hidden">
        Archive Press
      </div>
    </footer>
  );
}
