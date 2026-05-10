"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Loader2, Check } from "lucide-react"

export default function ProfileForm({ profile }: { profile: any }) {
  const [displayName, setDisplayName] = useState(profile.display_name || "")
  const [bio, setBio] = useState(profile.bio || "")
  const [avatarUrl, setAvatarUrl] = useState(profile.avatar_url || "")
  const [isLoading, setIsLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setSuccess(false)

    const { error } = await supabase
      .from('profiles')
      .update({
        display_name: displayName,
        bio,
        avatar_url: avatarUrl,
        updated_at: new Date().toISOString(),
      })
      .eq('id', profile.id)

    if (error) {
      alert(error.message)
    } else {
      setSuccess(true)
      router.refresh()
      setTimeout(() => setSuccess(false), 3000)
    }
    setIsLoading(false)
  }

  return (
    <form onSubmit={handleUpdate} className="space-y-8 max-w-2xl">
      <div className="space-y-6">
        <div className="space-y-2">
          <label className="text-sm font-semibold tracking-tight text-neutral-900">Display Name</label>
          <Input 
            value={displayName} 
            onChange={(e) => setDisplayName(e.target.value)} 
            placeholder="How you'll appear to readers" 
            required
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold tracking-tight text-neutral-900">Avatar URL</label>
          <Input 
            value={avatarUrl} 
            onChange={(e) => setAvatarUrl(e.target.value)} 
            placeholder="Link to your profile picture" 
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold tracking-tight text-neutral-900">Bio</label>
          <Textarea 
            value={bio} 
            onChange={(e) => setBio(e.target.value)} 
            placeholder="A short description about yourself..." 
            className="min-h-[120px]"
          />
        </div>
      </div>

      <div className="pt-4">
        <Button type="submit" disabled={isLoading} className="w-full sm:w-auto min-w-[140px]">
          {isLoading ? (
            <Loader2 className="h-4 w-4 animate-spin mr-2" />
          ) : success ? (
            <Check className="h-4 w-4 mr-2" />
          ) : null}
          {success ? "Saved!" : "Update Profile"}
        </Button>
      </div>
    </form>
  )
}
