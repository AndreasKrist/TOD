"use server";
import { redirect } from "next/navigation";
import { createClientForRequest } from "@/lib/supabase/server";
import { isAdminEmail } from "@/lib/supabase/config";
import { siteUrl } from "@/lib/articles";

export async function sendMagicLink(formData: FormData) {
  const email = String(formData.get("email") || "").trim().toLowerCase();
  if (!isAdminEmail(email)) redirect("/login?error=unauthorized");
  const supabase = await createClientForRequest();
  const { error } = await supabase.auth.signInWithOtp({ email, options: { shouldCreateUser: true, emailRedirectTo: siteUrl("/auth/callback?next=/studio") } });
  if (error) redirect("/login?error=unavailable");
  redirect("/login?sent=1");
}
