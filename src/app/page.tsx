import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentProfile, isProfileComplete } from "@/lib/supabase/profiles";
import { signout } from "./(auth)/actions";
import ProfileAvatar from "@/components/profile-avatar";

export default async function Home() {
  const profile = await getCurrentProfile();

  if (!profile || !isProfileComplete(profile)) redirect("/profile/setup");

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-black">
      <div className="w-full max-w-sm space-y-6 px-4 text-center">
        <div className="flex justify-center">
          <ProfileAvatar
            photoUrl={profile.profile_photo_url}
            firstName={profile.first_name}
            lastName={profile.last_name}
            size="lg"
          />
        </div>
        <h1 className="text-2xl font-semibold tracking-tight">My App</h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          Welcome,{" "}
          <span className="font-medium text-zinc-900 dark:text-zinc-100">
            {profile.display_name || `${profile.first_name} ${profile.last_name}`.trim()}
          </span>
        </p>

        <div className="space-y-2">
          <Link
            href="/profile"
            className="block rounded-md border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-900"
          >
            Edit profile
          </Link>

          {profile.role === "admin" && (
            <Link
              href="/admin/members"
              className="block rounded-md border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-900"
            >
              Manage members
            </Link>
          )}
        </div>

        <form>
          <button
            formAction={signout}
            className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            Sign out
          </button>
        </form>
      </div>
    </div>
  );
}
