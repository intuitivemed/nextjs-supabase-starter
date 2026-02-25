// Shared TypeScript type definitions

export type UserRole = "member" | "admin";

export type Profile = {
  id: string;
  email: string;
  first_name: string;
  last_name: string;
  display_name: string;
  role: UserRole;
  profile_photo_url: string | null;
  created_at: string;
  updated_at: string;
};
