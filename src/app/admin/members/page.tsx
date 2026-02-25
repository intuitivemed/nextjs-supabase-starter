import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentProfile, getAllProfiles } from "@/lib/supabase/profiles";
import ProfileAvatar from "@/components/profile-avatar";

export default async function MembersPage() {
  const currentProfile = await getCurrentProfile();

  if (!currentProfile || currentProfile.role !== "admin") redirect("/");

  const profiles = await getAllProfiles();

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-black">
      <div className="w-full max-w-2xl space-y-6 px-4 py-12">
        <div className="space-y-2">
          <h1 className="text-2xl font-semibold tracking-tight">Members</h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            All team members and their roles
          </p>
        </div>

        <div className="overflow-hidden rounded-md border border-zinc-200 dark:border-zinc-800">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900">
                <th className="px-4 py-3 text-left font-medium text-zinc-700 dark:text-zinc-300">
                  Name
                </th>
                <th className="px-4 py-3 text-left font-medium text-zinc-700 dark:text-zinc-300">
                  Email
                </th>
                <th className="px-4 py-3 text-left font-medium text-zinc-700 dark:text-zinc-300">
                  Role
                </th>
              </tr>
            </thead>
            <tbody>
              {profiles.map((profile) => (
                <tr
                  key={profile.id}
                  className="border-b border-zinc-100 last:border-0 dark:border-zinc-800"
                >
                  <td className="px-4 py-3 text-zinc-900 dark:text-zinc-100">
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <ProfileAvatar
                        photoUrl={profile.profile_photo_url}
                        firstName={profile.first_name}
                        lastName={profile.last_name}
                        size="sm"
                      />
                      <span>
                        {profile.display_name ||
                          `${profile.first_name} ${profile.last_name}`.trim() ||
                          "Not set"}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-zinc-500 dark:text-zinc-400">
                    {profile.email}
                  </td>
                  <td className="px-4 py-3 capitalize text-zinc-500 dark:text-zinc-400">
                    {profile.role}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-sm">
          <Link
            href="/"
            className="text-zinc-500 underline-offset-4 hover:underline dark:text-zinc-400"
          >
            Back to home
          </Link>
        </p>
      </div>
    </div>
  );
}
