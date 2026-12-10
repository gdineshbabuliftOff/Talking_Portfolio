# G Dinesh Babu — Full Stack AI Engineer Portfolio

A cinematic, 3D portfolio built with Next.js 16 (App Router, Cache Components), React Three Fiber, GSAP + ScrollTrigger, Lenis and Framer Motion.

```bash
npm install
cp .env.example .env.local   # optional: contact delivery + GitHub token
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
```

## Sections

| # | Section | Where |
|---|---|---|
| 01 | Cinematic 3D hero (neural core, refractive crystal, shader particles with faux depth of field, pointer and scroll response) | `components/hero`, `three/scenes/HeroScene.tsx` |
| 02 | About: scroll-scrubbed story, specializations, philosophy, education | `components/about` |
| 03 | Technology universe: 3D graph with hover/click highlighting plus an accessible list | `components/expertise`, `three/scenes/TechUniverseScene.tsx` |
| 04 | Experience timeline with scroll progress | `components/experience` |
| 05 | Projects: sticky stacked showcases, plus case studies at `/projects/[slug]` | `components/projects`, `app/projects/[slug]` |
| 06 | Interactive architecture diagram with real-project presets | `components/architecture` |
| 07 | AI Lab: RAG pipeline that runs in the browser | `components/ai-lab`, `lib/ai-lab/pipeline.ts` |
| 08 | GitHub activity from the live API, cached for an hour | `components/github`, `lib/github.ts` |
| 09 | Current focus | `components/focus` |
| 10 | Contact form (validated, rate limited, honeypot) | `components/contact`, `app/api/contact/route.ts` |

## Editing content

All content is in `src/data`. Components only render it.

- `profile.ts`: identity, links, story, education, navigation
- `experience.ts`: roles, chapters, résumé metrics
- `projects.ts`: projects and case studies. Add `liveUrl` / `githubUrl` only when a public link exists.
- `expertise.ts`: the technology universe
- `architecture.ts`, `aiLab.ts`, `focus.ts`

Facts come from `public/resume/G_Dinesh_Babu_Resume.pdf`. Don't add claims that aren't in the résumé.

## Contact form

The form never reports success unless a provider accepted the message. Set `RESEND_API_KEY` + `CONTACT_TO_EMAIL`, or `CONTACT_WEBHOOK_URL`. With neither set, the API returns 503 and the form offers a pre-filled `mailto:` link instead.

## AI Lab integration

Tokenizing, TF-IDF retrieval over the site's own data, and prompt construction are real. Generation is simulated: an extractive summary that the UI labels as simulated. To use a real LLM:

1. Add a server route (for example `app/api/ai-lab/route.ts`) that calls your model with the key kept in a server-side environment variable.
2. Implement the `Generator` interface from `lib/ai-lab/pipeline.ts` so it POSTs `{ prompt }` to that route.
3. Pass it to `<PipelineConsole generator={...} />`. The "simulated" badge switches off automatically.

## Performance and accessibility

- 3D scenes load with `next/dynamic` (`ssr: false`), scale by device tier (`hooks/useDevice.ts`), pause offscreen, and fall back to SVG when WebGL isn't available or a scene throws.
- `prefers-reduced-motion` turns off smooth scrolling, the custom cursor, scroll animations and continuous rendering.
- The hero headline animates with CSS, so it paints without waiting for JavaScript.
- Semantic landmarks, skip link, keyboard-accessible navigation overlay, `aria-live` panels, and an accessible list that mirrors the 3D graph.
- SEO: metadata, Open Graph image, icon, JSON-LD `Person`, `sitemap.xml`, `robots.txt`.
