# joan-sole.com

Personal portfolio of Joan Solé, fullstack developer in Barcelona.

**The idea:** "Solé" has the sun in it, and the accent on the é is the gnomon of a working sundial. The name stands in relief on a painted wall, lit by Barcelona's real sun, and the shadow of the accent points at the projects. Point at one and the shadow swings to it while the wall takes its colour. The sun keeps turning as you scroll, and the page ends at night, with a lamp in your hand.

Next.js 16 (App Router, fully static) and React 19, with no other runtime dependencies. The light is one small WebGL2 renderer written for this site.

```bash
npm install
npm run dev
```

- Copy and project data: `src/content.ts`. Order and paint of each project: `src/walls.ts`
- The light: `src/wall`. `engine.ts` reads each section's own DOM (`data-relief` for headings, cut-outs and SVG, `data-panel` for pictures) and turns it into distance fields (`sdf.ts`). `shader.ts` traces the relief and its shadows. The text stays real: selectable, readable by a screen reader, and visible without WebGL
- Sections: `src/components`. `Wall.tsx` paints any section, `Hero.tsx` is the sundial
- Project pages: `src/app/work/[slug]`
- To see another hour, add `?sun=09:30` or `?sun=night` to the address
- Share images are screenshots of the site itself, in `public/og`. Take them again if the home page or a project's page changes
