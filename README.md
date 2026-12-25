# TOD

Andreas Kristianto's portfolio and TOD (Thoughts Of the Day), at [andreaskristianto.com](https://andreaskristianto.com).

Next.js 15 on Cloudflare Workers (through [OpenNext](https://opennext.js.org/cloudflare)), with Supabase for articles, images and author sign-in.

## Work on it

```powershell
npm install
Copy-Item .dev.vars.example .dev.vars   # then fill in the two private values
npm run dev
```

`npm run preview` runs the real Cloudflare build on this computer.

## Put it online

```powershell
npm run deploy    # build and publish to andreaskristianto.com
npm run secrets   # only when .dev.vars changed
```

- `.env.production` holds public values only. The build copies `.env*` files into the Worker, so secrets belong in `.dev.vars`.
- Articles are read from Supabase on every visit, so publishing in `/studio` needs no deploy.
- Portfolio projects are in `lib/portfolio-projects.ts` and need a deploy.
- Sign-in needs `https://andreaskristianto.com/auth/callback` in Supabase under Authentication, URL Configuration, Redirect URLs.
- The old domain, andreaskristianto.site, forwards here (`next.config.ts`), except `/email-signature`, which sent emails still load.
