"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"

export default function SearchBar() {
  const [query, setQuery] = useState("")
  const router = useRouter()

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (!query.trim()) return
    router.push(`/search?q=${encodeURIComponent(query.trim())}`)
  }

  return (
    <form onSubmit={handleSearch} className="relative group">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#1A1A1A] opacity-40 group-focus-within:opacity-100 transition-opacity" />
      <Input 
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="SEARCH ARCHIVE..." 
        className="pl-10 bg-transparent border-[#1A1A1A] text-[10px] uppercase font-bold tracking-widest placeholder:text-[#1A1A1A] placeholder:opacity-20 focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-neutral-500 transition-all rounded-none"
      />
    </form>
  )
}
