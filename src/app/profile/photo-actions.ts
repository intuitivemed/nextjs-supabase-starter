"use server";

import { redirect } from "next/navigation";
import { put, del } from "@vercel/blob";
import { createClient } from "@/lib/supabase/server";
import {
  UPLOAD_MAX_BYTES,
  ALLOWED_MIME_TYPES,
  ALLOWED_TYPES_LABEL,
  formatBytes,
} from "@/lib/photo-config";

export async function uploadProfilePhoto(formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const file = formData.get("photo") as File | null;

  if (!file || file.size === 0) {
    redirect("/profile?error=No file selected");
  }

  if (!ALLOWED_MIME_TYPES.includes(file.type as typeof ALLOWED_MIME_TYPES[number])) {
    redirect(
      `/profile?error=${encodeURIComponent(`Invalid file type. Use ${ALLOWED_TYPES_LABEL}`)}`,
    );
  }

  if (file.size > UPLOAD_MAX_BYTES) {
    redirect(
      `/profile?error=${encodeURIComponent(`File too large (${formatBytes(file.size)}). Maximum is ${formatBytes(UPLOAD_MAX_BYTES)}`)}`,
    );
  }

  // Get current photo URL before uploading new one
  const { data: currentProfile } = await supabase
    .from("profiles")
    .select("profile_photo_url")
    .eq("id", user.id)
    .single();

  const oldUrl = currentProfile?.profile_photo_url;

  // Upload new photo
  const blob = await put(`profile-photos/${user.id}/${file.name}`, file, {
    access: "public",
    addRandomSuffix: true,
  });

  // Update DB with new URL
  const { error } = await supabase
    .from("profiles")
    .update({ profile_photo_url: blob.url })
    .eq("id", user.id);

  if (error) {
    // Clean up the uploaded blob on DB failure
    await del(blob.url).catch(() => {});
    redirect(`/profile?error=${encodeURIComponent(error.message)}`);
  }

  // Delete old blob (best-effort)
  if (oldUrl) {
    await del(oldUrl).catch(() => {});
  }

  redirect("/profile?success=Photo updated");
}

export async function deleteProfilePhoto() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: currentProfile } = await supabase
    .from("profiles")
    .select("profile_photo_url")
    .eq("id", user.id)
    .single();

  const photoUrl = currentProfile?.profile_photo_url;

  if (!photoUrl) {
    redirect("/profile?error=No photo to remove");
  }

  // Clear DB first
  const { error } = await supabase
    .from("profiles")
    .update({ profile_photo_url: null })
    .eq("id", user.id);

  if (error) {
    redirect(`/profile?error=${encodeURIComponent(error.message)}`);
  }

  // Delete blob (best-effort)
  await del(photoUrl).catch(() => {});

  redirect("/profile?success=Photo removed");
}
