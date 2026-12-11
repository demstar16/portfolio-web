# dsons: portfolio v5

Personal portfolio plus a way in for freelance work. Vite, React 19, TypeScript, plain CSS.

```bash
pnpm install
pnpm dev      # http://localhost:5173
pnpm build    # type-check + build into dist/
```

- **All copy** lives in `src/content.ts` (lines marked `CHECK` are guesses worth confirming).
- **Styles** are one file, `src/styles.css`, with tokens at the top.
- **Images** are in `public/images/`.
- **Enquiry form** posts to `/api/enquiry`, handled by the Cloudflare Worker in `worker/` (same Resend setup as the freelance site). Set `RESEND_API_KEY` as a secret in Cloudflare; `ENQUIRY_TO` is in `wrangler.jsonc`. Test locally with `cp .dev.vars.example .dev.vars && pnpm build && pnpm dlx wrangler dev`.

## Deploy

Deploys to the existing `freelance-website` Worker on Cloudflare (it replaced the old freelance site, so the Resend secret and custom domain carry over).

```bash
pnpm build
pnpm dlx wrangler login   # first time only
pnpm dlx wrangler deploy
```

Make sure `public/resume.pdf` exists first: missing files fall back to the homepage instead of a 404.
