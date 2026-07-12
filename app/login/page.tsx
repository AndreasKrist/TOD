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
    <main className="login-page">
      <a className="logo" href="/">T<span>O</span>D<em>®</em></a>
      <section>
        <p className="eyebrow"><span /> AUTHOR ACCESS</p>
        <h1>THE<br /><i>writing room</i></h1>
        {!ready ? <p className="login-message">Supabase still needs to be connected to TOD.</p> : params.sent ? <p className="login-message">Check your inbox. The magic link will bring you straight to the writing room.</p> : (
          <form action={sendMagicLink}>
            <label htmlFor="email">Your email</label>
            <input id="email" name="email" type="email" placeholder="you@email.com" required autoComplete="email" />
            <button>SEND MY MAGIC LINK <span>↗</span></button>
            {error && <p className="login-error">{error}</p>}
          </form>
        )}
      </section>
    </main>
  );
}
