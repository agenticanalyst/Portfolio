# Saurabh Sen — Portfolio

A responsive Next.js portfolio for Data Science, Artificial Intelligence, and Software Engineering work. It includes project case studies, coding profile integrations, a resume download, and a contact inquiry form.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Before publishing, run:

```bash
npm run lint
npm run build
```

## Environment

Copy `.env.example` to `.env.local` for optional integrations:

- `RESEND_API_KEY` — private Resend API key
- `CONTACT_RECEIVER_EMAIL` — destination inbox
- `CONTACT_FROM_EMAIL` — optional verified Resend sender
- `NEXT_PUBLIC_SITE_URL` — canonical public URL
- `GITHUB_TOKEN` — optional GitHub API token for higher API limits

No secrets are included in the client bundle. The contact API returns a configuration error until Resend values are provided.

## Portfolio content

- Personal details and education: `content/profile.ts`
- Skills and proficiency: `content/skills.ts`
- Experience, certifications, and achievements: `content/experience.ts`, `content/certifications.ts`, and `content/achievements.ts`
- Coding profile settings: `content/coding-profiles.ts`
- Project list and verified case studies: `content/projects/`
- Resume PDF: add the approved PDF at `public/resume/Saurabh_Sen_Resume.pdf`. The download links activate automatically when the file is present.
- Profile photo: add `public/images/profile.jpg` and set `hasProfilePhoto` in `data/personal.ts` to `true`.

Project details are generated from the case-study data. Keep project status and metrics accurate; unfinished work is labeled as in progress or planned, and unverified metrics should remain unclaimed.

## Coding profiles

GitHub data is fetched from the public GitHub API using the username in `data/coding-profiles.ts`. To enable live LeetCode statistics, set the verified username and profile URL in the same file. Leave manual statistics as `null` unless they have been checked against the profile.

## Contact email delivery

The inquiry form validates submissions on the server and sends them through Resend. Create a local `.env.local` file based on `.env.example` and set:

- `RESEND_API_KEY` — the private Resend API key
- `CONTACT_RECEIVER_EMAIL` — the inbox that should receive inquiries
- `CONTACT_FROM_EMAIL` — optional sender identity; use an address authorized by Resend for production
- `NEXT_PUBLIC_SITE_URL` — the canonical public URL used by metadata and the sitemap

Keep `.env.local` private and never commit API keys. The form returns an explicit configuration error until the required email settings are present.
