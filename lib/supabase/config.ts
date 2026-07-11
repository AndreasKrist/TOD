export function isSupabaseConfigured() {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
  );
}

function authorEmails() {
  const configured = process.env.TOD_ADMIN_EMAILS || process.env.TOD_ADMIN_EMAIL || "";
  return configured
    .split(/[\n,]/)
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean)
    .slice(0, 5);
}

export function isAdminEmail(email: string | undefined | null) {
  return Boolean(email && authorEmails().includes(email.trim().toLowerCase()));
}
