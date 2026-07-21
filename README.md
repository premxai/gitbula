# Gitbula

The nebula of your GitHub stars — a searchable, filterable, shareable gallery of any public starred library.

## Permanent links

Every collection lives at a stable URL:

```
https://your-domain/u/{username}
```

Enter a public GitHub username, open its collection, and bookmark the resulting
`/u/username` page. No account or OAuth connection is required.

## Quick start

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment

- `GITHUB_TOKEN` is optional and raises server-side GitHub API rate limits.
- `NEXT_PUBLIC_APP_URL` is optional and sets the canonical/Open Graph base URL.

### Analytics

Gitbula includes Vercel Web Analytics. Deploy to Vercel and enable Analytics for
the project to see page views, visitors, username searches, collection views,
saved collections, and copied permanent links.

## Scripts

- `npm run dev` — development server
- `npm run build` — production build
- `npm run start` — start production server
- `npm run lint` — ESLint
- `npm run typecheck` — `tsc --noEmit`

## Routes

- `/` — homepage and public username search
- `/u/[username]` — permanent collection gallery
- `POST /api/github/import` — programmatic import

## Notes

- GitHub API calls run **server-side only**. Tokens never ship to the client.
- Categories are deterministic keyword maps — no AI on every page load.
- Filters, sort, search, and view mode sync to URL query params.
