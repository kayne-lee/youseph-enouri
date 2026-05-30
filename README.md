# Youseph Enouri Portfolio

Dark-mode-first engineering portfolio built with Next.js, React, TypeScript, Tailwind CSS, Framer Motion, and lucide-react.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Verification

```bash
npm run lint
npm run build
```

## Resume PDF

The resume CTAs are currently disabled. When the final resume is ready, add the PDF at:

```text
public/resume.pdf
```

Then replace the disabled resume buttons with links to `/resume.pdf`. The file is intentionally ignored by Git so a private or frequently updated resume can be dropped in before deployment.

## Deploy To Vercel

1. Push this repository to GitHub.
2. Import the repo in Vercel.
3. Keep the default framework preset: Next.js.
4. Run command: `npm run build`.
5. Output directory: leave blank.
6. Add `public/resume.pdf` and re-enable the resume CTAs before launch if the download should be live.
