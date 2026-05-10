import { createClient } from "@/lib/supabase/server";
import { getProfile } from "@/lib/queries/users";
import ProfileForm from "@/components/dashboard/profile-form";

export default async function ProfilePage() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const profile = await getProfile(user?.id || "");

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-neutral-900">Profile Settings</h1>
        <p className="text-neutral-500">Manage your public information and account details.</p>
      </div>

      <div className="bg-white rounded-2xl border border-neutral-200 p-8 shadow-sm">
        <ProfileForm profile={profile} />
      </div>
    </div>
  );
}
