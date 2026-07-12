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
  if (error) {
    console.error("Unable to send TOD magic link", { code: error.code, message: error.message, status: error.status });
    const message = error.message.toLowerCase();
    if (message.includes("redirect")) redirect("/login?error=redirect");
    if (message.includes("rate limit") || message.includes("too many")) redirect("/login?error=rate-limit");
    redirect("/login?error=unavailable");
  }
  redirect("/login?sent=1");
}
