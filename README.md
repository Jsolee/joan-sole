# joan-sole.com

Personal portfolio of Joan Solé, fullstack developer in Barcelona. Every block on the page is one of Joan's commits. As you scroll they regroup into each project.

Next.js 16 (App Router, fully static), React 19 and three.js, which loads after the text. Plain CSS and CSS modules. One typeface, Mona Sans, on its width axis.

```bash
npm install
npm run dev
npm test         # where every block goes, in every scene
```

- Copy and project data: `src/content.ts`
- The commits: `src/blocks/data.json` (day, project and whether Claude co-signed it; no messages, no code)
- Where the blocks go: `src/blocks/layouts.ts`. Colours and camera of each scene: `src/blocks/scenes.ts`. The engine: `src/blocks/scene.ts`
- Home page: `src/app/page.tsx`. Project pages: `src/app/work/[slug]`
- Without WebGL the scenes show the pictures in `public/blocks`
