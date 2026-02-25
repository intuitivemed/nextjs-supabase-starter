import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentProfile, isProfileComplete } from "@/lib/supabase/profiles";
import { updateProfile } from "./actions";
import { uploadProfilePhoto, deleteProfilePhoto } from "./photo-actions";
import ProfilePhotoUpload from "@/components/profile-photo-upload";

export default async function ProfilePage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; success?: string }>;
}) {
  const { error, success } = await searchParams;
  const profile = await getCurrentProfile();

  if (!profile || !isProfileComplete(profile)) redirect("/profile/setup");

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-black">
      <div className="w-full max-w-sm space-y-6 px-4">
        <p className="text-sm">
          <Link
            href="/"
            className="text-zinc-500 underline-offset-4 hover:underline dark:text-zinc-400"
          >
            &larr; Back to home
          </Link>
        </p>

        <div className="space-y-2 text-center">
          <h1 className="text-2xl font-semibold tracking-tight">
            Edit profile
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Update your personal information
          </p>
        </div>

        {error && (
          <div className="rounded-md bg-red-50 p-3 text-sm text-red-700 dark:bg-red-950 dark:text-red-300">
            {error}
          </div>
        )}

        {success && (
          <div className="rounded-md bg-green-50 p-3 text-sm text-green-700 dark:bg-green-950 dark:text-green-300">
            {success}
          </div>
        )}

        <ProfilePhotoUpload
          currentPhotoUrl={profile.profile_photo_url}
          uploadAction={uploadProfilePhoto}
          deleteAction={deleteProfilePhoto}
        />

        <form action={updateProfile} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Email
            </label>
            <input
              type="email"
              value={profile.email}
              disabled
              className="w-full rounded-md border border-zinc-200 bg-zinc-100 px-3 py-2 text-sm text-zinc-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-500"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Role
            </label>
            <input
              type="text"
              value={profile.role}
              disabled
              className="w-full rounded-md border border-zinc-200 bg-zinc-100 px-3 py-2 text-sm text-zinc-500 capitalize dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-500"
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="first_name"
              className="text-sm font-medium text-zinc-700 dark:text-zinc-300"
            >
              First name <span className="text-red-500">*</span>
            </label>
            <input
              id="first_name"
              name="first_name"
              type="text"
              required
              defaultValue={profile.first_name}
              className="w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm outline-none focus:border-zinc-500 focus:ring-1 focus:ring-zinc-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="last_name"
              className="text-sm font-medium text-zinc-700 dark:text-zinc-300"
            >
              Last name
            </label>
            <input
              id="last_name"
              name="last_name"
              type="text"
              defaultValue={profile.last_name}
              className="w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm outline-none focus:border-zinc-500 focus:ring-1 focus:ring-zinc-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="display_name"
              className="text-sm font-medium text-zinc-700 dark:text-zinc-300"
            >
              Display name
            </label>
            <input
              id="display_name"
              name="display_name"
              type="text"
              defaultValue={profile.display_name}
              placeholder="Defaults to your full name"
              className="w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm outline-none placeholder:text-zinc-400 focus:border-zinc-500 focus:ring-1 focus:ring-zinc-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-600"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            Save changes
          </button>
        </form>

      </div>
    </div>
  );
}
