# Samadhan Kokare portfolio

Responsive Next.js portfolio based on the Samadhan Kokare Stitch design system. The dashboard previews are illustrations with sample data.

Use Node.js 22 and npm. Run `npm ci` and `npm run dev`. Before publishing, run `npm run typecheck`, `npm run lint` and `npm run build`.

## Editing content

- Update personal details, hero, statistics, About, education and contact actions in `data/profile.ts`. Keep the original PDF under `public/` and match its filename to resumeFile.
- Edit jobs in `data/experience.ts`. Keep the current job first and match relatedProjectIds to project IDs.
- Edit the four entries in `data/projects.ts`. Keep IDs and slugs unique. Keep planned capabilities separate from completed work. Supply alt text with any new images.
- Edit skill groups in `data/skills.ts` and section links in `data/navigation.ts`.
- Update shared types in `types/portfolio.ts` when adding fields.
- Edit metadata in `data/seo.ts`. Set NEXT_PUBLIC_SITE_URL in .env.local or Vercel to override the existing portfolio URL.

Project pages are generated from data/projects.ts. Match preview components in components/previews.tsx to project IDs. The sitemap uses the same project slugs.
