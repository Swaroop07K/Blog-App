"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Loader2, Plus, X } from "lucide-react"

export default function CreatePostForm({ userId }: { userId: string }) {
  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")
  const [tags, setTags] = useState<string[]>([])
  const [tagInput, setTagInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  const handleAddTag = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && tagInput.trim()) {
      e.preventDefault()
      if (!tags.includes(tagInput.trim())) {
        setTags([...tags, tagInput.trim()])
      }
      setTagInput("")
    }
  }

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter(tag => tag !== tagToRemove))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    const slug = title.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '')
    
    const { error } = await supabase
      .from('posts')
      .insert([
        {
          author_id: userId,
          title,
          content,
          slug,
          tags,
          published: false
        }
      ])

    if (error) {
      alert(error.message)
      setIsLoading(false)
    } else {
      router.push("/dashboard/posts")
      router.refresh()
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-4xl">
      <div className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-semibold tracking-tight text-neutral-900">Post Title</label>
          <Input 
            value={title} 
            onChange={(e) => setTitle(e.target.value)} 
            placeholder="Enter a captivating title..." 
            className="text-xl font-bold p-6 h-auto"
            required
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold tracking-tight text-neutral-900">Tags</label>
          <div className="flex flex-wrap gap-2 mb-2">
            {tags.map(tag => (
              <span key={tag} className="inline-flex items-center gap-1 rounded-full bg-neutral-100 px-3 py-1 text-xs font-medium text-neutral-700">
                {tag}
                <button type="button" onClick={() => removeTag(tag)} className="hover:text-red-500">
                  <X className="h-3 w-3" />
                </button>
              </span>
            ))}
          </div>
          <Input 
            value={tagInput} 
            onChange={(e) => setTagInput(e.target.value)} 
            onKeyDown={handleAddTag}
            placeholder="Press enter to add tags..." 
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
             <label className="text-sm font-semibold tracking-tight text-neutral-900">Content (Markdown)</label>
             <span className="text-[10px] text-neutral-400 uppercase tracking-widest font-bold">Standard Markdown Supported</span>
          </div>
          <Textarea 
            value={content} 
            onChange={(e) => setContent(e.target.value)} 
            placeholder="Once upon a time in a cloud far, far away..." 
            className="min-h-[400px] p-6 font-mono text-sm leading-relaxed"
            required
          />
        </div>
      </div>

      <div className="flex justify-end gap-4 border-t border-neutral-100 pt-8">
        <Button variant="outline" type="button" onClick={() => router.back()}>Cancel</Button>
        <Button type="submit" disabled={isLoading}>
          {isLoading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
          Save as Draft
        </Button>
      </div>
    </form>
  )
}
