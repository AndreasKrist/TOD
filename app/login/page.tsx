import TodShell from "@/components/tod-shell";
import { sendMagicLink } from "./actions";
import { isSupabaseConfigured } from "@/lib/supabase/config";

function errorMessage(error?: string) {
  if (error === "unauthorized") return "That email is not allowed into this writing room.";
  if (error === "redirect") return "The sign-in redirect is not configured yet. Add the exact URL shown below in Supabase, then try again.";
  if (error === "rate-limit") return "Supabase's default email service has reached its limit. Wait up to one hour, then request one fresh link.";
  if (error) return "The sign-in email could not be sent. Check the Supabase Auth email settings, then try again.";
  return null;
}

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ sent?: string; error?: string }> }) {
  const params = await searchParams;
  const ready = isSupabaseConfigured();
  const error = errorMessage(params.error);

  return (
    <TodShell>
      <section className="td-login">
        <h1>The writing room</h1>
        {!ready ? <p>Supabase still needs to be connected to TOD.</p>
          : params.sent ? <p role="status">Check your inbox. The link in the email opens the writing room.</p> : (
          <form action={sendMagicLink}>
            <label htmlFor="email">Your email</label>
            <input id="email" name="email" type="email" placeholder="you@email.com" required autoComplete="email" />
            <button className="td-button td-button-solid">Email me a sign-in link</button>
            {error && <p className="td-error" role="alert">{error}</p>}
          </form>
        )}
      </section>
    </TodShell>
  );
}
