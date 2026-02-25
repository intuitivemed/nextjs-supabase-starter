"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function setupProfile(formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const firstName = (formData.get("first_name") as string)?.trim();
  const lastName = (formData.get("last_name") as string)?.trim() ?? "";
  const displayName = (formData.get("display_name") as string)?.trim() ?? "";

  if (!firstName) {
    redirect("/profile/setup?error=First name is required");
  }

  const { error } = await supabase
    .from("profiles")
    .update({
      first_name: firstName,
      last_name: lastName,
      display_name: displayName || `${firstName} ${lastName}`.trim(),
    })
    .eq("id", user.id);

  if (error) {
    redirect(`/profile/setup?error=${encodeURIComponent(error.message)}`);
  }

  redirect("/");
}
