"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Loader2 } from "lucide-react"

export default function CommentForm({ postId, user }: { postId: string, user: any }) {
  const [comment, setComment] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!comment.trim()) return

    setIsSubmitting(true)

    const { error } = await supabase
      .from('comments')
      .insert([
        {
          post_id: postId,
          user_id: user.id,
          body: comment,
        }
      ])

    if (!error) {
      setComment("")
      router.refresh()
    }
    setIsSubmitting(false)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 bg-neutral-50 p-4 rounded-xl border border-neutral-100">
      <div className="flex flex-col space-y-2">
        <Textarea 
          placeholder="Join the conversation..." 
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          className="bg-white border-neutral-200 resize-none min-h-[100px] focus-visible:ring-neutral-200"
          required
        />
      </div>
      <div className="flex justify-end">
        <Button size="sm" type="submit" disabled={isSubmitting || !comment.trim()}>
          {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
          Post Comment
        </Button>
      </div>
    </form>
  )
}
